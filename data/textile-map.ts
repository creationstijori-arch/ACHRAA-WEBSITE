/**
 * The Textile Map of India — regions where well-documented weaving traditions are
 * historically associated. Locations describe the traditions, never ACHRAA's sourcing.
 */
import { campaignImages } from "@/data/image-assets";
import { bengalHeritageImages } from "@/data/heritage";

export type TextileRegion = {
  id: string;
  name: string;
  place: string;
  /** Approximate geographic centre, in decimal degrees. */
  lat: number;
  lng: number;
  traditions: string[];
  description: string;
  note?: string;
  image: string;
  imageAlt: string;
  links: { label: string; href: string }[];
};

export const textileMapNote =
  "Locations mark where each tradition is historically associated. They do not indicate where any ACHRAA saree was made or sourced.";

export const textileRegions: TextileRegion[] = [
  {
    id: "bengal",
    name: "Bengal",
    place: "West Bengal, India · and Bangladesh",
    lat: 23.1,
    lng: 88.4,
    traditions: ["Jamdani", "Tant", "Baluchari", "Begumpuri"],
    description:
      "Historical Bengal—today West Bengal and Bangladesh—holds some of the subcontinent's most admired handloom traditions: Jamdani's hand-inserted supplementary-weft motifs, light cotton Tant from Nadia's weaving towns, Baluchari's narrative silk pallus associated with Bishnupur, and Begumpuri cotton handloom associated with Begampur in Hooghly district.",
    note: "The traditional art of Jamdani weaving is inscribed by UNESCO as Intangible Cultural Heritage.",
    image: bengalHeritageImages.hero,
    imageAlt: "Weaver working at a traditional handloom in soft morning light",
    links: [
      { label: "Explore the Bengal Heritage Archive", href: "/heritage" },
      { label: "Shop Bengal Handloom", href: "/collections/bengal-handloom" },
    ],
  },
  {
    id: "varanasi",
    name: "Varanasi",
    place: "Uttar Pradesh",
    lat: 25.32,
    lng: 82.97,
    traditions: ["Banarasi brocade"],
    description:
      "Varanasi is renowned for Banarasi brocade—silk sarees in which zari and coloured silk are woven into dense floral, foliate and paisley ornament, often with richly worked borders and pallus.",
    note: "Banaras brocades and sarees are protected by a Geographical Indication.",
    image: campaignImages.heritageBanarasi,
    imageAlt: "Model in a Banarasi-style silk saree with gold brocade",
    links: [
      { label: "Discover Banarasi craftsmanship", href: "/about/craftsmanship#banarasi" },
      { label: "View the Banarasi Heritage edit", href: "/collections/banarasi-heritage" },
    ],
  },
  {
    id: "chanderi",
    name: "Chanderi",
    place: "Madhya Pradesh",
    lat: 24.72,
    lng: 78.13,
    traditions: ["Chanderi"],
    description:
      "Chanderi is known for sheer, lightweight cloth woven in silk, cotton or silk–cotton blends, often finished with fine zari borders and small scattered motifs called butis.",
    note: "Chanderi fabric is protected by a Geographical Indication.",
    image: campaignImages.heritageChanderi,
    imageAlt: "Model in a light, sheer Chanderi-style saree",
    links: [{ label: "View Chanderi sarees", href: "/shop/fabric/chanderi" }],
  },
  {
    id: "kanchipuram",
    name: "Kanchipuram",
    place: "Tamil Nadu",
    lat: 12.83,
    lng: 79.7,
    traditions: ["Kanjivaram silk"],
    description:
      "Kanchipuram silk sarees are woven from mulberry silk and celebrated for their lustre, weight and contrasting borders and pallus. In the korvai technique, a border of a different colour is interlocked with the body during weaving.",
    note: "Kanchipuram silk sarees are protected by a Geographical Indication.",
    image: campaignImages.heritageKanjivaram,
    imageAlt: "Model in a Kanjivaram-style silk saree with a contrasting temple border",
    links: [
      { label: "Discover Kanjivaram craftsmanship", href: "/about/craftsmanship#kanjivaram" },
      { label: "View the Royal Kanjivaram edit", href: "/collections/royal-kanjivaram" },
    ],
  },
];

/** Bounds of the cartographic plate (equirectangular, degrees). */
export const textileMapBounds = { north: 37, south: 6, west: 67, east: 98 } as const;
