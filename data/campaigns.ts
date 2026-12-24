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
    ctaPrimary: { label: "Wedding Edit", href: "/shop/occasion/wedding" },
    ctaSecondary: { label: "Bridal · Coming Soon", href: "/collections/bridal-dreams" },
    image: campaignImages.hero02,
    mobileImage: campaignImages.bridal,
  },
  {
    id: "soft-courts",
    eyebrow: "Contemporary Heirlooms",
    title: "SILK FOR THE MODERN COURT",
    subtitle: "Pastel luminosities and refined drapes for today's Indian woman.",
    ctaPrimary: { label: "New Arrivals", href: "/collections/new-arrivals" },
    ctaSecondary: {
      label: "Contemporary · Coming Soon",
      href: "/collections/contemporary-elegance",
    },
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
    "Wedding and festive sarees presented with cinematic architecture and antique gold light—with a bridal edit coming soon.",
  href: "/shop/occasion/wedding",
  image: campaignImages.bridal,
};

export const brandStory = {
  heading: "THE LEGACY OF ACHRAA",
  subheading: "Craftsmanship passed through generations",
  paragraphs: [
    "ACHRAA was imagined as a royal Indian fashion house—where India's handloom traditions are presented with the reverence of international couture. We begin with Bengal: the airy motifs of Jamdani and the crisp borders of Begumpuri.",
    "Banarasi brocade, Kanjivaram temple borders and other regional weaves will follow. Every piece is chosen for the quiet authority of craft, and presented the way a palace archives heirlooms: with light, space and storytelling.",
    "Whether you seek a Jamdani for a celebration or a Begumpuri for everyday elegance, ACHRAA is where heritage becomes modern luxury.",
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
    text: "Bengal handloom leads the house today; Banarasi, Kanjivaram, Chanderi and other regional weaves are coming soon, each presented as a distinct cultural dialect.",
    image: editorialImages.craftRegions,
  },
];

export const heritageCollections = [
  {
    name: "Bengal Handloom",
    tagline: "Ivory ceremony and crimson poetry",
    href: "/collections/bengal-handloom",
    image: campaignImages.heritageBengal,
  },
  {
    name: "Jamdani Stories",
    tagline: "Airy motifs, whispered detail",
    href: "/collections/jamdani",
    image: campaignImages.heritageJamdani,
  },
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

/**
 * EDITABLE PLACEHOLDER CONTENT — these are sample website copy for the Bengal
 * handloom launch, not verified customer reviews. Replace each entry with real,
 * consented customer feedback and set `verified: true`. While any entry is
 * unverified, the homepage shows a "sample" note beneath the cards.
 */
export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Ananya Mehra",
    location: "Mumbai",
    quote:
      "The Jamdani saree was even more beautiful in person. The delicate motifs, soft cotton texture and intricate craftsmanship made it feel truly special.",
    rating: 5,
    verified: false,
  },
  {
    id: "2",
    name: "Ritika Banerjee",
    location: "Kolkata",
    quote:
      "I loved the understated elegance of Bengal handloom. The detailing, beautiful drape and thoughtful presentation made the entire experience memorable.",
    rating: 5,
    verified: false,
  },
  {
    id: "3",
    name: "Meera Kapoor",
    location: "Bengaluru",
    quote:
      "The Tant saree felt so graceful and comfortable. It carries the beauty of traditional Bengali craftsmanship while feeling timeless and effortless.",
    rating: 5,
    verified: false,
  },
];

export const brandHighlights = [
  {
    title: "Artisan Weaves",
    text: "Handpicked Bengal handloom sarees, including Jamdani, from heritage weaving traditions.",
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
      "ACHRAA's Banarasi collection is coming soon. Today the house offers Bengal handloom—Jamdani and Begumpuri sarees—with Banarasi silk, Kanjivaram and other regional weaves to follow.",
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
