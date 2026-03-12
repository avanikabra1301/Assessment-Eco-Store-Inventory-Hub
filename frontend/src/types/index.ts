export interface Product {
  _id: string;
  sku: string;
  name: string;
  stockQuantity: number;
  ecoRating: number;
  category: 'Home' | 'Apparel' | 'Beauty';
}

export interface LowStockResponse {
  lowStockProducts: Product[];
  ecoRatingCounts: { _id: number; count: number }[];
}
