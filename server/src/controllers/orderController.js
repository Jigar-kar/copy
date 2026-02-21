import { Cart } from '../models/Cart.js';
import { Order } from '../models/Order.js';
import { createRazorpayOrder, createStripeCheckoutSession } from '../services/paymentService.js';
import { calculateCustomizedPrice } from '../services/pricingService.js';
import { env } from '../config/env.js';

export const checkout = async (req, res) => {
  const { paymentMethod = 'stripe', shippingAddress } = req.body;
  const cart = await Cart.findOne({ user: req.user._id }).populate('items.product');
  if (!cart || cart.items.length === 0) return res.status(400).json({ message: 'Cart is empty' });

  const items = cart.items.map((item) => {
    const price = calculateCustomizedPrice({
      basePrice: item.product.basePrice,
      metalWeightGrams: item.product.metalWeightGrams,
      stoneBaseCarat: item.product.stoneBaseCarat,
      customizations: item.customizations || {}
    });
    return {
      product: item.product._id,
      name: item.product.name,
      quantity: item.quantity,
      price,
      customizations: item.customizations
    };
  });

  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const tax = subtotal * 0.08;
  const total = subtotal + tax;

  const order = await Order.create({ user: req.user._id, items, subtotal, tax, total, paymentMethod, shippingAddress });

  if (paymentMethod === 'stripe') {
    const session = await createStripeCheckoutSession({
      lineItems: items.map((i) => ({
        price_data: {
          currency: 'usd',
          product_data: { name: i.name },
          unit_amount: Math.round(i.price * 100)
        },
        quantity: i.quantity
      })),
      successUrl: `${env.clientUrl}/order-confirmation/${order._id}`,
      cancelUrl: `${env.clientUrl}/cart`
    });
    return res.json({ orderId: order._id, checkoutUrl: session.url, provider: 'stripe' });
  }

  if (paymentMethod === 'razorpay') {
    const rpOrder = await createRazorpayOrder({ amount: Math.round(total * 100), receipt: order._id.toString() });
    return res.json({ orderId: order._id, razorpayOrder: rpOrder, provider: 'razorpay' });
  }

  return res.json({ orderId: order._id, provider: 'cod' });
};

export const listMyOrders = async (req, res) => {
  const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.json(orders);
};

export const adminListOrders = async (_req, res) => {
  const orders = await Order.find().populate('user', 'name email').sort({ createdAt: -1 });
  res.json(orders);
};
