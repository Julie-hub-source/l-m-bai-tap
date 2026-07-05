import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './Pages.css';

interface ShowToastProps {
  showToast: (message: string, type: string) => void;
}

export default function CartPage({ showToast }: ShowToastProps) {
  const { items, totalPrice, totalItems, removeFromCart, updateCartItem, clearCart } = useCart();
  const navigate = useNavigate();

  const handleUpdateQuantity = async (itemId: number, quantity: number) => {
    try {
      if (quantity > 0) {
        await updateCartItem(itemId, quantity);
      }
    } catch (error: any) {
      showToast(error.response?.data?.detail || 'Failed to update cart', 'error');
    }
  };

  const handleRemoveItem = async (itemId: number) => {
    try {
      await removeFromCart(itemId);
      showToast('Item removed from cart', 'success');
    } catch (error: any) {
      showToast('Failed to remove item', 'error');
    }
  };

  const handleClearCart = async () => {
    if (window.confirm('Are you sure you want to clear your cart?')) {
      try {
        await clearCart();
        showToast('Cart cleared', 'success');
      } catch (error: any) {
        showToast('Failed to clear cart', 'error');
      }
    }
  };

  return (
    <div className="page">
      <section className="section">
        <div className="container">
          <h1>Shopping Cart</h1>

          {items.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '3rem' }}>
              <p style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>Your cart is empty</p>
              <Link to="/products" className="btn-primary">
                Continue Shopping
              </Link>
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: '2rem', marginTop: '2rem' }}>
              {/* Cart Items */}
              <div>
                {items.map((item) => (
                  <div key={item.id} className="cart-item">
                    <img
                      src={item.product?.image_url}
                      alt={item.product?.name}
                      style={{ width: '100px', height: '100px', objectFit: 'cover', borderRadius: '4px' }}
                    />
                    <div className="cart-item-info" style={{ flex: 1 }}>
                      <h3 style={{ marginBottom: '0.5rem' }}>{item.product?.name}</h3>
                      <div className="cart-item-price">
                        ${Number(item.product?.price || 0).toFixed(2)} each
                      </div>
                      <div style={{ marginTop: '0.5rem', color: 'var(--text-light)' }}>
                        Total: ${(Number(item.product?.price || 0) * item.quantity).toFixed(2)}
                      </div>
                    </div>
                    <div className="quantity-control">
                      <button
                        onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}
                        className="btn-ghost"
                      >
                        -
                      </button>
                      <input
                        type="number"
                        value={item.quantity}
                        onChange={(e) => handleUpdateQuantity(item.id, parseInt(e.target.value) || 1)}
                        min="1"
                      />
                      <button
                        onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}
                        className="btn-ghost"
                      >
                        +
                      </button>
                    </div>
                    <button
                      onClick={() => handleRemoveItem(item.id)}
                      className="btn-ghost"
                      style={{ color: 'var(--error)', marginLeft: '1rem' }}
                    >
                      Remove
                    </button>
                  </div>
                ))}

                <button
                  onClick={handleClearCart}
                  className="btn-ghost"
                  style={{ marginTop: '1rem', color: 'var(--error)' }}
                >
                  Clear All
                </button>
              </div>

              {/* Cart Summary */}
              <div className="cart-summary">
                <h3 style={{ marginBottom: '1.5rem' }}>Order Summary</h3>

                <div className="summary-row">
                  <span>Items:</span>
                  <span>{totalItems}</span>
                </div>

                <div className="summary-row">
                  <span>Subtotal:</span>
                  <span>${Number(totalPrice).toFixed(2)}</span>
                </div>

                <div className="summary-row">
                  <span>Shipping:</span>
                  <span>Free</span>
                </div>

                <div className="summary-row total">
                  <span>Total:</span>
                  <span className="total-price">${Number(totalPrice).toFixed(2)}</span>
                </div>

                <button
                  onClick={() => navigate('/checkout')}
                  className="btn-primary"
                  style={{ width: '100%', marginTop: '1.5rem', padding: '0.75rem' }}
                >
                  Proceed to Checkout
                </button>

                <Link
                  to="/products"
                  className="btn-ghost"
                  style={{ width: '100%', marginTop: '0.5rem', display: 'block', textAlign: 'center' }}
                >
                  Continue Shopping
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
