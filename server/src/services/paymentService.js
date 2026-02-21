import Stripe from 'stripe';
import Razorpay from 'razorpay';
import { env } from '../config/env.js';

const stripe = env.stripeSecretKey ? new Stripe(env.stripeSecretKey) : null;
const razorpay = env.razorpayKeyId && env.razorpayKeySecret
  ? new Razorpay({ key_id: env.razorpayKeyId, key_secret: env.razorpayKeySecret })
  : null;

export const createStripeCheckoutSession = async ({ lineItems, successUrl, cancelUrl }) => {
  if (!stripe) throw new Error('Stripe is not configured');
  return stripe.checkout.sessions.create({ mode: 'payment', line_items: lineItems, success_url: successUrl, cancel_url: cancelUrl });
};

export const createRazorpayOrder = async ({ amount, currency = 'INR', receipt }) => {
  if (!razorpay) throw new Error('Razorpay is not configured');
  return razorpay.orders.create({ amount, currency, receipt });
};
