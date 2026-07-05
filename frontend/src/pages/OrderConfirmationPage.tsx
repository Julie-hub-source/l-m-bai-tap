import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import apiClient from '../api/client';
import './Pages.css';

interface OrderItem {
  id: number;
  product_id: number;
  quantity: number;
  price_at_order: number;
  product?: {
    name: string;
  };
}

interface Order {
  id: number;
  user_id: number;
  total_price: number;
  status: string;
  shipping_address: string;
  created_at: string;
  updated_at: string;
  order_items: OrderItem[];
}

export default function OrderConfirmationPage() {
  const { orderId } = useParams<{ orderId: string }>();
  const [order, setOrder] = useState<Order | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadOrder();
  }, [orderId]);

  const loadOrder = async () => {
    try {
      setIsLoading(true);
      const response = await apiClient.get(`/api/orders/${orderId}`);
      setOrder(response.data);
    } catch (error) {
      console.error('Failed to load order:', error);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="page" style={{ textAlign: 'center', padding: '2rem' }}>
        Loading...
      </div>
    );
  }

  if (!order) {
    return (
      <div className="page" style={{ textAlign: 'center', padding: '2rem' }}>
        Order not found
      </div>
    );
  }

  return (
    <div className="page">
      <section className="section">
        <div className="container">
          <div className="confirmation-container">
            <div className="success-badge">✓</div>
            <h1 style={{ marginBottom: '0.5rem' }}>Order Confirmed!</h1>
            <p style={{ color: 'var(--text-light)', marginBottom: '2rem' }}>
              Thank you for your order. Your order has been received and is being processed.
            </p>

            <div className="card" style={{ textAlign: 'left', marginBottom: '2rem' }}>
              <h3 style={{ marginBottom: '1rem' }}>Order Details</h3>

              <div style={{ marginBottom: '1rem' }}>
                <p style={{ color: 'var(--text-light)', marginBottom: '0.25rem' }}>Order Number</p>
                <p style={{ fontSize: '1.25rem', fontWeight: '700' }}>#ORD-{order.id}</p>
              </div>

              <div style={{ marginBottom: '1rem' }}>
                <p style={{ color: 'var(--text-light)', marginBottom: '0.25rem' }}>Order Date</p>
                <p>{new Date(order.created_at).toLocaleDateString()}</p>
              </div>

              <div style={{ marginBottom: '1rem' }}>
                <p style={{ color: 'var(--text-light)', marginBottom: '0.25rem' }}>Status</p>
                <p style={{ textTransform: 'capitalize' }}>
                  <span
                    style={{
                      display: 'inline-block',
                      padding: '0.25rem 0.75rem',
                      borderRadius: '4px',
                      backgroundColor: order.status === 'pending' ? '#fff3cd' : '#d4edda',
                      color: order.status === 'pending' ? '#856404' : '#155724',
                    }}
                  >
                    {order.status}
                  </span>
                </p>
              </div>

              <div style={{ marginBottom: '1rem' }}>
                <p style={{ color: 'var(--text-light)', marginBottom: '0.25rem' }}>Shipping Address</p>
                <p>{order.shipping_address}</p>
              </div>

              <div>
                <p style={{ color: 'var(--text-light)', marginBottom: '0.25rem' }}>Total Amount</p>
                <p style={{ fontSize: '1.5rem', fontWeight: '700', color: 'var(--primary)' }}>
                  ${Number(order.total_price).toFixed(2)}
                </p>
              </div>
            </div>

            <div className="card" style={{ textAlign: 'left', marginBottom: '2rem' }}>
              <h3 style={{ marginBottom: '1rem' }}>Items Ordered</h3>
              {order.order_items.map((item) => (
                <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                  <span>
                    {item.product?.name} × {item.quantity}
                  </span>
                  <span style={{ fontWeight: '600' }}>
                    ${(Number(item.price_at_order) * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', gap: '1rem' }}>
              <Link to="/orders" className="btn-primary" style={{ flex: 1, textAlign: 'center', padding: '0.75rem' }}>
                View My Orders
              </Link>
              <Link to="/products" className="btn-ghost" style={{ flex: 1, textAlign: 'center', padding: '0.75rem' }}>
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
