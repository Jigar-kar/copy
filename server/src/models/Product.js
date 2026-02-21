import mongoose from 'mongoose';

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    description: String,
    basePrice: { type: Number, required: true },
    metalWeightGrams: { type: Number, required: true, default: 5 },
    stoneBaseCarat: { type: Number, default: 0.5 },
    images: [String],
    model3dUrl: String,
    category: String,
    inStock: { type: Boolean, default: true }
  },
  { timestamps: true }
);

export const Product = mongoose.model('Product', productSchema);
