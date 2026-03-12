import { Request, Response } from 'express';
import { Product } from '../models/Product';

export const createProduct = async (req: Request, res: Response) => {
  try {
    const product = new Product(req.body);
    await product.save();
    res.status(201).json(product);
  } catch (error: any) {
    if (error.code === 11000) {
      res.status(400).json({ message: 'SKU already exists' });
    } else {
      res.status(500).json({ message: 'Server error', error: error.message });
    }
  }
};

export const getAllProducts = async (req: Request, res: Response) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.status(200).json(products);
  } catch (error: any) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export const getLowStockProducts = async (req: Request, res: Response) => {
  try {
    const lowStockThreshold = 10;
    
    // Find products where stockQuantity < 10
    const lowStockProducts = await Product.find({ stockQuantity: { $lt: lowStockThreshold } });
    
    // Group by ecoRating
    const ecoRatingCounts = await Product.aggregate([
      { $match: { stockQuantity: { $lt: lowStockThreshold } } },
      { $group: { _id: '$ecoRating', count: { $sum: 1 } } },
      { $sort: { _id: 1 } } // Sort by ecoRating ascending
    ]);
    
    res.status(200).json({
      lowStockProducts,
      ecoRatingCounts
    });
  } catch (error: any) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
