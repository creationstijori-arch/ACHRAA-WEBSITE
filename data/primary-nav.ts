import { campaignImages, editorialImages } from "@/data/image-assets";
import { collections } from "@/data/collections";
import { privilegeFooterLinks } from "@/data/membership";

export type EditorialNavLink = {
  label: string;
  href: string;
};

export type EditorialNavItem = {
  id: string;
  number: string;
  label: string;
  href: string;
  description: string;
  image: string;
  imageAlt: string;
  caption: string;
  links: EditorialNavLink[];
};

/** Visible desktop top-bar destinations (Bulk Order lives only in the hamburger). */
export const primaryNav = [
  { label: "New Arrivals", href: "/collections/new-arrivals" },
  { label: "Sarees", href: "/sarees" },
  { label: "Collections", href: "/collections" },
  { label: "Bridal", href: "/collections/bridal-dreams" },
  { label: "Heritage", href: "/heritage" },
  { label: "Privilege", href: "/privilege" },
  { label: "About ACHRAA", href: "/about" },
] as const;

export const primaryNavLeft = primaryNav.slice(0, 4);
export const primaryNavRight = primaryNav.slice(4);

/** @deprecated Prefer primaryNav — kept for residual imports. */
export const primaryNavVisible = primaryNavLeft;
/** @deprecated Prefer editorialNav — kept for residual imports. */
export const atelierNav = primaryNavRight.map((item, index) => ({
  number: String(index + 5).padStart(2, "0"),
  label: item.label,
  href: item.href,
}));

const collectionLinks: EditorialNavLink[] = collections.map((collection) => ({
  label: collection.name,
  href: `/collections/${collection.slug}`,
}));

/**
 * Editorial mega-menu content for the luxury hamburger drawer.
 * Routes point to existing pages and section anchors.
 */
export const editorialNav: EditorialNavItem[] = [
  {
    id: "new-arrivals",
    number: "01",
    label: "New Arrivals",
    href: "/collections/new-arrivals",
    description:
      "Fresh weaves for the season—newly curated Jamdani and Begumpuri handloom sarees in pure cotton.",
    image: campaignImages.collectionNew,
    imageAlt: "New season ACHRAA saree campaign",
    caption: "Season Edit",
    links: [
      { label: "Latest Arrivals", href: "/collections/new-arrivals" },
      { label: "Signature Silks", href: "/collections/signature-silks" },
      { label: "Festive Collection", href: "/collections/festive-collection" },
      { label: "Contemporary Heirlooms", href: "/collections/contemporary-elegance" },
    ],
  },
  {
    id: "sarees",
    number: "02",
    label: "Sarees",
    href: "/sarees",
    description:
      "Bengal handloom first—Jamdani and Begumpuri today, with Banarasi, Kanjivaram and more regional weaves coming soon.",
    image: campaignImages.heritageBanarasi,
    imageAlt: "Model wearing an exquisite handloom Banarasi saree",
    caption: "Handloom Atelier",
    links: [
      { label: "Banarasi Sarees", href: "/collections/banarasi-heritage" },
      { label: "Kanjivaram Sarees", href: "/collections/royal-kanjivaram" },
      { label: "Bengal Handloom", href: "/collections/bengal-handloom" },
      { label: "Jamdani Sarees", href: "/collections/jamdani" },
      { label: "All Sarees", href: "/sarees" },
    ],
  },
  {
    id: "collections",
    number: "03",
    label: "Collections",
    href: "/collections",
    description:
      "Curated worlds of Indian textiles—handloom, silk, bridal, festive and contemporary house codes.",
    image: campaignImages.collectionSignature,
    imageAlt: "Premium fashion campaign featuring an elegant handloom saree",
    caption: "The Royal Collection",
    links: collectionLinks,
  },
  {
    id: "bridal",
    number: "04",
    label: "Bridal",
    href: "/collections/bridal-dreams",
    description:
      "Ceremony-ready drapes of devotion—a bridal edit of Banarasi and Kanjivaram silks, coming soon.",
    image: campaignImages.bridal,
    imageAlt: "Bridal model in a richly detailed Banarasi saree with traditional jewellery",
    caption: "Bridal Dreams",
    links: [
      { label: "Bridal Dreams", href: "/collections/bridal-dreams" },
      { label: "Wedding Occasions", href: "/shop/occasion/wedding" },
      { label: "Bridal Occasions", href: "/shop/occasion/bridal" },
      { label: "Reception Ready", href: "/shop/occasion/special-occasion" },
      { label: "Royal Kanjivaram", href: "/collections/royal-kanjivaram" },
    ],
  },
  {
    id: "bulk-order",
    number: "05",
    label: "Bulk Order",
    href: "/bulk-order",
    description:
      "Atelier sourcing for curated quantities—personalised quotations and dedicated assistance.",
    image: campaignImages.signature,
    imageAlt: "Organised collection of premium handloom sarees",
    caption: "Atelier Sourcing",
    links: [
      { label: "Bulk Ordering Information", href: "/bulk-order" },
      { label: "Membership Benefits", href: "/privilege#benefits" },
      { label: "Submit Bulk Enquiry", href: "/bulk-order#bulk-enquiry-form" },
    ],
  },
  {
    id: "heritage",
    number: "06",
    label: "Heritage",
    href: "/heritage",
    description:
      "A living archive of Bengal textile craft—embroidery, looms, motifs and regional weaving centres.",
    image: editorialImages.craftLoom,
    imageAlt: "Traditional Indian textile craftsmanship on a handloom",
    caption: "Bengal Textile Archive",
    links: [
      { label: "Traditional Embroidery", href: "/heritage#embellishment" },
      { label: "Jamdani", href: "/heritage#jamdani" },
      { label: "Fabrics & Textures", href: "/heritage#tussar" },
      { label: "Prints & Motifs", href: "/heritage#pattern" },
      { label: "Traditional Borders", href: "/heritage#garad-korial" },
      { label: "History & Origins", href: "/heritage#silk-muslin" },
      { label: "Textile Atlas of Bengal", href: "/about/craftsmanship#textile-map" },
      { label: "The ACHRAA Journal", href: "/journal" },
    ],
  },
  {
    id: "privilege",
    number: "07",
    label: "Privilege",
    href: "/privilege",
    description:
      "An expression of elegance—membership tiers, rewards and thoughtful privileges.",
    image: campaignImages.hero03,
    imageAlt: "Sophisticated luxury lifestyle shopping experience",
    caption: "ACHRAA Privilege",
    links: privilegeFooterLinks.map(({ label, href }) => ({ label, href })),
  },
  {
    id: "about",
    number: "08",
    label: "About ACHRAA",
    href: "/about",
    description:
      "A royal Indian fashion house presenting textile heritage through cinematic storytelling.",
    image: campaignImages.brandSecondary,
    imageAlt: "Artisan weaving traditional Indian textiles",
    caption: "Our House",
    links: [
      { label: "Our Story", href: "/about/story" },
      { label: "Our Craftsmanship", href: "/about/craftsmanship" },
      { label: "Our Artisans", href: "/about/artisans" },
      { label: "Our Philosophy", href: "/about/philosophy" },
    ],
  },
];
