import { collections } from "@/data/collections";
import { getProductsByCollection, products } from "@/data/products";
import type { Occasion } from "@/types";

export const fabricPages: Record<string, string> = {
  silk: "Silk",
  banarasi: "Banarasi Silk",
  kanjivaram: "Kanjivaram Silk",
  begumpuri: "Begumpuri",
  jamdani: "Jamdani",
  handloom: "Handloom",
  linen: "Linen",
  organza: "Organza",
  georgette: "Georgette",
  chanderi: "Chanderi",
  tussar: "Tussar Silk",
};

export const occasionPages: Record<string, Occasion> = {
  wedding: "Wedding",
  bridal: "Bridal",
  festive: "Festive",
  "party-wear": "Party Wear",
  "office-wear": "Office Wear",
  "everyday-elegance": "Everyday Elegance",
  "special-occasion": "Special Occasion",
};

export function getCollectionPageProducts(slug: string) {
  if (slug === "new-arrivals") return products.filter((p) => p.isNew);
  if (slug === "signature") return products.filter((p) => p.isFeatured);
  return getProductsByCollection(slug);
}

export function getFabricPageProducts(slug: string) {
  const fabric = fabricPages[slug];
  if (!fabric) return [];
  return slug === "silk"
    ? products.filter((p) => p.fabric.toLowerCase().includes("silk"))
    : products.filter((p) => p.fabric === fabric);
}

export function getOccasionPageProducts(slug: string) {
  const occasion = occasionPages[slug];
  return occasion ? products.filter((p) => p.occasion.includes(occasion)) : [];
}

const comingSoonPaths = new Set<string>([
  ...collections
    .filter((c) => getCollectionPageProducts(c.slug).length === 0)
    .map((c) => `/collections/${c.slug}`),
  ...Object.keys(fabricPages)
    .filter((slug) => getFabricPageProducts(slug).length === 0)
    .map((slug) => `/shop/fabric/${slug}`),
  ...Object.keys(occasionPages)
    .filter((slug) => getOccasionPageProducts(slug).length === 0)
    .map((slug) => `/shop/occasion/${slug}`),
]);

/** True when a collection, fabric or occasion link has no live products yet. */
export function isComingSoon(href: string) {
  return comingSoonPaths.has(href.split(/[?#]/)[0] ?? href);
}
