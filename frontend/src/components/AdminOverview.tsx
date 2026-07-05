import React, { useState, useEffect } from 'react';
import apiClient from '../api/client';
import '../pages/Pages.css';

interface Stats {
  total_orders: number;
  total_revenue: number;
  total_customers: number;
  pending_orders: number;
}

interface ShowToastProps {
  showToast: (message: string, type: string) => void;
}

export default function AdminOverview({ showToast }: ShowToastProps) {
  const [stats, setStats] = useState<Stats | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      setIsLoading(true);
      const response = await apiClient.get('/api/users/admin/dashboard/stats');
      setStats(response.data);
    } catch (error) {
      showToast('Failed to load dashboard stats', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      <h2 style={{ marginBottom: '2rem' }}>Dashboard Overview</h2>

      <div className="dashboard-grid">
        <div className="stat-card">
          <h3>Total Orders</h3>
          <div className="stat-value">{stats?.total_orders || 0}</div>
        </div>

        <div className="stat-card" style={{ borderLeftColor: 'var(--success)' }}>
          <h3>Total Revenue</h3>
          <div className="stat-value" style={{ color: 'var(--success)' }}>
            ${Number(stats?.total_revenue || 0).toFixed(2)}
          </div>
        </div>

        <div className="stat-card" style={{ borderLeftColor: '#2196F3' }}>
          <h3>Total Customers</h3>
          <div className="stat-value" style={{ color: '#2196F3' }}>
            {stats?.total_customers || 0}
          </div>
        </div>

        <div className="stat-card" style={{ borderLeftColor: '#FF9800' }}>
          <h3>Pending Orders</h3>
          <div className="stat-value" style={{ color: '#FF9800' }}>
            {stats?.pending_orders || 0}
          </div>
        </div>
      </div>

      <div className="card" style={{ marginTop: '2rem' }}>
        <h3>Quick Actions</h3>
        <p>Navigate using the sidebar menu to manage orders, products, and customers.</p>
      </div>
    </div>
  );
}
