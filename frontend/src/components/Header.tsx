import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import './Header.css';

export function Header() {
  const { user, isLoggedIn, logout } = useAuth();
  const { totalItems } = useCart();
  const navigate = useNavigate();
  const [showMenu, setShowMenu] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleLogout = () => {
    logout();
    navigate('/');
    setShowMenu(false);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery)}`);
      setSearchQuery('');
    }
  };

  return (
    <header className="header">
      <div className="container header-content">
        <Link to="/" className="logo">
          SimpleShop
        </Link>

        <form className="search-form" onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Search products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button type="submit" className="btn-primary">Search</button>
        </form>

        <nav className="nav-links">
          <Link to="/products" className="nav-link">Shop</Link>

          {isLoggedIn && (
            <>
              <Link to="/cart" className="nav-link cart-link">
                Cart
                {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
              </Link>
              {user?.role === 'admin' && (
                <Link to="/admin" className="nav-link">Admin</Link>
              )}
            </>
          )}

          <div className="user-menu">
            <button className="menu-trigger" onClick={() => setShowMenu(!showMenu)}>
              {isLoggedIn ? user?.name || 'Account' : 'Login'}
            </button>

            {showMenu && (
              <div className="dropdown-menu">
                {isLoggedIn ? (
                  <>
                    <Link to="/profile" className="menu-item" onClick={() => setShowMenu(false)}>
                      Profile
                    </Link>
                    <Link to="/orders" className="menu-item" onClick={() => setShowMenu(false)}>
                      My Orders
                    </Link>
                    <button className="menu-item logout-btn" onClick={handleLogout}>
                      Logout
                    </button>
                  </>
                ) : (
                  <>
                    <Link to="/login" className="menu-item" onClick={() => setShowMenu(false)}>
                      Login
                    </Link>
                    <Link to="/register" className="menu-item" onClick={() => setShowMenu(false)}>
                      Register
                    </Link>
                  </>
                )}
              </div>
            )}
          </div>
        </nav>
      </div>
    </header>
  );
}
