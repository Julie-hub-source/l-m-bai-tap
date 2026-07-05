import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import apiClient from '../api/client';
import { useAuth } from './AuthContext';

interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  stock: number;
  category_id: number;
  image_url: string;
  created_at: string;
}

interface CartItem {
  id: number;
  product_id: number;
  quantity: number;
  added_at: string;
  product?: Product;
}

interface CartContextType {
  items: CartItem[];
  totalPrice: number;
  totalItems: number;
  isLoading: boolean;
  addToCart: (productId: number, quantity: number) => Promise<void>;
  updateCartItem: (itemId: number, quantity: number) => Promise<void>;
  removeFromCart: (itemId: number) => Promise<void>;
  clearCart: () => Promise<void>;
  refreshCart: () => Promise<void>;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const { isLoggedIn } = useAuth();
  const [items, setItems] = useState<CartItem[]>([]);
  const [totalPrice, setTotalPrice] = useState(0);
  const [totalItems, setTotalItems] = useState(0);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (isLoggedIn) {
      fetchCart();
    } else {
      setItems([]);
      setTotalPrice(0);
      setTotalItems(0);
    }
  }, [isLoggedIn]);

  const fetchCart = async () => {
    try {
      setIsLoading(true);
      const response = await apiClient.get('/api/cart');
      setItems(response.data.items);
      setTotalPrice(parseFloat(response.data.total_price));
      setTotalItems(response.data.total_items);
    } catch (error) {
      console.error('Error fetching cart:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const addToCart = async (productId: number, quantity: number) => {
    try {
      const response = await apiClient.post('/api/cart', { product_id: productId, quantity });
      await fetchCart();
    } catch (error) {
      throw error;
    }
  };

  const updateCartItem = async (itemId: number, quantity: number) => {
    try {
      await apiClient.put(`/api/cart/${itemId}?quantity=${quantity}`);
      await fetchCart();
    } catch (error) {
      throw error;
    }
  };

  const removeFromCart = async (itemId: number) => {
    try {
      await apiClient.delete(`/api/cart/${itemId}`);
      await fetchCart();
    } catch (error) {
      throw error;
    }
  };

  const clearCart = async () => {
    try {
      await apiClient.delete('/api/cart');
      await fetchCart();
    } catch (error) {
      throw error;
    }
  };

  const refreshCart = async () => {
    await fetchCart();
  };

  return (
    <CartContext.Provider value={{ items, totalPrice, totalItems, isLoading, addToCart, updateCartItem, removeFromCart, clearCart, refreshCart }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
