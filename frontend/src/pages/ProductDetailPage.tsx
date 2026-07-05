import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import apiClient from '../api/client';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import './Pages.css';

interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  stock: number;
  category_id: number;
  image_url: string;
  created_at: string;
  category?: {
    id: number;
    name: string;
  };
}

interface ShowToastProps {
  showToast: (message: string, type: string) => void;
}

export default function ProductDetailPage({ showToast }: ShowToastProps) {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { isLoggedIn } = useAuth();
  const [product, setProduct] = useState<Product | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [isAdding, setIsAdding] = useState(false);

  useEffect(() => {
    loadProduct();
  }, [id]);

  const loadProduct = async () => {
    try {
      setIsLoading(true);
      const response = await apiClient.get(`/api/products/${id}`);
      setProduct(response.data);
    } catch (error) {
      showToast('Failed to load product', 'error');
      navigate('/products');
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddToCart = async () => {
    if (!isLoggedIn) {
      showToast('Please login to add items to cart', 'error');
      navigate('/login');
      return;
    }

    try {
      setIsAdding(true);
      await addToCart(Number(id), quantity);
      showToast(`${product?.name} added to cart!`, 'success');
      setQuantity(1);
    } catch (error: any) {
      showToast(error.response?.data?.detail || 'Failed to add to cart', 'error');
    } finally {
      setIsAdding(false);
    }
  };

  if (isLoading) {
    return <div className="page" style={{ textAlign: 'center', padding: '2rem' }}>Loading...</div>;
  }

  if (!product) {
    return <div className="page" style={{ textAlign: 'center', padding: '2rem' }}>Product not found</div>;
  }

  return (
    <div className="page">
      <section className="section">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
            {/* Product Image */}
            <div>
              <img src={product.image_url} alt={product.name} style={{ width: '100%', borderRadius: '8px' }} />
            </div>

            {/* Product Info */}
            <div>
              <h1>{product.name}</h1>
              {product.category && (
                <p style={{ color: 'var(--text-light)', marginBottom: '1rem' }}>
                  Category: {product.category.name}
                </p>
              )}

              <div className="product-price" style={{ fontSize: '2rem', marginBottom: '1rem' }}>
                ${Number(product.price).toFixed(2)}
              </div>

              <div className="stock-info" style={{ marginBottom: '1.5rem' }}>
                {product.stock > 0 ? (
                  <span className="in-stock">In Stock ({product.stock} available)</span>
                ) : (
                  <span className="out-of-stock">Out of Stock</span>
                )}
              </div>

              <p className="description" style={{ marginBottom: '2rem', lineHeight: '1.8' }}>
                {product.description}
              </p>

              <div className="form-group" style={{ marginBottom: '1.5rem' }}>
                <label>Quantity</label>
                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    disabled={quantity <= 1 || isAdding}
                    className="btn-ghost"
                  >
                    -
                  </button>
                  <input
                    type="number"
                    value={quantity}
                    onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                    min="1"
                    max={product.stock}
                    style={{ width: '80px', textAlign: 'center' }}
                    disabled={isAdding}
                  />
                  <button
                    onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                    disabled={quantity >= product.stock || isAdding}
                    className="btn-ghost"
                  >
                    +
                  </button>
                </div>
              </div>

              <button
                onClick={handleAddToCart}
                disabled={product.stock === 0 || isAdding}
                className="btn-primary"
                style={{ width: '100%', padding: '1rem', fontSize: '1.1rem' }}
              >
                {isAdding ? 'Adding...' : 'Add to Cart'}
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
