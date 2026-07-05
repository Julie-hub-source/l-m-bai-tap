import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Toast } from './components/Toast';
import { ProtectedRoute } from './components/ProtectedRoute';

import HomePage from './pages/HomePage';
import ProductListPage from './pages/ProductListPage';
import ProductDetailPage from './pages/ProductDetailPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import OrderConfirmationPage from './pages/OrderConfirmationPage';
import OrderHistoryPage from './pages/OrderHistoryPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import AdminDashboard from './pages/AdminDashboard';

import './styles/global.css';

function App() {
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' | 'info' } | null>(null);

  const showToast = (message: string, type: 'success' | 'error' | 'info' = 'success') => {
    setToast({ message, type });
  };

  return (
    <Router>
      <AuthProvider>
        <CartProvider>
          <div className="App">
            <Header />
            <main style={{ flex: 1 }}>
              <Routes>
                <Route path="/" element={<HomePage showToast={showToast} />} />
                <Route path="/products" element={<ProductListPage showToast={showToast} />} />
                <Route path="/products/:id" element={<ProductDetailPage showToast={showToast} />} />
                <Route path="/cart" element={<CartPage showToast={showToast} />} />
                <Route
                  path="/checkout"
                  element={
                    <ProtectedRoute>
                      <CheckoutPage showToast={showToast} />
                    </ProtectedRoute>
                  }
                />
                <Route path="/order-confirmation/:orderId" element={<OrderConfirmationPage />} />
                <Route
                  path="/orders"
                  element={
                    <ProtectedRoute>
                      <OrderHistoryPage showToast={showToast} />
                    </ProtectedRoute>
                  }
                />
                <Route path="/login" element={<LoginPage showToast={showToast} />} />
                <Route path="/register" element={<RegisterPage showToast={showToast} />} />
                <Route
                  path="/admin/*"
                  element={
                    <ProtectedRoute adminOnly>
                      <AdminDashboard showToast={showToast} />
                    </ProtectedRoute>
                  }
                />
              </Routes>
            </main>
            <Footer />
            {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
          </div>
        </CartProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;
