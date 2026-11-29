import React, { useCallback, useEffect, useMemo, useState } from 'react';
import type { ProductData } from '../data/products';
import { CartContext, type CartContextValue, type CartItem } from './cartContextObject';

const CART_STORAGE_KEY = 'doctor_greens_cart_v1';
const MIN_QUANTITY = 1;
const MAX_QUANTITY = 99;

function clampQuantity(qty: number): number {
  const normalized = Math.floor(Number.isFinite(qty) ? qty : MIN_QUANTITY);
  return Math.min(MAX_QUANTITY, Math.max(MIN_QUANTITY, normalized));
}

function isValidCartItem(value: unknown): value is CartItem {
  if (typeof value !== 'object' || value === null) return false;
  const candidate = value as Record<string, unknown>;
  return (
    typeof candidate.productId === 'string' &&
    candidate.productId.length > 0 &&
    typeof candidate.name === 'string' &&
    typeof candidate.packSize === 'string' &&
    typeof candidate.unitPrice === 'number' &&
    Number.isFinite(candidate.unitPrice) &&
    candidate.unitPrice >= 0 &&
    typeof candidate.quantity === 'number' &&
    Number.isFinite(candidate.quantity) &&
    candidate.quantity >= 1 &&
    typeof candidate.routePath === 'string'
  );
}

function loadCartFromStorage(): CartItem[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isValidCartItem).map((item) => ({
      ...item,
      quantity: clampQuantity(item.quantity),
    }));
  } catch {
    return [];
  }
}

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>(loadCartFromStorage);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage errors (e.g. private browsing or quota limits)
    }
  }, [items]);

  const addItem = useCallback((product: ProductData, quantity = 1) => {
    const safeQuantity = clampQuantity(quantity);
    setItems((prev) => {
      const existingIndex = prev.findIndex((item) => item.productId === product.id);
      if (existingIndex === -1) {
        return [
          ...prev,
          {
            productId: product.id,
            name: product.name,
            packSize: product.packSize,
            unitPrice: product.referencePrice,
            quantity: safeQuantity,
            routePath: product.routePath,
          },
        ];
      }

      return prev.map((item, idx) =>
        idx === existingIndex
          ? { ...item, quantity: clampQuantity(item.quantity + safeQuantity) }
          : item
      );
    });
  }, []);

  const updateQuantity = useCallback((productId: string, quantity: number) => {
    if (!Number.isFinite(quantity) || quantity <= 0) {
      setItems((prev) => prev.filter((item) => item.productId !== productId));
      return;
    }

    const safeQuantity = clampQuantity(quantity);
    setItems((prev) =>
      prev.map((item) =>
        item.productId === productId ? { ...item, quantity: safeQuantity } : item
      )
    );
  }, []);

  const removeItem = useCallback((productId: string) => {
    setItems((prev) => prev.filter((item) => item.productId !== productId));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const value = useMemo<CartContextValue>(() => {
    const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
    return {
      items,
      itemCount,
      subtotal,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
    };
  }, [items, addItem, updateQuantity, removeItem, clearCart]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};
