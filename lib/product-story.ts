import type { Fabric, Product } from "@/types";

/** Verified regional associations derived from fabric classification only. */
const FABRIC_ORIGIN: Partial<Record<Fabric, string>> = {
  "Banarasi Silk": "Varanasi (Banaras), Uttar Pradesh",
  "Kanjivaram Silk": "Kanchipuram, Tamil Nadu",
  Begumpuri: "Begumpuri tradition, Bengal",
  Jamdani: "Jamdani weaving tradition",
  Chanderi: "Chanderi, Madhya Pradesh",
  "Tussar Silk": "Eastern India wild silk traditions",
  "Cotton Silk": "Indian handloom cotton–silk blends",
};

/**
 * Builds PDP story copy strictly from existing product fields.
 * Does not invent motifs, techniques, or origins beyond fabric mapping + craftsmanship text.
 */
export function getProductStory(product: Product) {
  const origin = FABRIC_ORIGIN[product.fabric] ?? null;

  return {
    heading: "The Story Behind This Saree",
    lead: product.shortDescription,
    paragraphs: [product.description, product.craftsmanship].filter(Boolean),
    facts: [
      product.material ? { label: "Fabric composition", value: product.material } : null,
      { label: "Weave", value: product.fabric },
      { label: "Craftsmanship", value: product.craftsmanship },
      origin ? { label: "Regional tradition", value: origin } : null,
      { label: "Collection", value: product.collection.replace(/-/g, " ") },
      { label: "Occasion", value: product.occasion.join(", ") },
      { label: "Care", value: product.care },
    ].filter(Boolean) as { label: string; value: string }[],
  };
}

export function galleryCaption(index: number, total: number) {
  if (total <= 1) return "Primary view";
  if (index === 0) return "Primary photograph";
  if (index === 1) return "Alternate view";
  if (index === total - 1) return "Detail view";
  return `Gallery view ${index + 1}`;
}
