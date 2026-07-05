import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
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

interface ShowToastProps {
  showToast: (message: string, type: string) => void;
}

export default function HomePage({ showToast }: ShowToastProps) {
  const [featured, setFeatured] = useState<Product[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setIsLoading(true);
      const [productsRes, categoriesRes] = await Promise.all([
        apiClient.get('/api/products?limit=6&sort_by=created_at&order=desc'),
        apiClient.get('/api/products/categories'),
      ]);
      setFeatured(productsRes.data);
      setCategories(categoriesRes.data);
    } catch (error) {
      showToast('Failed to load data', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="page">
      <section className="hero">
        <div className="hero-content">
          <h1>Welcome to SimpleShop</h1>
          <p>Discover amazing products at great prices</p>
          <Link to="/products" className="btn-primary" style={{ display: 'inline-block', padding: '0.75rem 2rem' }}>
            Shop Now
          </Link>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>Shop by Category</h2>
          <div className="category-grid">
            {categories.map((cat) => (
              <Link to={`/products?category_id=${cat.id}`} key={cat.id} className="category-card card">
                <h3>{cat.name}</h3>
                <p>{cat.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-light">
        <div className="container">
          <h2>Featured Products</h2>
          {isLoading ? (
            <div style={{ textAlign: 'center', padding: '2rem' }}>Loading...</div>
          ) : (
            <div className="product-grid">
              {featured.map((product) => (
                <div key={product.id} className="product-card card">
                  <img src={product.image_url} alt={product.name} className="product-image" />
                  <h3>{product.name}</h3>
                  <p className="product-description">{product.description?.substring(0, 80)}...</p>
                  <div className="product-price">${Number(product.price).toFixed(2)}</div>
                  <div className="stock-info">
                    {product.stock > 0 ? (
                      <span className="in-stock">In Stock</span>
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
          )}
        </div>
      </section>
    </div>
  );
}
