import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { Product, ProductColor } from "@/types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export { formatINR } from "@/lib/commerce/currency";

export function discountPercent(price: number, originalPrice?: number): number | null {
  if (!originalPrice || originalPrice <= price) return null;
  return Math.round(((originalPrice - price) / originalPrice) * 100);
}

/** Weave and, when supplied, fibre content — e.g. "Jamdani · 100% Pure Cotton". */
export function textileLabel(product: Pick<Product, "fabric" | "material">): string {
  return product.material ? `${product.fabric} · ${product.material}` : product.fabric;
}

/** Colours a customer can actually choose and buy. */
export function purchasableColors(product: Pick<Product, "colors">): ProductColor[] {
  const [primary, ...variants] = product.colors;
  if (!primary) return [];
  return [
    primary,
    ...variants.filter(
      (variant) => Boolean(variant.sku) && Boolean(variant.images?.length) && variant.available === true,
    ),
  ];
}

/** Photographs for the chosen colour; the primary colour uses the product gallery. */
export function imagesForColor(product: Pick<Product, "colors" | "images">, colorName?: string): string[] {
  const variant = purchasableColors(product).find((color) => color.name === colorName);
  return variant?.images?.length ? variant.images : product.images;
}

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export const SITE = {
  name: "ACHRAA",
  tagline: "An Eternal Legacy of Elegance",
  description:
    "ACHRAA is a royal Indian luxury saree house celebrating Banarasi, Kanjivaram, bridal and heritage silk craftsmanship through an international editorial lens.",
  url: "https://www.achraa.com",
  locale: "en_IN",
  currency: "INR",
  email: "atelier@achraa.com",
  phone: "+91 98765 43210",
} as const;

export const INDIAN_STATES = [
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chhattisgarh",
  "Delhi",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
] as const;
