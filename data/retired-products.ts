import type { Product } from "@/types";

/**
 * Retired catalogue products (ach-001–ach-016).
 * Removed from the active customer-facing catalogue on 2026-12-17.
 * Kept for reversible restore and historical reference.
 * Order snapshots already store line-item names/prices independently.
 * NOT exported into search, shop, or sitemap.
 */
export const retiredProducts: Product[] = [
  {
    id: "ach-001",
    slug: "varanasi-midnight-banarasi-silk",
    name: "Varanasi Midnight Banarasi Silk",
    shortDescription:
      "Deep plum Banarasi silk with antique gold floral butis—crafted for weddings and festive nights.",
    description:
      "The Varanasi Midnight Banarasi Silk saree is woven in lustrous mulberry silk with antique gold floral butis and a richly patterned border. Ideal for Indian weddings, receptions and Diwali evenings, it pairs beautifully with traditional gold jewellery.",
    craftsmanship:
      "Handwoven Banarasi brocade technique with zari-worked butis and a continuous border motif inspired by Mughal floral gardens.",
    fabric: "Banarasi Silk",
    occasion: ["Wedding", "Festive", "Special Occasion"],
    collection: "banarasi-heritage",
    price: 28990,
    originalPrice: 34990,
    colors: [
      { name: "Midnight Plum", hex: "#4A1F3D" },
      { name: "Wine", hex: "#641E2B" },
    ],
    images: ["/images/_retired-product-backup/studio-plum.jpg", "/images/_retired-product-backup/hero-night.jpg", "/images/_retired-product-backup/bridal-red.jpg"],
    length: "5.5 metres with 0.8 metre blouse fabric",
    blouse: "Unstitched contrast blouse fabric included",
    care: "Dry clean only. Store folded in muslin away from direct sunlight.",
    isNew: true,
    isTrending: true,
    isFeatured: true,
    popularity: 98,
    createdAt: "2026-11-20",
    tags: ["Banarasi", "wedding saree", "gold zari"],
  },
  {
    id: "ach-002",
    slug: "kanchipuram-marigold-temple-border",
    name: "Kanchipuram Marigold Temple Border",
    shortDescription:
      "Radiant yellow Kanjivaram silk with fuchsia contrast border and temple motifs.",
    description:
      "A classic South Indian wedding silk in marigold yellow with a bold fuchsia and gold temple border. The dense mulberry silk body and ornate blouse detailing make this a statement festive and bridal-guest saree.",
    craftsmanship:
      "Pure Kanjivaram weaving with contrast korvai border and traditional temple-inspired zari geometry.",
    fabric: "Kanjivaram Silk",
    occasion: ["Wedding", "Festive", "Bridal"],
    collection: "royal-kanjivaram",
    price: 32990,
    originalPrice: 38990,
    colors: [
      { name: "Marigold", hex: "#E6B422" },
      { name: "Fuchsia", hex: "#C2185B" },
    ],
    images: ["/images/_retired-product-backup/kanjivaram-yellow.jpg", "/images/_retired-product-backup/silk-pink.jpg", "/images/_retired-product-backup/silk-teal.jpg"],
    length: "5.5 metres with blouse fabric",
    blouse: "Embellished contrast blouse fabric included",
    care: "Dry clean only. Avoid perfume directly on zari.",
    isNew: true,
    isTrending: true,
    isFeatured: true,
    popularity: 95,
    createdAt: "2026-11-18",
    tags: ["Kanjivaram", "temple border", "wedding"],
  },
  {
    id: "ach-003",
    slug: "rose-quartz-tissue-silk-saree",
    name: "Rose Quartz Tissue Silk Saree",
    shortDescription:
      "Soft pink tissue silk with rose-gold zari stripes for contemporary evenings.",
    description:
      "An ethereal rose quartz tissue silk saree with rose-gold zari striping and floral pallu detailing. Designed for cocktail evenings, engagements and modern festive gatherings.",
    craftsmanship:
      "Lightweight tissue silk with metallic weft accents and machine-assisted zari finishing for precise linear motifs.",
    fabric: "Tissue Silk",
    occasion: ["Party Wear", "Festive", "Special Occasion"],
    collection: "contemporary-elegance",
    price: 18990,
    originalPrice: 21990,
    colors: [
      { name: "Rose Quartz", hex: "#E8B4B8" },
      { name: "Champagne", hex: "#D4C4A8" },
    ],
    images: ["/images/_retired-product-backup/silk-pink.jpg", "/images/_retired-product-backup/hero-blush.jpg", "/images/_retired-product-backup/silk-lavender.jpg"],
    length: "5.5 metres",
    blouse: "Golden textured blouse fabric included",
    care: "Dry clean recommended. Steam lightly on reverse.",
    isNew: true,
    isFeatured: true,
    popularity: 88,
    createdAt: "2026-11-22",
    tags: ["tissue silk", "party wear", "pastel"],
  },
  {
    id: "ach-004",
    slug: "lavender-silver-banarasi-sheen",
    name: "Lavender Silver Banarasi Sheen",
    shortDescription:
      "Lilac silk with silver zari paisleys—quiet luxury for festive and office evenings.",
    description:
      "A refined lavender Banarasi-inspired silk with silver zari paisleys and a luminous border. Equally suited to festive dinners and elevated evening occasions.",
    craftsmanship:
      "Silk weave with silver metallic motifs and a wide ornamental border finished for soft drape.",
    fabric: "Banarasi Silk",
    occasion: ["Festive", "Party Wear", "Office Wear"],
    collection: "contemporary-elegance",
    price: 21490,
    colors: [
      { name: "Lavender", hex: "#C5B4D4" },
      { name: "Silver Mist", hex: "#C0C0C0" },
    ],
    images: ["/images/_retired-product-backup/silk-lavender.jpg", "/images/_retired-product-backup/silk-teal.jpg", "/images/_retired-product-backup/silk-pink.jpg"],
    length: "5.5 metres with blouse fabric",
    blouse: "Soft grey unstitched blouse fabric",
    care: "Dry clean only.",
    isTrending: true,
    popularity: 86,
    createdAt: "2026-11-10",
    tags: ["lavender saree", "silver zari", "festive"],
  },
  {
    id: "ach-005",
    slug: "seafoam-meenakari-silk",
    name: "Seafoam Meenakari Silk",
    shortDescription:
      "Turquoise silk with maroon butis and silver border—festive colour at its brightest.",
    description:
      "A vivid seafoam silk saree featuring maroon meenakari-inspired butis and a sculptural silver border. Perfect for festive celebrations and destination wedding events.",
    craftsmanship:
      "Multi-tone meenakari-style motifs woven into silk with high-shine silver zari border work.",
    fabric: "Raw Silk",
    occasion: ["Festive", "Wedding", "Party Wear"],
    collection: "festive-collection",
    price: 24990,
    originalPrice: 27990,
    colors: [
      { name: "Seafoam", hex: "#7FCFC5" },
      { name: "Maroon", hex: "#641E2B" },
    ],
    images: ["/images/_retired-product-backup/silk-teal.jpg", "/images/_retired-product-backup/kanjivaram-yellow.jpg", "/images/_retired-product-backup/everyday-coral.jpg"],
    length: "5.5 metres",
    blouse: "Lime textured blouse fabric included",
    care: "Dry clean only.",
    isNew: true,
    isTrending: true,
    popularity: 91,
    createdAt: "2026-11-25",
    tags: ["festive saree", "meenakari", "turquoise"],
  },
  {
    id: "ach-006",
    slug: "coral-lakeside-linen-silk",
    name: "Coral Lakeside Linen Silk",
    shortDescription:
      "Lightweight coral linen-silk for everyday elegance and soft festive styling.",
    description:
      "An airy coral linen-silk saree designed for modern everyday elegance. Soft drape, breathable handfeel and understated jewellery pairing make it a wardrobe essential.",
    craftsmanship:
      "Handloom linen-silk blend with delicate selvedge detailing and minimal border language.",
    fabric: "Linen",
    occasion: ["Everyday Elegance", "Office Wear", "Festive"],
    collection: "contemporary-elegance",
    price: 9990,
    originalPrice: 12990,
    colors: [
      { name: "Coral", hex: "#E08A7A" },
      { name: "Sand", hex: "#EAE1D5" },
    ],
    images: ["/images/_retired-product-backup/everyday-coral.jpg", "/images/_retired-product-backup/hero-blush.jpg", "/images/_retired-product-backup/silk-lavender.jpg"],
    length: "5.5 metres",
    blouse: "Rust embroidered blouse fabric included",
    care: "Gentle dry clean or delicate cold wash as preferred.",
    isFeatured: true,
    popularity: 84,
    createdAt: "2026-10-28",
    tags: ["linen saree", "everyday", "lightweight"],
  },
  {
    id: "ach-007",
    slug: "emerald-peacock-bridal-silk",
    name: "Emerald Peacock Bridal Silk",
    shortDescription:
      "Bridal red and emerald silk with peacock embroidered blouse—ceremony ready.",
    description:
      "A bridal silk ensemble pairing a rich red saree with an emerald peacock-embroidered blouse language. Designed for pheras, receptions and grand Indian wedding rituals.",
    craftsmanship:
      "Heavy silk body with ornamental gold borders and couture-inspired peacock embroidery accents.",
    fabric: "Kanjivaram Silk",
    occasion: ["Bridal", "Wedding", "Special Occasion"],
    collection: "bridal-dreams",
    price: 45990,
    originalPrice: 52990,
    colors: [
      { name: "Bridal Red", hex: "#9B1B30" },
      { name: "Emerald", hex: "#0B5C4B" },
    ],
    images: ["/images/_retired-product-backup/bridal-red.jpg", "/images/_retired-product-backup/hero-night.jpg", "/images/_retired-product-backup/wedding-ivory.jpg"],
    length: "6.3 metres bridal drape length with blouse",
    blouse: "Heavily embellished emerald blouse fabric",
    care: "Professional dry clean only. Store flat with tissue.",
    isTrending: true,
    isFeatured: true,
    popularity: 99,
    createdAt: "2026-11-05",
    tags: ["bridal saree", "peacock", "wedding"],
  },
  {
    id: "ach-008",
    slug: "ivory-garad-bengali-wedding",
    name: "Ivory Garad Bengali Wedding Silk",
    shortDescription:
      "Ivory and crimson wedding silk with gold zari—classic Bengali bridal romance.",
    description:
      "An ivory wedding silk with crimson borders and gold zari inspired by Bengali garad aesthetics. A luminous choice for daytime ceremonies and cultural wedding rituals.",
    craftsmanship:
      "Silk weave with contrast crimson borders, gold motifs and ceremonial finishing.",
    fabric: "Banarasi Silk",
    occasion: ["Bridal", "Wedding", "Special Occasion"],
    collection: "bridal-dreams",
    price: 39990,
    colors: [
      { name: "Ivory", hex: "#F8F5EF" },
      { name: "Crimson", hex: "#B01030" },
    ],
    images: ["/images/_retired-product-backup/wedding-ivory.jpg", "/images/_retired-product-backup/bridal-red.jpg", "/images/_retired-product-backup/hero-red-gold.jpg"],
    length: "5.5 metres with blouse fabric",
    blouse: "Crimson blouse fabric with gold detailing",
    care: "Dry clean only.",
    isNew: true,
    popularity: 93,
    createdAt: "2026-11-28",
    tags: ["Bengali wedding", "ivory saree", "bridal"],
  },
  {
    id: "ach-009",
    slug: "noir-gold-heritage-drape",
    name: "Noir Gold Heritage Drape",
    shortDescription:
      "Dramatic red-gold heritage silk for receptions and night ceremonies.",
    description:
      "A cinematic heritage silk in deep red with cascading gold motifs—created for evening receptions, sangeet nights and statement festive wear.",
    craftsmanship:
      "Dense zari patterning across the body with high-contrast gold work designed for evening light.",
    fabric: "Banarasi Silk",
    occasion: ["Wedding", "Party Wear", "Special Occasion"],
    collection: "signature",
    price: 34990,
    originalPrice: 39990,
    colors: [
      { name: "Heritage Red", hex: "#8B1E2D" },
      { name: "Antique Gold", hex: "#C5A46D" },
    ],
    images: ["/images/_retired-product-backup/hero-red-gold.jpg", "/images/_retired-product-backup/studio-plum.jpg", "/images/_retired-product-backup/hero-night.jpg"],
    length: "5.5 metres",
    blouse: "Matching unstitched blouse fabric",
    care: "Dry clean only.",
    isFeatured: true,
    isTrending: true,
    popularity: 97,
    createdAt: "2026-11-12",
    tags: ["heritage", "reception", "gold zari"],
  },
  {
    id: "ach-010",
    slug: "blush-organza-garden-saree",
    name: "Blush Organza Garden Saree",
    shortDescription:
      "Featherlight blush organza with soft floral drama for modern celebrations.",
    description:
      "A blush organza saree with romantic floral storytelling and airy movement. Designed for cocktail parties, mehendi brunches and contemporary festive looks.",
    craftsmanship:
      "Sheer organza base with printed and woven floral accents for a modern couture drape.",
    fabric: "Organza",
    occasion: ["Party Wear", "Festive", "Everyday Elegance"],
    collection: "designer-sarees",
    price: 15990,
    colors: [
      { name: "Blush", hex: "#E8C4C4" },
      { name: "Ivory", hex: "#F8F5EF" },
    ],
    images: ["/images/_retired-product-backup/hero-blush.jpg", "/images/_retired-product-backup/silk-pink.jpg", "/images/_retired-product-backup/everyday-coral.jpg"],
    length: "5.5 metres",
    blouse: "Soft ivory blouse fabric included",
    care: "Dry clean. Handle with care due to sheer fabric.",
    isNew: true,
    popularity: 82,
    createdAt: "2026-11-30",
    tags: ["organza", "party wear", "blush"],
  },
  {
    id: "ach-011",
    slug: "moonlit-plum-reception-silk",
    name: "Moonlit Plum Reception Silk",
    shortDescription:
      "Moody plum silk for reception portraits and evening wedding events.",
    description:
      "A moody plum reception silk with soft sheen and jewellery-forward styling. Perfect for night portraits and intimate wedding celebrations.",
    craftsmanship:
      "Fine silk with understated zari accents designed to catch low evening light.",
    fabric: "Raw Silk",
    occasion: ["Wedding", "Party Wear", "Bridal"],
    collection: "designer-sarees",
    price: 27490,
    colors: [
      { name: "Moonlit Plum", hex: "#5B2C46" },
      { name: "Black Cherry", hex: "#3A1828" },
    ],
    images: ["/images/_retired-product-backup/hero-night.jpg", "/images/_retired-product-backup/studio-plum.jpg", "/images/_retired-product-backup/bridal-red.jpg"],
    length: "5.5 metres",
    blouse: "Deep contrast blouse fabric",
    care: "Dry clean only.",
    isTrending: true,
    popularity: 89,
    createdAt: "2026-11-08",
    tags: ["reception saree", "plum", "evening"],
  },
  {
    id: "ach-012",
    slug: "ivory-chanderi-office-silk",
    name: "Ivory Chanderi Office Silk",
    shortDescription:
      "Breathable ivory Chanderi for polished office wear and daytime gatherings.",
    description:
      "An ivory Chanderi silk with subtle gold accents—lightweight enough for long office days, refined enough for daytime gatherings and informal celebrations.",
    craftsmanship:
      "Traditional Chanderi weave with translucent body and delicate zari highlights.",
    fabric: "Chanderi",
    occasion: ["Office Wear", "Everyday Elegance", "Festive"],
    collection: "contemporary-elegance",
    price: 11990,
    originalPrice: 14990,
    colors: [
      { name: "Ivory", hex: "#F8F5EF" },
      { name: "Soft Gold", hex: "#C5A46D" },
    ],
    images: ["/images/_retired-product-backup/silk-lavender.jpg", "/images/_retired-product-backup/everyday-coral.jpg", "/images/_retired-product-backup/hero-blush.jpg"],
    length: "5.5 metres",
    blouse: "Matching ivory blouse fabric",
    care: "Dry clean preferred.",
    popularity: 78,
    createdAt: "2026-10-15",
    tags: ["Chanderi", "office wear", "lightweight"],
  },
  {
    id: "ach-013",
    slug: "festive-teal-zari-georgette",
    name: "Festive Teal Zari Georgette",
    shortDescription:
      "Fluid teal georgette with zari border for dancing festive nights.",
    description:
      "A fluid teal georgette saree with shimmering zari border—easy to drape, comfortable for celebrations and ideal for festive photography.",
    craftsmanship:
      "Georgette body with applied zari border and soft fall engineered for movement.",
    fabric: "Georgette",
    occasion: ["Festive", "Party Wear", "Everyday Elegance"],
    collection: "festive-collection",
    price: 8990,
    originalPrice: 10990,
    colors: [
      { name: "Teal", hex: "#2A8F8A" },
      { name: "Gold", hex: "#C5A46D" },
    ],
    images: ["/images/_retired-product-backup/silk-teal.jpg", "/images/_retired-product-backup/everyday-coral.jpg", "/images/_retired-product-backup/silk-pink.jpg"],
    length: "5.5 metres",
    blouse: "Contrast blouse fabric included",
    care: "Gentle dry clean.",
    isNew: true,
    popularity: 80,
    createdAt: "2026-12-01",
    tags: ["georgette", "festive", "teal"],
  },
  {
    id: "ach-014",
    slug: "tussar-sand-handloom-saree",
    name: "Tussar Sand Handloom Saree",
    shortDescription:
      "Earthy tussar handloom with natural texture for understated luxury.",
    description:
      "A sand-toned tussar handloom saree celebrating natural texture and quiet luxury. Perfect for daytime rituals, intimate gatherings and heritage-inspired everyday wear.",
    craftsmanship:
      "Handloom tussar with irregular natural slub and minimal woven border.",
    fabric: "Tussar Silk",
    occasion: ["Everyday Elegance", "Office Wear", "Special Occasion"],
    collection: "new-arrivals",
    price: 13990,
    colors: [
      { name: "Sand", hex: "#D8C3A5" },
      { name: "Clay", hex: "#B08968" },
    ],
    images: ["/images/_retired-product-backup/loom.jpg", "/images/_retired-product-backup/everyday-coral.jpg", "/images/_retired-product-backup/silk-lavender.jpg"],
    length: "5.5 metres",
    blouse: "Matching tussar blouse fabric",
    care: "Dry clean. Embrace natural texture variations.",
    isNew: true,
    popularity: 75,
    createdAt: "2026-12-02",
    tags: ["tussar", "handloom", "natural"],
  },
  {
    id: "ach-015",
    slug: "designer-wine-couture-border",
    name: "Designer Wine Couture Border",
    shortDescription:
      "Wine designer saree with couture border language for modern celebrations.",
    description:
      "A designer wine saree featuring couture border architecture and contemporary drape. Made for fashion-forward festive evenings and destination events.",
    craftsmanship:
      "Designer construction combining silk body with couture-inspired border embellishment.",
    fabric: "Cotton Silk",
    occasion: ["Party Wear", "Festive", "Special Occasion"],
    collection: "designer-sarees",
    price: 22990,
    originalPrice: 25990,
    colors: [
      { name: "Wine", hex: "#641E2B" },
      { name: "Antique Gold", hex: "#C5A46D" },
    ],
    images: ["/images/_retired-product-backup/studio-plum.jpg", "/images/_retired-product-backup/hero-red-gold.jpg", "/images/_retired-product-backup/silk-pink.jpg"],
    length: "5.5 metres",
    blouse: "Designer blouse fabric included",
    care: "Dry clean only.",
    isFeatured: true,
    popularity: 87,
    createdAt: "2026-11-15",
    tags: ["designer saree", "wine", "couture"],
  },
  {
    id: "ach-016",
    slug: "golden-hour-kanjivaram-classic",
    name: "Golden Hour Kanjivaram Classic",
    shortDescription:
      "Classic Kanjivaram in warm gold-lit tones for wedding guest elegance.",
    description:
      "A classic Kanjivaram silhouette tuned for golden-hour ceremonies—warm silk depth, structured border and enduring South Indian craftsmanship.",
    craftsmanship:
      "Traditional Kanjivaram techniques with pure silk warp and rich zari weft borders.",
    fabric: "Kanjivaram Silk",
    occasion: ["Wedding", "Festive", "Special Occasion"],
    collection: "royal-kanjivaram",
    price: 30990,
    colors: [
      { name: "Golden Hour", hex: "#C5A46D" },
      { name: "Deep Ruby", hex: "#7A1F2B" },
    ],
    images: ["/images/_retired-product-backup/kanjivaram-yellow.jpg", "/images/_retired-product-backup/hero-red-gold.jpg", "/images/_retired-product-backup/wedding-ivory.jpg"],
    length: "5.5 metres",
    blouse: "Contrast blouse fabric included",
    care: "Dry clean only.",
    popularity: 90,
    createdAt: "2026-10-30",
    tags: ["Kanjivaram", "wedding guest", "classic"],
  }
];
