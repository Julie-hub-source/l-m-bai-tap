import React, { useState, useEffect } from 'react';
import apiClient from '../api/client';
import '../pages/Pages.css';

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

export default function AdminOrders({ showToast }: ShowToastProps) {
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('');
  const [updatingId, setUpdatingId] = useState<number | null>(null);

  useEffect(() => {
    loadOrders();
  }, [statusFilter]);

  const loadOrders = async () => {
    try {
      setIsLoading(true);
      const params = statusFilter ? `?status_filter=${statusFilter}` : '';
      const response = await apiClient.get(`/api/orders/admin/all${params}`);
      setOrders(response.data);
    } catch (error) {
      showToast('Failed to load orders', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  const handleStatusChange = async (orderId: number, newStatus: string) => {
    try {
      setUpdatingId(orderId);
      await apiClient.put(`/api/orders/${orderId}`, { status: newStatus });
      showToast('Order status updated', 'success');
      loadOrders();
    } catch (error: any) {
      showToast(error.response?.data?.detail || 'Failed to update order', 'error');
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <div>
      <h2 style={{ marginBottom: '1.5rem' }}>Orders Management</h2>

      <div className="form-group" style={{ maxWidth: '300px', marginBottom: '2rem' }}>
        <label>Filter by Status</label>
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option value="">All Orders</option>
          <option value="pending">Pending</option>
          <option value="processing">Processing</option>
          <option value="shipped">Shipped</option>
          <option value="delivered">Delivered</option>
          <option value="cancelled">Cancelled</option>
        </select>
      </div>

      {isLoading ? (
        <div>Loading...</div>
      ) : orders.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '2rem' }}>No orders found</div>
      ) : (
        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Date</th>
                <th>Total</th>
                <th>Current Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.id}>
                  <td>#{order.id}</td>
                  <td>{new Date(order.created_at).toLocaleDateString()}</td>
                  <td>${Number(order.total_price).toFixed(2)}</td>
                  <td style={{ textTransform: 'capitalize' }}>{order.status}</td>
                  <td>
                    <select
                      value={order.status}
                      onChange={(e) => handleStatusChange(order.id, e.target.value)}
                      disabled={updatingId === order.id}
                      style={{ padding: '0.5rem', borderRadius: '4px', border: '1px solid var(--border)' }}
                    >
                      <option value="pending">Pending</option>
                      <option value="processing">Processing</option>
                      <option value="shipped">Shipped</option>
                      <option value="delivered">Delivered</option>
                      <option value="cancelled">Cancelled</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
