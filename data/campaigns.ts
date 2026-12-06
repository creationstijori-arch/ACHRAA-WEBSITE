import type { Campaign, Testimonial } from "@/types";

export const heroCampaigns: Campaign[] = [
  {
    id: "art-of-elegance",
    eyebrow: "Autumn Atelier 2026",
    title: "THE ART OF INDIAN ELEGANCE",
    subtitle: "Timeless drapes. Extraordinary craftsmanship.",
    ctaPrimary: { label: "Explore Collection", href: "/collections/signature" },
    ctaSecondary: { label: "Discover More", href: "/about" },
    image: "/images/hero-red-gold.jpg",
    mobileImage: "/images/hero-red-gold.jpg",
  },
  {
    id: "bridal-night",
    eyebrow: "Bridal Dreams",
    title: "WOVEN FOR THE NIGHT",
    subtitle: "Heirloom silks for wedding rituals and reception light.",
    ctaPrimary: { label: "Shop Bridal", href: "/collections/bridal-dreams" },
    ctaSecondary: { label: "View Lookbook", href: "/collections" },
    image: "/images/hero-night.jpg",
    mobileImage: "/images/bridal-red.jpg",
  },
  {
    id: "soft-modern",
    eyebrow: "Contemporary Elegance",
    title: "SOFT POWER IN SILK",
    subtitle: "Modern pastels and luminous drapes for today’s Indian woman.",
    ctaPrimary: {
      label: "Shop Contemporary",
      href: "/collections/contemporary-elegance",
    },
    ctaSecondary: { label: "New Arrivals", href: "/collections/new-arrivals" },
    image: "/images/hero-blush.jpg",
    mobileImage: "/images/silk-pink.jpg",
  },
];

export const signatureCampaign = {
  eyebrow: "Signature Collection",
  title: "HOUSE CODES OF HERITAGE",
  subtitle:
    "From Banarasi brocade to Kanjivaram temple borders, ACHRAA celebrates Indian craftsmanship through a modern luxury lens.",
  href: "/collections/signature",
  image: "/images/studio-plum.jpg",
};

export const brandStory = {
  heading: "WEAVING STORIES THROUGH GENERATIONS",
  paragraphs: [
    "ACHRAA was founded on a belief that Indian sarees deserve the same editorial reverence as international couture. Every weave we curate carries the quiet authority of craft—handloom traditions refined for the contemporary wardrobe.",
    "From the silk looms of Kanchipuram to the zari ateliers of Varanasi, our collections honour artisans whose knowledge travels through generations. We present these textiles with generous space, cinematic photography and considered storytelling.",
    "Whether you seek a bridal Banarasi, a festive Kanjivaram or a lightweight everyday silk, ACHRAA is where heritage craftsmanship meets modern Indian fashion.",
  ],
  image: "/images/loom.jpg",
  secondaryImage: "/images/wedding-ivory.jpg",
};

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Ananya Mehra",
    location: "Mumbai",
    quote:
      "The Banarasi I wore for my sister’s wedding felt like couture—rich without being heavy, and photographed beautifully.",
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
      "I found a soft coral linen-silk for festive evenings. Elegant, breathable and unmistakably premium.",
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
      "ACHRAA offers a curated selection of premium Banarasi silk sarees online for Indian customers, featuring antique zari, floral butis and wedding-ready brocade. Browse the Banarasi Heritage collection for detailed fabric notes and craftsmanship stories.",
  },
  {
    question: "What are the different types of silk sarees?",
    answer:
      "Popular silk saree types include Banarasi silk from Varanasi, Kanjivaram silk from Tamil Nadu, Tussar silk, Chanderi, Tissue silk and Raw silk. Each differs in texture, sheen, border language and occasion suitability.",
  },
  {
    question: "Which saree is suitable for Indian weddings?",
    answer:
      "For Indian weddings, choose rich Banarasi or Kanjivaram silks with gold zari, structured borders and ceremonial colours such as red, maroon, ivory and deep jewel tones. Bridal and Wedding collections at ACHRAA are curated specifically for ceremonies and receptions.",
  },
  {
    question: "How do I choose a saree for festive occasions?",
    answer:
      "For festive occasions, look for luminous colours, medium-weight silks and decorative borders that photograph well under evening light. Festive Collection and Party Wear edits balance comfort with celebration-ready detailing.",
  },
  {
    question: "What makes Kanjivaram silk sarees special?",
    answer:
      "Kanjivaram silk sarees are prized for dense mulberry silk, contrast borders, temple motifs and durable gold zari. Their structure and colour depth make them enduring choices for South Indian weddings and grand festive rituals.",
  },
];
