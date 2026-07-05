import React, { useState } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import AdminOverview from '../components/AdminOverview';
import AdminOrders from '../components/AdminOrders';
import AdminProducts from '../components/AdminProducts';
import AdminUsers from '../components/AdminUsers';
import './Pages.css';

interface ShowToastProps {
  showToast: (message: string, type: string) => void;
}

export default function AdminDashboard({ showToast }: ShowToastProps) {
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="page">
      <div style={{ display: 'grid', gridTemplateColumns: '200px 1fr', minHeight: 'calc(100vh - 200px)' }}>
        {/* Sidebar */}
        <nav style={{ backgroundColor: 'var(--secondary)', padding: '1rem' }}>
          <div style={{ color: 'white', marginBottom: '2rem' }}>
            <h3>Admin Panel</h3>
          </div>
          <ul style={{ listStyle: 'none' }}>
            <li>
              <Link
                to="/admin"
                style={{
                  display: 'block',
                  padding: '0.75rem 1rem',
                  color: isActive('/admin') ? 'var(--primary)' : 'white',
                  backgroundColor: isActive('/admin') ? 'rgba(255, 107, 53, 0.1)' : 'transparent',
                  borderLeft: isActive('/admin') ? '3px solid var(--primary)' : 'none',
                  textDecoration: 'none',
                }}
              >
                Dashboard
              </Link>
            </li>
            <li>
              <Link
                to="/admin/orders"
                style={{
                  display: 'block',
                  padding: '0.75rem 1rem',
                  color: isActive('/admin/orders') ? 'var(--primary)' : 'white',
                  backgroundColor: isActive('/admin/orders') ? 'rgba(255, 107, 53, 0.1)' : 'transparent',
                  borderLeft: isActive('/admin/orders') ? '3px solid var(--primary)' : 'none',
                  textDecoration: 'none',
                }}
              >
                Orders
              </Link>
            </li>
            <li>
              <Link
                to="/admin/products"
                style={{
                  display: 'block',
                  padding: '0.75rem 1rem',
                  color: isActive('/admin/products') ? 'var(--primary)' : 'white',
                  backgroundColor: isActive('/admin/products') ? 'rgba(255, 107, 53, 0.1)' : 'transparent',
                  borderLeft: isActive('/admin/products') ? '3px solid var(--primary)' : 'none',
                  textDecoration: 'none',
                }}
              >
                Products
              </Link>
            </li>
            <li>
              <Link
                to="/admin/users"
                style={{
                  display: 'block',
                  padding: '0.75rem 1rem',
                  color: isActive('/admin/users') ? 'var(--primary)' : 'white',
                  backgroundColor: isActive('/admin/users') ? 'rgba(255, 107, 53, 0.1)' : 'transparent',
                  borderLeft: isActive('/admin/users') ? '3px solid var(--primary)' : 'none',
                  textDecoration: 'none',
                }}
              >
                Customers
              </Link>
            </li>
          </ul>
        </nav>

        {/* Content */}
        <div style={{ padding: '2rem' }}>
          <Routes>
            <Route path="/" element={<AdminOverview showToast={showToast} />} />
            <Route path="/orders" element={<AdminOrders showToast={showToast} />} />
            <Route path="/products" element={<AdminProducts showToast={showToast} />} />
            <Route path="/users" element={<AdminUsers showToast={showToast} />} />
          </Routes>
        </div>
      </div>
    </div>
  );
}
