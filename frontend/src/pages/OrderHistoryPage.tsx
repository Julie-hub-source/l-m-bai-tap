import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import apiClient from '../api/client';
import './Pages.css';

interface Order {
  id: number;
  user_id: number;
  total_price: number;
  status: string;
  shipping_address: string;
  created_at: string;
  updated_at: string;
}

interface ShowToastProps {
  showToast: (message: string, type: string) => void;
}

export default function OrderHistoryPage({ showToast }: ShowToastProps) {
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    try {
      setIsLoading(true);
      const response = await apiClient.get('/api/orders');
      setOrders(response.data);
    } catch (error) {
      showToast('Failed to load orders', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="page">
      <section className="section">
        <div className="container">
          <h1>My Orders</h1>

          {isLoading ? (
            <div style={{ textAlign: 'center', padding: '2rem' }}>Loading...</div>
          ) : orders.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '3rem' }}>
              <p style={{ marginBottom: '1rem' }}>You haven't placed any orders yet.</p>
              <Link to="/products" className="btn-primary">
                Start Shopping
              </Link>
            </div>
          ) : (
            <div className="table-container">
              <table className="table">
                <thead>
                  <tr>
                    <th>Order #</th>
                    <th>Date</th>
                    <th>Total</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((order) => (
                    <tr key={order.id}>
                      <td>#{order.id}</td>
                      <td>{new Date(order.created_at).toLocaleDateString()}</td>
                      <td>${Number(order.total_price).toFixed(2)}</td>
                      <td style={{ textTransform: 'capitalize' }}>
                        <span
                          style={{
                            display: 'inline-block',
                            padding: '0.25rem 0.75rem',
                            borderRadius: '4px',
                            backgroundColor: order.status === 'pending' ? '#fff3cd' : '#d4edda',
                            color: order.status === 'pending' ? '#856404' : '#155724',
                            fontSize: '0.85rem',
                          }}
                        >
                          {order.status}
                        </span>
                      </td>
                      <td>
                        <Link to={`/order-confirmation/${order.id}`} className="btn-ghost" style={{ padding: '0.5rem 1rem' }}>
                          View
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
