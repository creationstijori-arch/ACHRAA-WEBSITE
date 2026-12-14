import type { Campaign, Testimonial } from "@/types";
import { campaignImages, editorialImages } from "@/data/image-assets";

export const heroCampaigns: Campaign[] = [
  {
    id: "indian-heritage",
    eyebrow: "01 — Campaign",
    title: "THE ART OF\nINDIAN HERITAGE",
    subtitle: "An eternal expression of elegance.",
    ctaPrimary: { label: "Discover the Collection", href: "/collections/signature" },
    ctaSecondary: { label: "Explore Our Heritage", href: "/about" },
    image: campaignImages.hero01,
    mobileImage: campaignImages.hero01,
  },
  {
    id: "palace-night",
    eyebrow: "Bridal Atelier",
    title: "WOVEN FOR ROYAL NIGHTS",
    subtitle: "Heirloom silks for ceremonies lit by lanterns and devotion.",
    ctaPrimary: { label: "Shop Bridal", href: "/collections/bridal-dreams" },
    ctaSecondary: { label: "Wedding Edit", href: "/shop/occasion/wedding" },
    image: campaignImages.hero02,
    mobileImage: campaignImages.bridal,
  },
  {
    id: "soft-courts",
    eyebrow: "Contemporary Heirlooms",
    title: "SILK FOR THE MODERN COURT",
    subtitle: "Pastel luminosities and refined drapes for today's Indian woman.",
    ctaPrimary: {
      label: "Shop Contemporary",
      href: "/collections/contemporary-elegance",
    },
    ctaSecondary: { label: "New Arrivals", href: "/collections/new-arrivals" },
    image: campaignImages.hero03,
    mobileImage: campaignImages.collectionNew,
  },
];

export const signatureCampaign = {
  eyebrow: "Signature",
  title: "TIMELESS TREASURES. ETERNAL ELEGANCE.",
  subtitle:
    "Emerald courts, antique gold borders and ceremonial silks curated as living heirlooms.",
  href: "/collections/signature",
  image: campaignImages.signature,
};

export const royalCampaign = {
  eyebrow: "Bridal & Occasion",
  title: "TIMELESS BY TRADITION. ROYAL BY NATURE.",
  subtitle:
    "Wedding, bridal and festive sarees presented with cinematic architecture and antique gold light.",
  href: "/collections/bridal-dreams",
  image: campaignImages.bridal,
};

export const brandStory = {
  heading: "THE LEGACY OF ACHRAA",
  subheading: "Craftsmanship passed through generations",
  paragraphs: [
    "ACHRAA was imagined as a royal Indian fashion house—where Banarasi brocade, Kanjivaram temple borders and handloom poetry are presented with the reverence of international couture.",
    "From the silk corridors of Kanchipuram to the zari ateliers of Varanasi, every piece carries the quiet authority of craft. We curate textiles the way a palace archives heirlooms: with light, space and storytelling.",
    "Whether you seek a bridal silk, a festive Banarasi or a contemporary heirloom for everyday elegance, ACHRAA is where heritage becomes modern luxury.",
  ],
  image: campaignImages.brandStory,
  secondaryImage: campaignImages.brandSecondary,
};

export const craftsmanshipStories = [
  {
    title: "The Loom as Architecture",
    text: "Each handloom is a palace of threads—warp and weft engineered for drape, sheen and lasting structure.",
    image: editorialImages.craftLoom,
  },
  {
    title: "Zari, Light and Shadow",
    text: "Antique gold zari is composed to catch ceremonial light, echoing jharokha brilliance without excess.",
    image: editorialImages.craftZari,
  },
  {
    title: "Regional Weaving Traditions",
    text: "Banarasi, Kanjivaram, Chanderi and Bengal handloom stories are curated as distinct cultural dialects of silk.",
    image: editorialImages.craftRegions,
  },
];

export const heritageCollections = [
  {
    name: "Banarasi Heritage",
    tagline: "Brocade legends from Varanasi",
    href: "/collections/banarasi-heritage",
    image: campaignImages.heritageBanarasi,
  },
  {
    name: "Kanjivaram Royalty",
    tagline: "Temple borders. Pure South silk.",
    href: "/collections/royal-kanjivaram",
    image: campaignImages.heritageKanjivaram,
  },
  {
    name: "Bengal Handloom",
    tagline: "Ivory ceremony and crimson poetry",
    href: "/shop/occasion/bridal",
    image: campaignImages.heritageBengal,
  },
  {
    name: "Jamdani Stories",
    tagline: "Airy motifs, whispered detail",
    href: "/collections/festive-collection",
    image: campaignImages.heritageJamdani,
  },
  {
    name: "Chanderi Elegance",
    tagline: "Translucent light for day rituals",
    href: "/shop/fabric/chanderi",
    image: campaignImages.heritageChanderi,
  },
  {
    name: "Contemporary Heirlooms",
    tagline: "Modern courts. Enduring craft.",
    href: "/collections/contemporary-elegance",
    image: campaignImages.heritageContemporary,
  },
];

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Ananya Mehra",
    location: "Mumbai",
    quote:
      "The Banarasi I wore for my sister’s wedding felt like couture—rich without being heavy, and photographed like a palace editorial.",
    rating: 5,
  },
  {
    id: "2",
    name: "Keerthana Iyer",
    location: "Chennai",
    quote:
      "ACHRAA’s Kanjivaram edit is exceptional. Temple borders, true silk body, and packaging that felt like a luxury maison.",
    rating: 5,
  },
  {
    id: "3",
    name: "Ritika Banerjee",
    location: "Kolkata",
    quote:
      "I found a soft coral linen-silk for festive evenings. Elegant, breathable and unmistakably royal in spirit.",
    rating: 5,
  },
];

export const brandHighlights = [
  {
    title: "Artisan Weaves",
    text: "Handpicked Banarasi, Kanjivaram and handloom silks from heritage weaving clusters.",
  },
  {
    title: "India-wide Delivery",
    text: "Secure packaging and tracked shipping across major Indian cities and towns.",
  },
  {
    title: "Thoughtful Exchange",
    text: "Easy 7-day exchange on unused pieces with original tags and packaging.",
  },
  {
    title: "Styling Concierge",
    text: "Personal guidance for bridal, wedding guest and festive saree selection.",
  },
];

export const faqItems = [
  {
    question: "Where can I buy premium Banarasi sarees online?",
    answer:
      "ACHRAA offers a curated selection of premium Banarasi silk sarees online for Indian customers, featuring antique zari, floral butis and wedding-ready brocade.",
  },
  {
    question: "What are the different types of silk sarees?",
    answer:
      "Popular silk saree types include Banarasi silk from Varanasi, Kanjivaram silk from Tamil Nadu, Tussar silk, Chanderi, Tissue silk and Raw silk.",
  },
  {
    question: "Which saree is suitable for Indian weddings?",
    answer:
      "For Indian weddings, choose rich Banarasi or Kanjivaram silks with gold zari, structured borders and ceremonial colours such as crimson, ivory and deep jewel tones.",
  },
  {
    question: "How do I choose a saree for festive occasions?",
    answer:
      "For festive occasions, look for luminous colours, medium-weight silks and decorative borders that photograph well under evening light.",
  },
  {
    question: "What makes Kanjivaram silk sarees special?",
    answer:
      "Kanjivaram silk sarees are prized for dense mulberry silk, contrast borders, temple motifs and durable gold zari.",
  },
];
