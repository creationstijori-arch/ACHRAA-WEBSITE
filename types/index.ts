export type Fabric =
  | "Banarasi Silk"
  | "Kanjivaram Silk"
  | "Chanderi"
  | "Tussar Silk"
  | "Organza"
  | "Georgette"
  | "Linen"
  | "Cotton Silk"
  | "Tissue Silk"
  | "Raw Silk"
  | "Begumpuri"
  | "Jamdani"
  | "Handloom";

/** Verified fibre content. `Fabric` names the weave or textile tradition, not the fibre. */
export type Material = "100% Pure Cotton";

export type Occasion =
  | "Wedding"
  | "Bridal"
  | "Festive"
  | "Party Wear"
  | "Office Wear"
  | "Everyday Elegance"
  | "Special Occasion";

export type CollectionSlug =
  | "banarasi-heritage"
  | "bridal-dreams"
  | "royal-kanjivaram"
  | "contemporary-elegance"
  | "festive-collection"
  | "designer-sarees"
  | "new-arrivals"
  | "signature"
  | "signature-silks"
  | "begumpuri-sarees"
  | "bengal-handloom"
  | "jamdani";

/**
 * The first colour is the product as photographed in `Product.images`.
 * Any further colour is offered to customers only once it is a genuine
 * variant with its own `sku`, its own `images` and `available: true`.
 */
export interface ProductColor {
  name: string;
  hex: string;
  sku?: string;
  images?: string[];
  available?: boolean;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  craftsmanship: string;
  fabric: Fabric;
  /** Omit unless the fibre content has been supplied for this product. */
  material?: Material;
  occasion: Occasion[];
  collection: CollectionSlug;
  price: number;
  originalPrice?: number;
  colors: ProductColor[];
  images: string[];
  length: string;
  blouse: string;
  care: string;
  isNew?: boolean;
  isTrending?: boolean;
  isFeatured?: boolean;
  popularity: number;
  createdAt: string;
  tags: string[];
}

export interface Collection {
  slug: CollectionSlug;
  name: string;
  tagline: string;
  description: string;
  image: string;
  /** CSS `object-position` for the collection banner crop. */
  imagePosition?: string;
  featured?: boolean;
  /** Products woven in these fabrics also belong here, in addition to their primary `collection`. */
  fabrics?: Fabric[];
}

export interface Category {
  slug: string;
  name: string;
  href: string;
  description: string;
  image: string;
}

export interface NavItem {
  label: string;
  href: string;
  featured?: {
    title: string;
    href: string;
    image: string;
  }[];
}

export interface Campaign {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaPrimary: { label: string; href: string };
  ctaSecondary: { label: string; href: string };
  image: string;
  mobileImage?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  quote: string;
  rating: number;
  /**
   * `true` only for feedback received from a real, consenting customer.
   * Anything else is placeholder copy and is labelled as a sample on the site.
   */
  verified: boolean;
}

export interface CartItem {
  productId: string;
  quantity: number;
  color: string;
}

export interface WishlistItem {
  productId: string;
}
