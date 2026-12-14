import type { Category, NavItem } from "@/types";

export const announcement =
  "Complimentary shipping across India on orders above ₹7,999 · Easy 7-day exchange";

export const navigation: NavItem[] = [
  {
    label: "New Arrivals",
    href: "/collections/new-arrivals",
    featured: [
      {
        title: "Season Edit",
        href: "/collections/new-arrivals",
        image: "/images/hero-blush.jpg",
      },
      {
        title: "Signature Silks",
        href: "/collections/signature",
        image: "/images/hero-red-gold.jpg",
      },
    ],
  },
  {
    label: "Sarees",
    href: "/sarees",
    featured: [
      {
        title: "All Sarees",
        href: "/sarees",
        image: "/images/silk-teal.jpg",
      },
      {
        title: "Silk Edit",
        href: "/collections/royal-kanjivaram",
        image: "/images/kanjivaram-yellow.jpg",
      },
    ],
  },
  {
    label: "Wedding Collection",
    href: "/collections/bridal-dreams",
    featured: [
      {
        title: "Wedding Guest",
        href: "/shop/occasion/wedding",
        image: "/images/wedding-ivory.jpg",
      },
      {
        title: "Bridal Couture",
        href: "/collections/bridal-dreams",
        image: "/images/bridal-red.jpg",
      },
    ],
  },
  {
    label: "Bridal",
    href: "/shop/occasion/bridal",
    featured: [
      {
        title: "Bridal Dreams",
        href: "/collections/bridal-dreams",
        image: "/images/hero-night.jpg",
      },
      {
        title: "Reception Ready",
        href: "/shop/occasion/special-occasion",
        image: "/images/studio-plum.jpg",
      },
    ],
  },
  {
    label: "Silk Sarees",
    href: "/shop/fabric/silk",
    featured: [
      {
        title: "Banarasi Silk",
        href: "/collections/banarasi-heritage",
        image: "/images/studio-plum.jpg",
      },
      {
        title: "Kanjivaram Silk",
        href: "/collections/royal-kanjivaram",
        image: "/images/kanjivaram-yellow.jpg",
      },
    ],
  },
  {
    label: "Banarasi",
    href: "/collections/banarasi-heritage",
    featured: [
      {
        title: "Heritage Brocade",
        href: "/collections/banarasi-heritage",
        image: "/images/studio-plum.jpg",
      },
      {
        title: "Festive Banarasi",
        href: "/collections/festive-collection",
        image: "/images/silk-teal.jpg",
      },
    ],
  },
  {
    label: "Designer Collection",
    href: "/collections/designer-sarees",
    featured: [
      {
        title: "Designer Edit",
        href: "/collections/designer-sarees",
        image: "/images/silk-pink.jpg",
      },
      {
        title: "Contemporary",
        href: "/collections/contemporary-elegance",
        image: "/images/silk-lavender.jpg",
      },
    ],
  },
  {
    label: "Festive Wear",
    href: "/collections/festive-collection",
    featured: [
      {
        title: "Festive Lights",
        href: "/collections/festive-collection",
        image: "/images/silk-teal.jpg",
      },
      {
        title: "Party Wear",
        href: "/shop/occasion/party-wear",
        image: "/images/everyday-coral.jpg",
      },
    ],
  },
  {
    label: "Collections",
    href: "/collections",
    featured: [
      {
        title: "View All Collections",
        href: "/collections",
        image: "/images/hero-red-gold.jpg",
      },
      {
        title: "Shop by Occasion",
        href: "/shop/occasion/wedding",
        image: "/images/bridal-red.jpg",
      },
    ],
  },
];

export const occasions: Category[] = [
  {
    slug: "wedding",
    name: "Wedding",
    href: "/shop/occasion/wedding",
    description:
      "Wedding sarees for ceremonies, receptions and family celebrations—rich silks, gold detailing and occasion-ready drapes.",
    image: "/images/wedding-ivory.jpg",
  },
  {
    slug: "festive",
    name: "Festive",
    href: "/shop/occasion/festive",
    description:
      "Festive sarees in luminous colours for Diwali, Navratri and family gatherings across India.",
    image: "/images/silk-teal.jpg",
  },
  {
    slug: "party-wear",
    name: "Party Wear",
    href: "/shop/occasion/party-wear",
    description:
      "Party wear sarees with contemporary silhouettes, soft sheen and cocktail-ready elegance.",
    image: "/images/silk-pink.jpg",
  },
  {
    slug: "office-wear",
    name: "Office Wear",
    href: "/shop/occasion/office-wear",
    description:
      "Refined office wear sarees in breathable fabrics and polished neutrals for everyday professionalism.",
    image: "/images/silk-lavender.jpg",
  },
  {
    slug: "everyday-elegance",
    name: "Everyday Elegance",
    href: "/shop/occasion/everyday-elegance",
    description:
      "Lightweight everyday sarees for modern Indian women who want comfort with quiet luxury.",
    image: "/images/everyday-coral.jpg",
  },
  {
    slug: "special-occasion",
    name: "Special Occasions",
    href: "/shop/occasion/special-occasion",
    description:
      "Special occasion sarees for engagements, receptions and milestone celebrations.",
    image: "/images/hero-night.jpg",
  },
];

export const footerLinks = {
  about: [
    { label: "About Us", href: "/about" },
    { label: "Contact Us", href: "/contact" },
    { label: "FAQ", href: "/faq" },
    { label: "Track Order", href: "/track-order" },
  ],
  help: [
    { label: "Shipping Policy", href: "/shipping" },
    { label: "International Shopping", href: "/international-shopping" },
    { label: "Returns & Exchange", href: "/returns" },
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms & Conditions", href: "/terms" },
  ],
  shop: [
    { label: "New Arrivals", href: "/collections/new-arrivals" },
    { label: "Bridal Collection", href: "/collections/bridal-dreams" },
    { label: "Banarasi Heritage", href: "/collections/banarasi-heritage" },
    { label: "All Sarees", href: "/sarees" },
  ],
};
