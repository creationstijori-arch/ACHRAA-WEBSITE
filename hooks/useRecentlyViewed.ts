"use client";

import { useEffect, useState } from "react";
import { getProductById, products } from "@/data/products";
import type { Product } from "@/types";

const STORAGE_KEY = "achraa-recently-viewed";
const MAX_ITEMS = 8;

function readIds(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((id): id is string => typeof id === "string");
  } catch {
    return [];
  }
}

function writeIds(ids: string[]) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(ids.slice(0, MAX_ITEMS)));
  } catch {
    /* ignore quota / private mode */
  }
}

/** Record a product view and return other recently viewed products. */
export function useRecentlyViewed(currentProductId: string): Product[] {
  const [items, setItems] = useState<Product[]>([]);

  useEffect(() => {
    const previous = readIds().filter((id) => id !== currentProductId);
    const next = [currentProductId, ...previous].slice(0, MAX_ITEMS);
    writeIds(next);

    const viewed = previous
      .map((id) => getProductById(id))
      .filter((product): product is Product => Boolean(product))
      .slice(0, 4);

    setItems(
      viewed.length > 0
        ? viewed
        : products.filter((product) => product.id !== currentProductId).slice(0, 4),
    );
  }, [currentProductId]);

  return items;
}
