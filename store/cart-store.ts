"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CartItem } from "@/types";
import { getProductById } from "@/data/products";
import { purchasableColors } from "@/lib/utils";

function verifiedColor(productId: string, color: string): string {
  const product = getProductById(productId);
  if (!product) return color;
  const options = purchasableColors(product);
  return options.some((option) => option.name === color) ? color : (options[0]?.name ?? color);
}

function normalizeItems(items: CartItem[]): CartItem[] {
  const merged: CartItem[] = [];
  for (const item of items) {
    const color = verifiedColor(item.productId, item.color);
    const existing = merged.find(
      (line) => line.productId === item.productId && line.color === color,
    );
    if (existing) existing.quantity += item.quantity;
    else merged.push({ ...item, color });
  }
  return merged;
}

interface CartState {
  items: CartItem[];
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
  addItem: (productId: string, color: string, quantity?: number) => void;
  removeItem: (productId: string, color: string) => void;
  updateQuantity: (productId: string, color: string, quantity: number) => void;
  clearCart: () => void;
  itemCount: () => number;
  subtotal: () => number;
  discount: () => number;
  grandTotal: () => number;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,
      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),
      toggleCart: () => set((state) => ({ isOpen: !state.isOpen })),
      addItem: (productId, requestedColor, quantity = 1) => {
        const color = verifiedColor(productId, requestedColor);
        set((state) => {
          const existing = state.items.find(
            (item) => item.productId === productId && item.color === color,
          );
          if (existing) {
            return {
              items: state.items.map((item) =>
                item.productId === productId && item.color === color
                  ? { ...item, quantity: item.quantity + quantity }
                  : item,
              ),
              isOpen: true,
            };
          }
          return {
            items: [...state.items, { productId, color, quantity }],
            isOpen: true,
          };
        });
      },
      removeItem: (productId, color) =>
        set((state) => ({
          items: state.items.filter(
            (item) => !(item.productId === productId && item.color === color),
          ),
        })),
      updateQuantity: (productId, color, quantity) =>
        set((state) => ({
          items:
            quantity <= 0
              ? state.items.filter(
                  (item) => !(item.productId === productId && item.color === color),
                )
              : state.items.map((item) =>
                  item.productId === productId && item.color === color
                    ? { ...item, quantity }
                    : item,
                ),
        })),
      clearCart: () => set({ items: [] }),
      itemCount: () => get().items.reduce((sum, item) => sum + item.quantity, 0),
      /** Catalogue INR subtotal only — use useCartMerchandiseTotals for selling prices. */
      subtotal: () =>
        get().items.reduce((sum, item) => {
          const product = getProductById(item.productId);
          return sum + (product?.price ?? 0) * item.quantity;
        }, 0),
      /** Catalogue list-price savings in INR — scale via merchandise helpers for display. */
      discount: () =>
        get().items.reduce((sum, item) => {
          const product = getProductById(item.productId);
          if (!product?.originalPrice) return sum;
          return sum + (product.originalPrice - product.price) * item.quantity;
        }, 0),
      grandTotal: () => get().subtotal(),
    }),
    {
      name: "achraa-cart",
      partialize: (state) => ({ items: state.items }),
      merge: (persisted, current) => {
        const items = (persisted as Partial<CartState> | undefined)?.items;
        return Array.isArray(items) ? { ...current, items: normalizeItems(items) } : current;
      },
    },
  ),
);
