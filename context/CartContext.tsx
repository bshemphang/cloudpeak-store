'use client';
import { createContext, useContext, useSyncExternalStore, useState, ReactNode } from 'react';
import { buildCartLineId } from '../lib/product-utils';

export type CartItem = {
  id: string;
  productId: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
  size: string;
  color: string;
};

type AddToCartInput = {
  productId: string;
  name: string;
  price: number;
  image: string;
  size: string;
  color: string;
  quantity?: number;
};

type CartContextType = {
  cart: CartItem[];
  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addToCart: (item: AddToCartInput) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  cartTotal: number;
};

const CartContext = createContext<CartContextType | undefined>(undefined);

const STORAGE_KEY = 'cloudpeak_cart_v1';
const EMPTY_CART: CartItem[] = [];

// Cart lives in a module-level store so useSyncExternalStore can serve an
// SSR-safe empty snapshot while the client hydrates from localStorage.
let cart: CartItem[] = EMPTY_CART;
let hydrated = false;
const listeners = new Set<() => void>();

function emitChange() {
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot(): CartItem[] {
  // Load the persisted cart on the first client snapshot so consumers see the
  // saved cart before any of their effects run (parent effects fire last).
  if (!hydrated) {
    hydrated = true;
    cart = loadPersistedCart();
  }
  return cart;
}

function getServerSnapshot(): CartItem[] {
  return EMPTY_CART;
}

function loadPersistedCart(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return EMPTY_CART;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : EMPTY_CART;
  } catch {
    return EMPTY_CART;
  }
}

// True when a saved cart exists, even before the store has hydrated it.
export function hasSavedCartItems(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const parsed = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || '[]');
    return Array.isArray(parsed) && parsed.length > 0;
  } catch {
    return false;
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const cartState = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const openCart = () => setIsCartOpen(true);
  const closeCart = () => setIsCartOpen(false);

  const persistCart = (next: CartItem[]) => {
    cart = next;
    emitChange();
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Storage full or unavailable (private mode) — keep cart in memory only.
    }
  };

  const addToCart = ({ productId, name, price, image, size, color, quantity = 1 }: AddToCartInput) => {
    const lineId = buildCartLineId(productId, size, color);
    const existing = cart.find(item => item.id === lineId);
    persistCart(existing
      ? cart.map(item => (item.id === lineId ? { ...item, quantity: item.quantity + quantity } : item))
      : [...cart, { id: lineId, productId, name, price, image, size, color, quantity }]);
    openCart();
  };

  const removeFromCart = (id: string) => {
    persistCart(cart.filter(item => item.id !== id));
  };

  const updateQuantity = (id: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(id);
      return;
    }
    persistCart(cart.map(item => (item.id === id ? { ...item, quantity } : item)));
  };

  const clearCart = () => {
    persistCart(EMPTY_CART);
  };

  const cartTotal = cartState.reduce((total, item) => total + (item.price * item.quantity), 0);

  return (
    <CartContext.Provider value={{ cart: cartState, isCartOpen, openCart, closeCart, addToCart, removeFromCart, updateQuantity, clearCart, cartTotal }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within a CartProvider');
  return context;
};
