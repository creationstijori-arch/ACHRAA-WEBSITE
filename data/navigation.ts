import type { Category, NavItem } from "@/types";
import { campaignImages } from "@/data/image-assets";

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
        image: campaignImages.navSeason,
      },
      {
        title: "Signature Silks",
        href: "/collections/signature-silks",
        image: campaignImages.navSignature,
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
        image: campaignImages.navSilk,
      },
      {
        title: "Silk Edit",
        href: "/collections/royal-kanjivaram",
        image: campaignImages.heritageKanjivaram,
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
        image: campaignImages.navWedding,
      },
      {
        title: "Bridal Couture",
        href: "/collections/bridal-dreams",
        image: campaignImages.navBridal,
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
        image: campaignImages.navBridal,
      },
      {
        title: "Reception Ready",
        href: "/shop/occasion/special-occasion",
        image: campaignImages.navReception,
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
        image: campaignImages.heritageBanarasi,
      },
      {
        title: "Kanjivaram Silk",
        href: "/collections/royal-kanjivaram",
        image: campaignImages.heritageKanjivaram,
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
        image: campaignImages.heritageBanarasi,
      },
      {
        title: "Festive Banarasi",
        href: "/collections/festive-collection",
        image: campaignImages.collectionFestive,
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
        image: campaignImages.collectionDesigner,
      },
      {
        title: "Contemporary",
        href: "/collections/contemporary-elegance",
        image: campaignImages.heritageContemporary,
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
        image: campaignImages.collectionFestive,
      },
      {
        title: "Party Wear",
        href: "/shop/occasion/party-wear",
        image: campaignImages.heritageJamdani,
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
        image: campaignImages.collectionSignature,
      },
      {
        title: "Shop by Occasion",
        href: "/shop/occasion/wedding",
        image: campaignImages.bridal,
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
    image: campaignImages.navWedding,
  },
  {
    slug: "festive",
    name: "Festive",
    href: "/shop/occasion/festive",
    description:
      "Festive sarees in luminous colours for Diwali, Navratri and family gatherings across India.",
    image: campaignImages.collectionFestive,
  },
  {
    slug: "party-wear",
    name: "Party Wear",
    href: "/shop/occasion/party-wear",
    description:
      "Party wear sarees with contemporary silhouettes, soft sheen and cocktail-ready elegance.",
    image: campaignImages.heritageContemporary,
  },
  {
    slug: "office-wear",
    name: "Office Wear",
    href: "/shop/occasion/office-wear",
    description:
      "Refined office wear sarees in breathable fabrics and polished neutrals for everyday professionalism.",
    image: campaignImages.heritageChanderi,
  },
  {
    slug: "everyday-elegance",
    name: "Everyday Elegance",
    href: "/shop/occasion/everyday-elegance",
    description:
      "Lightweight everyday sarees for modern Indian women who want comfort with quiet luxury.",
    image: campaignImages.collectionNew,
  },
  {
    slug: "special-occasion",
    name: "Special Occasions",
    href: "/shop/occasion/special-occasion",
    description:
      "Special occasion sarees for engagements, receptions and milestone celebrations.",
    image: campaignImages.navReception,
  },
];

export const footerLinks = {
  about: [
    { label: "About Us", href: "/about" },
    { label: "Our Story", href: "/about/story" },
    { label: "The Journal", href: "/journal" },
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
    { label: "Bulk Order", href: "/bulk-order" },
  ],
};
