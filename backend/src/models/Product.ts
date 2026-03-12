import mongoose, { Document, Schema } from 'mongoose';

export interface IProduct extends Document {
  sku: string;
  name: string;
  stockQuantity: number;
  ecoRating: number;
  category: 'Home' | 'Apparel' | 'Beauty';
}

const ProductSchema: Schema = new Schema(
  {
    sku: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    stockQuantity: { type: Number, required: true, default: 0 },
    ecoRating: { 
      type: Number, 
      required: true,
      min: 1,
      max: 5
    },
    category: {
      type: String,
      required: true,
      enum: ['Home', 'Apparel', 'Beauty']
    }
  },
  {
    timestamps: true
  }
);

export const Product = mongoose.model<IProduct>('Product', ProductSchema);
