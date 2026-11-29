import { createContext } from 'react';
import type { ProductData } from '../data/products';

export interface CartItem {
  readonly productId: string;
  readonly name: string;
  readonly packSize: string;
  readonly unitPrice: number;
  readonly quantity: number;
  readonly routePath: string;
}

export interface CartContextValue {
  readonly items: readonly CartItem[];
  readonly itemCount: number;
  readonly subtotal: number;
  readonly addItem: (product: ProductData, quantity?: number) => void;
  readonly updateQuantity: (productId: string, quantity: number) => void;
  readonly removeItem: (productId: string) => void;
  readonly clearCart: () => void;
}

export const CartContext = createContext<CartContextValue | null>(null);
