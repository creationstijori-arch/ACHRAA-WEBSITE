import type { Collection } from "@/types";
import { campaignImages } from "@/data/image-assets";

export const collections: Collection[] = [
  {
    slug: "banarasi-heritage",
    name: "Banarasi Heritage",
    tagline: "Gold-threaded legends from Varanasi",
    description:
      "Coming soon to ACHRAA—Banarasi silk sarees woven with antique zari, floral butis and timeless brocade motifs for weddings and festive celebrations.",
    image: campaignImages.collectionBanarasi,
    featured: true,
    fabrics: ["Banarasi Silk"],
  },
  {
    slug: "bridal-dreams",
    name: "Bridal Dreams",
    tagline: "Ceremony-ready drapes of devotion",
    description:
      "Coming soon to ACHRAA—bridal sarees for Indian weddings, with rich silks, ornate borders and heirloom jewellery-ready styling for the modern bride.",
    image: campaignImages.collectionBridal,
    featured: true,
  },
  {
    slug: "royal-kanjivaram",
    name: "Royal Kanjivaram",
    tagline: "Temple borders. Pure South silk.",
    description:
      "Coming soon to ACHRAA—Kanjivaram silk sarees with temple borders, contrast pallus and luminous mulberry silk for wedding rituals and grand festive evenings.",
    image: campaignImages.collectionKanjivaram,
    featured: true,
    fabrics: ["Kanjivaram Silk"],
  },
  {
    slug: "signature-silks",
    name: "Signature Silks",
    tagline: "Lustre, zari and the quiet authority of silk",
    description:
      "Coming soon to ACHRAA—an edit of silk sarees in Banarasi brocade, Kanjivaram temple borders, Tussar, tissue and raw silk for weddings, ceremonies and festive evenings.",
    image: campaignImages.navSignature,
    imagePosition: "center 18%",
    fabrics: ["Banarasi Silk", "Kanjivaram Silk", "Tussar Silk", "Tissue Silk", "Raw Silk"],
  },
  {
    slug: "contemporary-elegance",
    name: "Contemporary Heirlooms",
    tagline: "Modern courts. Enduring craft.",
    description:
      "Coming soon to ACHRAA—contemporary luxury sarees in pastel silks, soft organza and refined drapes for cocktail evenings and elevated everyday wear.",
    image: campaignImages.collectionContemporary,
    featured: true,
  },
  {
    slug: "festive-collection",
    name: "Festive Collection",
    tagline: "Celebrate in colour and craft",
    description:
      "Festive sarees designed for Diwali, Navratri, Eid and family gatherings—lightweight sheen, vivid hues and occasion-ready detailing.",
    image: campaignImages.collectionFestive,
    featured: true,
  },
  {
    slug: "designer-sarees",
    name: "Designer Sarees",
    tagline: "Artisan couture for the modern woman",
    description:
      "Coming soon to ACHRAA—designer sarees that blend Indian craftsmanship with editorial fashion: statement pallus, couture embellishment and runway-inspired drapes.",
    image: campaignImages.collectionDesigner,
    featured: true,
  },
  {
    slug: "bengal-handloom",
    name: "Bengal Handloom",
    tagline: "Woven poetry from the looms of Bengal",
    description:
      "Bengal's handloom tradition, gathered in one edit—the airy, hand-woven motifs of Jamdani and the crisp checks and geometric borders of Begumpuri. Sarees with a soft, breathable drape, made for refined everyday elegance and festive celebration.",
    image: campaignImages.heritageBengal,
    imagePosition: "center 12%",
    featured: true,
    fabrics: ["Begumpuri", "Jamdani"],
  },
  {
    slug: "begumpuri-sarees",
    name: "Begumpuri Sarees",
    tagline: "Checked handloom poetry from Bengal",
    description:
      "Discover Begumpuri sarees at ACHRAA—refined check patterns, geometric borders and traditional tassel finishing presented as distinct colourways for everyday elegance and festive gatherings.",
    image: "/images/products/begumpuri/noir-ruby-01.jpg",
    featured: true,
    fabrics: ["Begumpuri"],
  },
  {
    slug: "jamdani",
    name: "Jamdani Sarees",
    tagline: "The Art of Bengal's Timeless Handloom Poetry",
    description:
      "Discover Jamdani sarees at ACHRAA—delicate motifs, botanical pallus and soft colour stories presented for intimate celebrations and refined everyday elegance.",
    image: campaignImages.heritageJamdani,
    featured: true,
    fabrics: ["Jamdani"],
  },
  {
    slug: "new-arrivals",
    name: "New Arrivals",
    tagline: "Fresh weaves for the season",
    description:
      "Browse the latest sarees at ACHRAA—newly arrived Jamdani and Begumpuri handloom pieces in pure cotton, curated for festive gatherings and refined everyday elegance.",
    image: campaignImages.collectionNew,
  },
  {
    slug: "signature",
    name: "The Royal Collection",
    tagline: "House codes of ACHRAA",
    description:
      "Our signature saree collection captures the ACHRAA aesthetic—heritage weaves, cinematic photography and enduring Indian elegance.",
    image: campaignImages.collectionSignature,
  },
];

export function getCollection(slug: string) {
  return collections.find((collection) => collection.slug === slug);
}
