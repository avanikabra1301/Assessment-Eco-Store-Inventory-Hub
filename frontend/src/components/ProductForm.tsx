import React, { useState } from 'react';
import type { Product } from '../types';
import { inventoryApi } from '../api/inventory';
import { Save } from 'lucide-react';

interface ProductFormProps {
  onSuccess: () => void;
}

export const ProductForm: React.FC<ProductFormProps> = ({ onSuccess }) => {
  const [formData, setFormData] = useState<Partial<Product>>({
    sku: '',
    name: '',
    stockQuantity: 0,
    ecoRating: 3,
    category: 'Home'
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      await inventoryApi.create(formData);
      setFormData({ sku: '', name: '', stockQuantity: 0, ecoRating: 3, category: 'Home' });
      onSuccess();
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to create product');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <h3>Add New Product</h3>
      {error && <div style={{ color: 'var(--danger)', marginBottom: '1rem' }}>{error}</div>}
      
      <form onSubmit={handleSubmit}>
        <div className="input-group">
          <label>SKU</label>
          <input 
            type="text" 
            required 
            value={formData.sku} 
            onChange={(e) => setFormData({ ...formData, sku: e.target.value })} 
          />
        </div>
        
        <div className="input-group">
          <label>Name</label>
          <input 
            type="text" 
            required 
            value={formData.name} 
            onChange={(e) => setFormData({ ...formData, name: e.target.value })} 
          />
        </div>
        
        <div className="input-group">
          <label>Stock Quantity</label>
          <input 
            type="number" 
            min="0"
            required 
            value={formData.stockQuantity} 
            onChange={(e) => setFormData({ ...formData, stockQuantity: parseInt(e.target.value) || 0 })} 
          />
        </div>
        
        <div className="input-group">
          <label>Eco Rating (1-5)</label>
          <input 
            type="number" 
            min="1" 
            max="5"
            required 
            value={formData.ecoRating} 
            onChange={(e) => setFormData({ ...formData, ecoRating: parseInt(e.target.value) || 1 })} 
          />
        </div>
        
        <div className="input-group">
          <label>Category</label>
          <select 
            value={formData.category} 
            onChange={(e) => setFormData({ ...formData, category: e.target.value as any })}
          >
            <option value="Home">Home</option>
            <option value="Apparel">Apparel</option>
            <option value="Beauty">Beauty</option>
          </select>
        </div>
        
        <button type="submit" className="btn" disabled={loading} style={{ width: '100%', marginTop: '1rem' }}>
          <Save size={18} />
          {loading ? 'Saving...' : 'Save Product'}
        </button>
      </form>
    </div>
  );
};
