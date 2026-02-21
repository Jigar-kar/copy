import mongoose from 'mongoose';
import { env } from './env.js';

export const connectDB = async () => {
  if (!env.mongoUri) throw new Error('MONGO_URI is not configured');
  await mongoose.connect(env.mongoUri, { autoIndex: true });
  console.log('MongoDB connected');
};
