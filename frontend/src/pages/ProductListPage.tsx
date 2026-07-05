import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import apiClient from '../api/client';
import './Pages.css';

interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  stock: number;
  category_id: number;
  image_url: string;
}

interface Category {
  id: number;
  name: string;
  description: string;
}

interface ShowToastProps {
  showToast: (message: string, type: string) => void;
}

export default function ProductListPage({ showToast }: ShowToastProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [filters, setFilters] = useState({
    search: searchParams.get('search') || '',
    category_id: searchParams.get('category_id') || '',
    min_price: searchParams.get('min_price') || '',
    max_price: searchParams.get('max_price') || '',
    sort_by: searchParams.get('sort_by') || 'created_at',
    order: searchParams.get('order') || 'desc',
  });

  useEffect(() => {
    loadProducts();
    loadCategories();
  }, [searchParams]);

  const loadProducts = async () => {
    try {
      setIsLoading(true);
      const params = new URLSearchParams();
      if (filters.search) params.append('search', filters.search);
      if (filters.category_id) params.append('category_id', filters.category_id);
      if (filters.min_price) params.append('min_price', filters.min_price);
      if (filters.max_price) params.append('max_price', filters.max_price);
      params.append('sort_by', filters.sort_by);
      params.append('order', filters.order);

      const response = await apiClient.get(`/api/products?${params.toString()}`);
      setProducts(response.data);
    } catch (error) {
      showToast('Failed to load products', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  const loadCategories = async () => {
    try {
      const response = await apiClient.get('/api/products/categories');
      setCategories(response.data);
    } catch (error) {
      console.error('Failed to load categories:', error);
    }
  };

  const handleFilterChange = (key: string, value: string) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);

    const newParams = new URLSearchParams();
    Object.entries(newFilters).forEach(([k, v]) => {
      if (v) newParams.set(k, v);
    });
    setSearchParams(newParams);
  };

  return (
    <div className="page">
      <section className="section">
        <div className="container">
          <h1>All Products</h1>

          <div style={{ display: 'grid', gridTemplateColumns: '250px 1fr', gap: '2rem', marginTop: '2rem' }}>
            {/* Filters */}
            <div>
              <h3 style={{ marginBottom: '1rem' }}>Filters</h3>

              <div className="form-group">
                <label>Search</label>
                <input
                  type="text"
                  value={filters.search}
                  onChange={(e) => handleFilterChange('search', e.target.value)}
                  placeholder="Search products..."
                />
              </div>

              <div className="form-group">
                <label>Category</label>
                <select
                  value={filters.category_id}
                  onChange={(e) => handleFilterChange('category_id', e.target.value)}
                >
                  <option value="">All Categories</option>
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>Min Price</label>
                <input
                  type="number"
                  value={filters.min_price}
                  onChange={(e) => handleFilterChange('min_price', e.target.value)}
                  placeholder="0"
                />
              </div>

              <div className="form-group">
                <label>Max Price</label>
                <input
                  type="number"
                  value={filters.max_price}
                  onChange={(e) => handleFilterChange('max_price', e.target.value)}
                  placeholder="999999"
                />
              </div>

              <div className="form-group">
                <label>Sort By</label>
                <select
                  value={filters.sort_by}
                  onChange={(e) => handleFilterChange('sort_by', e.target.value)}
                >
                  <option value="created_at">Newest</option>
                  <option value="price">Price</option>
                  <option value="name">Name</option>
                </select>
              </div>

              <div className="form-group">
                <label>Order</label>
                <select
                  value={filters.order}
                  onChange={(e) => handleFilterChange('order', e.target.value)}
                >
                  <option value="asc">Ascending</option>
                  <option value="desc">Descending</option>
                </select>
              </div>
            </div>

            {/* Products */}
            <div>
              {isLoading ? (
                <div style={{ textAlign: 'center', padding: '2rem' }}>Loading...</div>
              ) : products.length > 0 ? (
                <div className="product-grid">
                  {products.map((product) => (
                    <div key={product.id} className="product-card card">
                      <img src={product.image_url} alt={product.name} className="product-image" />
                      <h3>{product.name}</h3>
                      <p className="product-description">{product.description?.substring(0, 80)}...</p>
                      <div className="product-price">${Number(product.price).toFixed(2)}</div>
                      <div className="stock-info">
                        {product.stock > 0 ? (
                          <span className="in-stock">In Stock ({product.stock})</span>
                        ) : (
                          <span className="out-of-stock">Out of Stock</span>
                        )}
                      </div>
                      <Link to={`/products/${product.id}`} className="btn-primary" style={{ width: '100%', textAlign: 'center', display: 'block' }}>
                        View Details
                      </Link>
                    </div>
                  ))}
                </div>
              ) : (
                <div style={{ textAlign: 'center', padding: '2rem' }}>No products found</div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
