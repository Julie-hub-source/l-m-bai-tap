import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import apiClient from '../api/client';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import './Pages.css';

interface ShowToastProps {
  showToast: (message: string, type: string) => void;
}

export default function CheckoutPage({ showToast }: ShowToastProps) {
  const navigate = useNavigate();
  const { items, totalPrice, clearCart } = useCart();
  const { user } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    shipping_address: user?.address || '',
  });

  if (items.length === 0) {
    return (
      <div className="page">
        <section className="section">
          <div className="container" style={{ textAlign: 'center', padding: '3rem' }}>
            <p>Your cart is empty. Please add items before checkout.</p>
            <button onClick={() => navigate('/products')} className="btn-primary">
              Continue Shopping
            </button>
          </div>
        </section>
      </div>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.shipping_address.trim()) {
      showToast('Please enter a shipping address', 'error');
      return;
    }

    try {
      setIsLoading(true);
      const response = await apiClient.post('/api/orders', {
        shipping_address: formData.shipping_address,
      });

      await clearCart();
      showToast('Order placed successfully!', 'success');
      navigate(`/order-confirmation/${response.data.id}`);
    } catch (error: any) {
      showToast(error.response?.data?.detail || 'Failed to place order', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="page">
      <section className="section">
        <div className="container">
          <h1>Checkout</h1>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginTop: '2rem' }}>
            {/* Order Summary */}
            <div>
              <div className="card" style={{ marginBottom: '2rem' }}>
                <h3 style={{ marginBottom: '1rem' }}>Order Summary</h3>
                {items.map((item) => (
                  <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                    <span>
                      {item.product?.name} × {item.quantity}
                    </span>
                    <span style={{ fontWeight: '600' }}>
                      ${(Number(item.product?.price || 0) * item.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}

                <div style={{ borderTop: '1px solid var(--border)', marginTop: '1rem', paddingTop: '1rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.25rem', fontWeight: '700' }}>
                    <span>Total:</span>
                    <span style={{ color: 'var(--primary)' }}>${Number(totalPrice).toFixed(2)}</span>
                  </div>
                </div>
              </div>

              {/* Customer Info */}
              <div className="card">
                <h3 style={{ marginBottom: '1rem' }}>Customer Information</h3>
                <p>
                  <strong>Name:</strong> {user?.name}
                </p>
                <p>
                  <strong>Email:</strong> {user?.email}
                </p>
                <p>
                  <strong>Phone:</strong> {user?.phone}
                </p>
              </div>
            </div>

            {/* Checkout Form */}
            <div>
              <form onSubmit={handleSubmit} className="form-container" style={{ margin: 0 }}>
                <h3 style={{ marginBottom: '1.5rem' }}>Shipping Address</h3>

                <div className="form-group">
                  <label>Delivery Address</label>
                  <textarea
                    value={formData.shipping_address}
                    onChange={(e) => setFormData({ ...formData, shipping_address: e.target.value })}
                    placeholder="Enter your full shipping address"
                    rows={5}
                    required
                  />
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="btn-primary"
                  style={{ width: '100%', padding: '0.75rem' }}
                >
                  {isLoading ? 'Processing...' : 'Place Order'}
                </button>

                <button
                  type="button"
                  onClick={() => navigate('/cart')}
                  className="btn-ghost"
                  style={{ width: '100%', marginTop: '0.5rem' }}
                >
                  Back to Cart
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
