import React, { createContext, useContext, useEffect, useState } from 'react';
import type { CartItem, Product } from '../types/store';

interface CartContextValue {
  items: CartItem[];
  isCartOpen: boolean;
  orderNote: string;
  totalCount: number;
  subtotal: number;
  openCart: () => void;
  closeCart: () => void;
  addToCart: (product: Product, quantity?: number, variant?: string) => void;
  updateQuantity: (handle: string, variant: string, quantity: number) => void;
  removeItem: (handle: string, variant: string) => void;
  clearCart: () => void;
  setOrderNote: (note: string) => void;
}

const CartContext = createContext<CartContextValue | null>(null);
const STORAGE_KEY = 'gehen_react_cart_v1';

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as CartItem[]) : [];
    } catch {
      return [];
    }
  });
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [orderNote, setOrderNote] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // ignore storage errors
    }
  }, [items]);

  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  const addToCart = (product: Product, quantity = 1, variant = 'Standard (5.5m + 0.8m Blouse)') => {
    setItems((prev) => {
      const idx = prev.findIndex((i) => i.product.handle === product.handle && i.variant === variant);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], quantity: next[idx].quantity + quantity };
        return next;
      }
      return [...prev, { product, variant, quantity }];
    });
    setIsCartOpen(true);
  };

  const updateQuantity = (handle: string, variant: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(handle, variant);
      return;
    }
    setItems((prev) =>
      prev.map((i) => (i.product.handle === handle && i.variant === variant ? { ...i, quantity } : i))
    );
  };

  const removeItem = (handle: string, variant: string) => {
    setItems((prev) => prev.filter((i) => !(i.product.handle === handle && i.variant === variant)));
  };

  const clearCart = () => setItems([]);

  return (
    <CartContext.Provider
      value={{
        items,
        isCartOpen,
        orderNote,
        totalCount,
        subtotal,
        openCart: () => setIsCartOpen(true),
        closeCart: () => setIsCartOpen(false),
        addToCart,
        updateQuantity,
        removeItem,
        clearCart,
        setOrderNote,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
