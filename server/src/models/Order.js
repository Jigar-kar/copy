import mongoose from 'mongoose';

const orderItemSchema = new mongoose.Schema(
  {
    product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
    name: String,
    quantity: { type: Number, default: 1 },
    price: Number,
    customizations: {
      metalColor: String,
      gemstoneColor: String,
      size: Number,
      engraving: String,
      stoneCarat: Number
    }
  },
  { _id: false }
);

const orderSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    items: [orderItemSchema],
    subtotal: Number,
    tax: Number,
    total: Number,
    paymentMethod: { type: String, enum: ['stripe', 'razorpay', 'cod'], default: 'stripe' },
    paymentStatus: { type: String, enum: ['pending', 'paid', 'failed'], default: 'pending' },
    shippingAddress: {
      line1: String,
      city: String,
      state: String,
      country: String,
      zip: String
    }
  },
  { timestamps: true }
);

export const Order = mongoose.model('Order', orderSchema);
