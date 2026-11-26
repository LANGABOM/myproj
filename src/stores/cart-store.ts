"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { getProduct } from "@/data/products";
import type { CartItem } from "@/types";

interface CartState {
  items: CartItem[];
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addItem: (productId: string) => void;
  setQuantity: (productId: string, quantity: number) => void;
  removeItem: (productId: string) => void;
  clearCart: () => void;
}

export const useCartStore = create<CartState>()(persist((set) => ({
  items: [],
  isOpen: false,
  openCart: () => set({ isOpen: true }),
  closeCart: () => set({ isOpen: false }),
  addItem: (productId) => set((state) => {
    if (!getProduct(productId)) return state;
    const existing = state.items.find((item) => item.productId === productId);
    return {
      isOpen: true,
      items: existing
        ? state.items.map((item) => item.productId === productId ? { ...item, quantity: Math.min(99, item.quantity + 1) } : item)
        : [...state.items, { productId, quantity: 1 }],
    };
  }),
  setQuantity: (productId, quantity) => set((state) => ({
    items: state.items.map((item) => item.productId === productId ? { ...item, quantity: Math.min(99, Math.max(1, Math.trunc(quantity) || 1)) } : item),
  })),
  removeItem: (productId) => set((state) => ({ items: state.items.filter((item) => item.productId !== productId) })),
  clearCart: () => set({ items: [] }),
}), { name: "form-field-cart", storage: createJSONStorage(() => localStorage), partialize: (state) => ({ items: state.items }), version: 1 }));

export const selectCartCount = (state: CartState) => state.items.reduce((count, item) => count + item.quantity, 0);
export const selectSubtotal = (state: CartState) => state.items.reduce((sum, item) => sum + (getProduct(item.productId)?.price ?? 0) * item.quantity, 0);
