import { useState, useEffect, useMemo } from 'react';
import type { Product, LowStockResponse } from './types';
import { inventoryApi } from './api/inventory';
import { ProductForm } from './components/ProductForm';
import { Search, AlertTriangle, Package, Leaf } from 'lucide-react';
import './index.css';
// Note: App.css is intentionally unused — all styles are in index.css

function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [lowStockData, setLowStockData] = useState<LowStockResponse | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [allProducts, lowStock] = await Promise.all([
        inventoryApi.getAll(),
        inventoryApi.getLowStock()
      ]);
      setProducts(allProducts);
      setLowStockData(lowStock);
    } catch (error) {
      console.error('Failed to fetch data:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const filteredProducts = useMemo(() => {
    if (!searchTerm) return products;
    const lowercasedSearch = searchTerm.toLowerCase();
    return products.filter(
      p => 
        p.name.toLowerCase().includes(lowercasedSearch) || 
        p.sku.toLowerCase().includes(lowercasedSearch)
    );
  }, [products, searchTerm]);

  return (
    <div className="container">
      <header style={{ marginBottom: '2rem', textAlign: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
          <Leaf color="var(--primary)" size={32} />
          <h1 style={{ margin: 0, fontSize: '2.5rem' }}>Eco-Store Hub</h1>
        </div>
        <p style={{ color: 'var(--primary)', opacity: 0.8 }}>Inventory Management System</p>
      </header>

      {lowStockData && lowStockData.lowStockProducts.length > 0 && (
        <div className="card" style={{ borderColor: 'var(--danger)', backgroundColor: 'var(--danger-light)' }}>
          <h3 style={{ color: 'var(--danger)', display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: 0 }}>
            <AlertTriangle size={20} />
            Attention: Low Stock Items ({lowStockData.lowStockProducts.length})
          </h3>
          <p style={{ margin: 0 }}>
            Products with less than 10 items in stock require immediate restock.
          </p>
        </div>
      )}

      <div className="dashboard-grid">
        {/* Main Content Area */}
        <div>
          <div className="card">
            <div className="flex-between">
              <h2 style={{ margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Package size={24} /> 
                Inventory List
              </h2>
              
              <div className="search-wrapper">
                <Search className="search-icon" size={18} />
                <input
                  type="text"
                  placeholder="Search by SKU or Name..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>

            {loading ? (
              <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--primary)' }}>Loading inventory...</div>
            ) : (
              <div className="table-container">
                <table>
                  <thead>
                    <tr>
                      <th>SKU</th>
                      <th>Name</th>
                      <th>Category</th>
                      <th>Stock Quantity</th>
                      <th>Eco Rating</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredProducts.length > 0 ? (
                      filteredProducts.map(product => {
                        const isLowStock = product.stockQuantity < 10;
                        return (
                          <tr key={product._id} className={isLowStock ? 'low-stock' : ''}>
                            <td style={{ fontWeight: 'bold' }}>{product.sku}</td>
                            <td>{product.name}</td>
                            <td>{product.category}</td>
                            <td>
                              <span style={{ 
                                display: 'inline-flex', 
                                alignItems: 'center', 
                                gap: '0.5rem',
                                color: isLowStock ? 'var(--danger)' : 'inherit',
                                fontWeight: isLowStock ? 'bold' : 'normal'
                              }}>
                                {product.stockQuantity}
                                {isLowStock && <AlertTriangle size={14} />}
                              </span>
                            </td>
                            <td>
                              <span className={`badge badge-eco-${product.ecoRating}`}>
                                {product.ecoRating} / 5
                              </span>
                            </td>
                          </tr>
                        );
                      })
                    ) : (
                      <tr>
                        <td colSpan={5} style={{ textAlign: 'center', padding: '2rem', color: 'gray' }}>
                          No products found matching "{searchTerm}"
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>

        {/* Sidebar */}
        <div>
          <ProductForm onSuccess={fetchData} />
          
          <div className="card">
            <h3 style={{ marginTop: 0 }}>Low Stock by Eco-Rating</h3>
            {loading ? (
              <p>Loading...</p>
            ) : lowStockData && lowStockData.ecoRatingCounts.length > 0 ? (
              <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                {lowStockData.ecoRatingCounts.map(stat => (
                  <li 
                    key={stat._id} 
                    style={{ 
                      display: 'flex', 
                      justifyContent: 'space-between',
                      padding: '0.5rem 0',
                      borderBottom: '1px solid var(--border)'
                    }}
                  >
                    <span>Eco Rating {stat._id}</span>
                    <span style={{ fontWeight: 'bold', color: 'var(--danger)' }}>{stat.count} items</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p style={{ color: 'gray', margin: 0 }}>No items are currently running low on stock.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
