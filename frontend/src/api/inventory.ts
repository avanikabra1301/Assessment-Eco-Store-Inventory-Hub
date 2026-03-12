import axios from 'axios';
import type { Product, LowStockResponse } from '../types';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const inventoryApi = {
  getAll: async (): Promise<Product[]> => {
    const response = await axios.get(`${API_URL}/inventory`);
    return response.data;
  },

  getLowStock: async (): Promise<LowStockResponse> => {
    const response = await axios.get(`${API_URL}/inventory/low-stock`);
    return response.data;
  },

  create: async (productData: Partial<Product>): Promise<Product> => {
    const response = await axios.post(`${API_URL}/inventory`, productData);
    return response.data;
  }
};
