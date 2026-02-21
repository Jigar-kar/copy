import { Cart } from '../models/Cart.js';
import { Product } from '../models/Product.js';
import { calculateCustomizedPrice } from '../services/pricingService.js';

const enrichCart = async (cart) => {
  const populated = await cart.populate('items.product');
  const items = populated.items.map((item) => {
    const finalPrice = calculateCustomizedPrice({
      basePrice: item.product.basePrice,
      metalWeightGrams: item.product.metalWeightGrams,
      stoneBaseCarat: item.product.stoneBaseCarat,
      customizations: item.customizations || {}
    });
    return {
      ...item.toObject(),
      finalPrice,
      lineTotal: finalPrice * item.quantity
    };
  });
  const total = items.reduce((sum, item) => sum + item.lineTotal, 0);
  return { items, total };
};

export const getCart = async (req, res) => {
  const cart = (await Cart.findOne({ user: req.user._id })) || (await Cart.create({ user: req.user._id, items: [] }));
  res.json(await enrichCart(cart));
};

export const addToCart = async (req, res) => {
  const { productId, quantity = 1, customizations = {} } = req.body;
  const product = await Product.findById(productId);
  if (!product) return res.status(404).json({ message: 'Product not found' });

  const cart = (await Cart.findOne({ user: req.user._id })) || (await Cart.create({ user: req.user._id, items: [] }));
  cart.items.push({ product: productId, quantity, customizations });
  await cart.save();
  res.status(201).json(await enrichCart(cart));
};

export const removeFromCart = async (req, res) => {
  const cart = await Cart.findOne({ user: req.user._id });
  if (!cart) return res.status(404).json({ message: 'Cart not found' });

  cart.items = cart.items.filter((item) => item._id.toString() !== req.params.itemId);
  await cart.save();
  res.json(await enrichCart(cart));
};
