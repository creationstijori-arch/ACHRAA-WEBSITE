import type { Fabric, Product } from "@/types";
import { getCollection } from "@/data/collections";

/**
 * Active customer-facing catalogue.
 * Older saree listings (ach-001–ach-016) were retired to `data/retired-products.ts`.
 */
export const products: Product[] = [
  {
    id: "ach-017",
    slug: "begumpuri-noir-ruby",
    name: "Begumpuri Noir Ruby",
    shortDescription:
      "Deep black Begumpuri saree with ruby-red checks, geometric border and traditional tassel finishing.",
    description:
      "A striking expression of Bengal's handloom heritage. Set against a deep black canvas, ruby-red checks create a distinctive rhythm, complemented by an intricately detailed border and traditional tassel finishing. A statement piece for those who appreciate understated elegance with character.",
    craftsmanship:
      "Begumpuri saree with a fine windowpane check across the body, geometric ruby border detailing, temple-motif pallu bands and knotted tassel finishing.",
    fabric: "Begumpuri",
    material: "100% Pure Cotton",
    occasion: ["Festive", "Everyday Elegance", "Special Occasion"],
    collection: "begumpuri-sarees",
    price: 5100,
    colors: [{ name: "Noir Ruby", hex: "#1A1214" }],
    images: [
      "/images/products/begumpuri/noir-ruby-01.jpg",
      "/images/products/begumpuri/noir-ruby-02.jpg",
      "/images/products/begumpuri/noir-ruby-03.jpg",
      "/images/products/begumpuri/noir-ruby-04.jpg",
    ],
    length: "Standard saree length as supplied",
    blouse: "Blouse shown for styling reference",
    care: "Handle with care. Detailed care guidance will accompany your order.",
    isNew: true,
    isTrending: true,
    isFeatured: true,
    popularity: 86,
    createdAt: "2026-12-17",
    tags: ["Begumpuri", "black saree", "ruby checks", "Begumpuri Sarees"],
  },
  {
    id: "ach-018",
    slug: "begumpuri-olive-aurelia",
    name: "Begumpuri Olive Aurelia",
    shortDescription:
      "Olive Begumpuri saree with golden-yellow checks, geometric border and olive tassel finishing.",
    description:
      "Earthy olive meets luminous gold in a Begumpuri drape of quiet confidence. Fine golden-yellow checks trace a measured grid across the body, framed by a geometric border and finished with traditional tassels. An elevated everyday classic with festive presence.",
    craftsmanship:
      "Begumpuri saree featuring a golden check field, geometric border weave, horizontal pallu bands and knotted olive tassels.",
    fabric: "Begumpuri",
    material: "100% Pure Cotton",
    occasion: ["Festive", "Everyday Elegance", "Special Occasion"],
    collection: "begumpuri-sarees",
    price: 5100,
    colors: [{ name: "Olive Aurelia", hex: "#6B6B3D" }],
    images: [
      "/images/products/begumpuri/olive-aurelia-01.jpg",
      "/images/products/begumpuri/olive-aurelia-02.jpg",
      "/images/products/begumpuri/olive-aurelia-03.jpg",
      "/images/products/begumpuri/olive-aurelia-04.jpg",
    ],
    length: "Standard saree length as supplied",
    blouse: "Blouse shown for styling reference",
    care: "Handle with care. Detailed care guidance will accompany your order.",
    isNew: true,
    isTrending: true,
    isFeatured: true,
    popularity: 85,
    createdAt: "2026-12-17",
    tags: ["Begumpuri", "olive saree", "golden checks", "Begumpuri Sarees"],
  },
  {
    id: "ach-019",
    slug: "begumpuri-ivory-gulabi",
    name: "Begumpuri Ivory Gulabi",
    shortDescription:
      "Ivory Begumpuri saree with rose-pink checks, geometric border and ivory tassel finishing.",
    description:
      "Ivory softened by rose-pink—Begumpuri checks drawn in gulabi lines across a luminous ground. A rose border with geometric weave and temple-motif pallu bands lend quiet ceremony, finished with delicate ivory tassels. Soft, refined and unmistakably romantic.",
    craftsmanship:
      "Begumpuri saree with rose-pink windowpane checks, geometric rose border, temple-motif pallu stripes and knotted ivory tassels.",
    fabric: "Begumpuri",
    material: "100% Pure Cotton",
    occasion: ["Festive", "Everyday Elegance", "Special Occasion"],
    collection: "begumpuri-sarees",
    price: 5100,
    colors: [{ name: "Ivory Gulabi", hex: "#F5F0E8" }],
    images: [
      "/images/products/begumpuri/ivory-gulabi-01.jpg",
      "/images/products/begumpuri/ivory-gulabi-02.jpg",
      "/images/products/begumpuri/ivory-gulabi-03.jpg",
      "/images/products/begumpuri/ivory-gulabi-04.jpg",
    ],
    length: "Standard saree length as supplied",
    blouse: "Blouse shown for styling reference",
    care: "Handle with care. Detailed care guidance will accompany your order.",
    isNew: true,
    isTrending: true,
    isFeatured: true,
    popularity: 87,
    createdAt: "2026-12-17",
    tags: ["Begumpuri", "ivory saree", "rose pink", "Begumpuri Sarees"],
  },
  {
    id: "ach-020",
    slug: "begumpuri-teal-sunehri",
    name: "Begumpuri Teal Sunehri",
    shortDescription:
      "Teal Begumpuri saree with golden-yellow checks, geometric border and teal tassel finishing.",
    description:
      "Muted teal illuminated by sunehri gold. A fine golden grid animates the Begumpuri body, while a yellow geometric border and temple-motif pallu bands catch the light. Finished with teal tassels—fresh, luminous and composed for day-to-evening wear.",
    craftsmanship:
      "Begumpuri saree with golden-yellow checks on a teal ground, geometric border detailing, temple-motif pallu bands and knotted teal tassels.",
    fabric: "Begumpuri",
    material: "100% Pure Cotton",
    occasion: ["Festive", "Everyday Elegance", "Special Occasion"],
    collection: "begumpuri-sarees",
    price: 5100,
    colors: [{ name: "Teal Sunehri", hex: "#3D6B66" }],
    images: [
      "/images/products/begumpuri/teal-sunehri-01.jpg",
      "/images/products/begumpuri/teal-sunehri-02.jpg",
      "/images/products/begumpuri/teal-sunehri-03.jpg",
      "/images/products/begumpuri/teal-sunehri-04.jpg",
    ],
    length: "Standard saree length as supplied",
    blouse: "Blouse shown for styling reference",
    care: "Handle with care. Detailed care guidance will accompany your order.",
    isNew: true,
    isTrending: true,
    isFeatured: true,
    popularity: 84,
    createdAt: "2026-12-17",
    tags: ["Begumpuri", "teal saree", "golden checks", "Begumpuri Sarees"],
  },
  {
    id: "ach-021",
    slug: "begumpuri-gulmohar",
    name: "Begumpuri Gulmohar",
    shortDescription:
      "Sand-beige Begumpuri saree with rich magenta borders, multicolor woven detailing and traditional tassels.",
    description:
      "An elegant expression of Bengal's Begumpuri handloom heritage. Begumpuri Gulmohar features a graceful sand-beige body, beautifully contrasted by rich magenta borders and intricate multicolor woven patterns. Its distinctive pallu and traditional tassel detailing create a timeless statement of understated sophistication.",
    craftsmanship:
      "Begumpuri saree with a sand-beige body, magenta border bands, multicolor woven geometric accents and knotted tassel finishing.",
    fabric: "Begumpuri",
    material: "100% Pure Cotton",
    occasion: ["Festive", "Everyday Elegance", "Special Occasion"],
    collection: "begumpuri-sarees",
    price: 5999,
    colors: [{ name: "Gulmohar", hex: "#C2185B" }],
    images: [
      "/images/products/begumpuri/gulmohar-01.jpg",
      "/images/products/begumpuri/gulmohar-02.jpg",
      "/images/products/begumpuri/gulmohar-03.jpg",
      "/images/products/begumpuri/gulmohar-04.jpg",
    ],
    length: "Standard saree length as supplied",
    blouse: "Blouse shown for styling reference",
    care: "Handle with care. Detailed care guidance will accompany your order.",
    isNew: true,
    isTrending: true,
    isFeatured: true,
    popularity: 88,
    createdAt: "2026-12-17",
    tags: ["Begumpuri", "beige saree", "magenta border", "Gulmohar", "Begumpuri Sarees"],
  },
  {
    id: "ach-022",
    slug: "begumpuri-emerald-aurelia",
    name: "Begumpuri Emerald Aurelia",
    shortDescription:
      "Sea-green Begumpuri saree with olive-gold borders, geometric accents and traditional tassel finishing.",
    description:
      "An elegant celebration of Bengal's Begumpuri handloom aesthetic. Begumpuri Emerald Aurelia features a serene sea-green body, delicate geometric accents and striking olive-gold woven borders. Its beautifully striped pallu and traditional tassel detailing bring together heritage craftsmanship and contemporary elegance.",
    craftsmanship:
      "Begumpuri saree with a sea-green body, sparse geometric accents, olive-gold border bands, striped pallu and knotted tassel finishing.",
    fabric: "Begumpuri",
    material: "100% Pure Cotton",
    occasion: ["Festive", "Everyday Elegance", "Special Occasion"],
    collection: "begumpuri-sarees",
    price: 5999,
    colors: [{ name: "Emerald Aurelia", hex: "#2F6B63" }],
    images: [
      "/images/products/begumpuri/emerald-aurelia-01.jpg",
      "/images/products/begumpuri/emerald-aurelia-02.jpg",
      "/images/products/begumpuri/emerald-aurelia-03.jpg",
      "/images/products/begumpuri/emerald-aurelia-04.jpg",
    ],
    length: "Standard saree length as supplied",
    blouse: "Blouse shown for styling reference",
    care: "Handle with care. Detailed care guidance will accompany your order.",
    isNew: true,
    isTrending: true,
    isFeatured: true,
    popularity: 89,
    createdAt: "2026-12-17",
    tags: ["Begumpuri", "sea green saree", "olive gold border", "Emerald Aurelia", "Begumpuri Sarees"],
  },
  {
    id: "ach-023",
    slug: "jamdani-blush-blossom",
    name: "Jamdani Blush Blossom",
    shortDescription:
      "Blush-pink Jamdani saree with scattered floral motifs and an elegant botanical pallu.",
    description:
      "Graceful and delicate, Jamdani Blush Blossom celebrates the beauty of traditional Jamdani-inspired artistry. Its soft blush-pink palette, scattered floral motifs and elegant botanical pallu create a beautifully feminine look. A timeless choice for intimate celebrations and refined everyday elegance.",
    craftsmanship:
      "Jamdani saree with a soft blush-pink ground, scattered floral motifs, botanical pallu design and subtle border detailing.",
    fabric: "Jamdani",
    material: "100% Pure Cotton",
    occasion: ["Festive", "Everyday Elegance", "Special Occasion"],
    collection: "jamdani",
    price: 2200,
    colors: [{ name: "Blush Pink", hex: "#F4C2C2" }],
    images: [
      "/images/products/jamdani/blush-blossom-01.jpg",
      "/images/products/jamdani/blush-blossom-02.jpg",
      "/images/products/jamdani/blush-blossom-03.jpg",
    ],
    length: "Standard saree length as supplied",
    blouse: "Blouse shown for styling reference",
    care: "Handle with care. Detailed care guidance will accompany your order.",
    isNew: true,
    isTrending: true,
    isFeatured: true,
    popularity: 82,
    createdAt: "2026-12-17",
    tags: ["Jamdani", "blush pink", "floral pallu", "pink saree"],
  },
  {
    id: "ach-024",
    slug: "jamdani-ivory-royale",
    name: "Jamdani Ivory Royale",
    shortDescription:
      "Ivory Jamdani saree with champagne-gold motifs, a broad gold-patterned pallu and delicate border detailing.",
    description:
      "An expression of understated elegance, Jamdani Ivory Royale brings together a luminous ivory palette and delicate champagne-gold detailing. Its subtle woven motifs, beautifully patterned pallu and graceful border create a timeless saree for festive occasions, celebrations and elegant gatherings.",
    craftsmanship:
      "Jamdani saree with an ivory ground, scattered champagne-gold motifs, a broad gold-patterned pallu, delicate gold border and traditional tassel finishing.",
    fabric: "Jamdani",
    material: "100% Pure Cotton",
    occasion: ["Festive", "Everyday Elegance", "Special Occasion"],
    collection: "jamdani",
    price: 3499,
    colors: [{ name: "Ivory White", hex: "#F8F4EC" }],
    images: [
      "/images/products/jamdani/ivory-royale-01.jpg",
      "/images/products/jamdani/ivory-royale-02.jpg",
      "/images/products/jamdani/ivory-royale-03.jpg",
    ],
    length: "Standard saree length as supplied",
    blouse: "Blouse shown for styling reference",
    care: "Handle with care. Detailed care guidance will accompany your order.",
    isNew: true,
    isTrending: true,
    isFeatured: true,
    popularity: 83,
    createdAt: "2026-12-17",
    tags: ["Jamdani", "ivory", "champagne gold", "white saree"],
  },
  {
    id: "ach-025",
    slug: "jamdani-crimson-bloom",
    name: "Jamdani Crimson Bloom",
    shortDescription:
      "Crimson Jamdani saree with scattered motifs, a luminous gold border and a multicolor floral pallu.",
    description:
      "Celebrate timeless artistry with Jamdani Crimson Bloom, a striking crimson saree adorned with delicate scattered motifs, a luminous gold border and a beautifully detailed multicolor floral pallu. Rich in color and graceful in character, it is an elegant choice for festive occasions, celebrations and special gatherings.",
    craftsmanship:
      "Jamdani saree with a crimson ground, scattered traditional motifs, gold-toned border, multicolor floral pallu and traditional tassel finishing.",
    fabric: "Jamdani",
    material: "100% Pure Cotton",
    occasion: ["Festive", "Special Occasion", "Wedding"],
    collection: "jamdani",
    price: 5100,
    colors: [{ name: "Crimson Red", hex: "#B91C1C" }],
    images: [
      "/images/products/jamdani/crimson-bloom-01.jpg",
      "/images/products/jamdani/crimson-bloom-02.jpg",
      "/images/products/jamdani/crimson-bloom-03.jpg",
    ],
    length: "Standard saree length as supplied",
    blouse: "Blouse shown for styling reference",
    care: "Handle with care. Detailed care guidance will accompany your order.",
    isNew: true,
    isTrending: true,
    isFeatured: true,
    popularity: 90,
    createdAt: "2026-12-17",
    tags: ["Jamdani", "crimson", "red saree", "floral pallu", "gold border"],
  },
  {
    id: "ach-026",
    slug: "jamdani-ruby-blossom",
    name: "Jamdani Ruby Blossom",
    shortDescription:
      "Deep ruby-red Jamdani saree with scattered gold motifs, a gold-toned border and an elaborate floral pallu.",
    description:
      "An expression of timeless elegance, Jamdani Ruby Blossom features a rich ruby-red body adorned with delicate scattered motifs, a refined gold-toned border and an elaborate floral pallu. A graceful choice for celebrations, festive occasions and memorable gatherings.",
    craftsmanship:
      "Jamdani saree with a deep ruby-red ground, scattered gold motifs, gold-toned border, gold-and-ivory floral pallu and traditional tassel finishing.",
    fabric: "Jamdani",
    material: "100% Pure Cotton",
    occasion: ["Festive", "Special Occasion", "Wedding"],
    collection: "jamdani",
    price: 3799,
    colors: [{ name: "Ruby Red", hex: "#9B1B2E" }],
    images: [
      "/images/products/jamdani/ruby-blossom-01.jpg",
      "/images/products/jamdani/ruby-blossom-02.jpg",
      "/images/products/jamdani/ruby-blossom-03.jpg",
    ],
    length: "Standard saree length as supplied",
    blouse: "Blouse shown for styling reference",
    care: "Handle with care. Detailed care guidance will accompany your order.",
    isNew: true,
    isTrending: true,
    isFeatured: true,
    popularity: 88,
    createdAt: "2026-12-17",
    tags: ["Jamdani", "ruby red", "red saree", "floral pallu", "gold border"],
  },
  {
    id: "ach-027",
    slug: "jamdani-rose-petal",
    name: "Jamdani Rose Petal",
    shortDescription:
      "Ivory Jamdani saree with delicate scattered motifs and a rose-pink border accented with sage-green detailing.",
    description:
      "Delicate and graceful, Jamdani Rose Petal brings together a soft ivory canvas with subtle scattered motifs and a beautiful rose-pink border accented with sage-green detailing. Its understated elegance makes it a timeless addition to a refined ethnic wardrobe.",
    craftsmanship:
      "Jamdani saree with an ivory ground, delicate scattered motifs, rose-pink border with sage-green accents, patterned pallu and traditional tassel finishing.",
    fabric: "Jamdani",
    material: "100% Pure Cotton",
    occasion: ["Festive", "Everyday Elegance", "Special Occasion"],
    collection: "jamdani",
    price: 3699,
    colors: [{ name: "Ivory", hex: "#F7F1E8" }],
    images: [
      "/images/products/jamdani/rose-petal-01.jpg",
      "/images/products/jamdani/rose-petal-02.jpg",
      "/images/products/jamdani/rose-petal-03.jpg",
      "/images/products/jamdani/rose-petal-04.jpg",
    ],
    length: "Standard saree length as supplied",
    blouse: "Blouse shown for styling reference",
    care: "Handle with care. Detailed care guidance will accompany your order.",
    isNew: true,
    isTrending: true,
    isFeatured: true,
    popularity: 87,
    createdAt: "2026-12-17",
    tags: ["Jamdani", "ivory", "rose pink", "white saree", "sage green"],
  },
  {
    id: "ach-028",
    slug: "jamdani-mocha-heritage",
    name: "Jamdani Mocha Heritage",
    shortDescription:
      "Chocolate-brown Jamdani saree with ivory motifs and an intricately detailed traditional pallu.",
    description:
      "An expression of timeless artistry, Jamdani Mocha Heritage features a rich chocolate-brown canvas adorned with delicate ivory motifs and an intricately detailed traditional pallu. Its elegant geometric borders and refined color palette create a statement of understated luxury.",
    craftsmanship:
      "Jamdani saree with a deep mocha ground, small ivory woven motifs, geometric ivory and gold-toned border detailing, an elaborate patterned pallu and traditional tassel finishing.",
    fabric: "Jamdani",
    material: "100% Pure Cotton",
    occasion: ["Festive", "Special Occasion", "Wedding"],
    collection: "jamdani",
    price: 9299,
    colors: [{ name: "Chocolate Brown", hex: "#4A2C1A" }],
    images: [
      "/images/products/jamdani/mocha-heritage-01.jpg",
      "/images/products/jamdani/mocha-heritage-02.jpg",
      "/images/products/jamdani/mocha-heritage-03.jpg",
    ],
    length: "Standard saree length as supplied",
    blouse: "Blouse shown for styling reference",
    care: "Handle with care. Detailed care guidance will accompany your order.",
    isNew: true,
    isTrending: true,
    isFeatured: true,
    popularity: 91,
    createdAt: "2026-12-17",
    tags: ["Jamdani", "mocha", "brown saree", "ivory motifs", "heritage"],
  },
  {
    id: "ach-029",
    slug: "midnight-heritage-saree",
    name: "Midnight Heritage Saree",
    shortDescription:
      "Deep midnight navy saree with red and gold traditional motifs, fine border detailing and an elaborate pallu.",
    description:
      "An ode to India's rich textile artistry, Midnight Heritage brings together a deep midnight canvas, delicate red and gold motifs, and an intricately detailed pallu. A striking expression of traditional elegance, crafted for moments worth remembering.",
    craftsmanship:
      "Heritage saree with a deep midnight ground, small red and gold traditional motifs, antique-gold and red border detailing, an elaborate decorative pallu and dark tassel finishing.",
    fabric: "Jamdani",
    material: "100% Pure Cotton",
    occasion: ["Festive", "Special Occasion", "Wedding"],
    collection: "festive-collection",
    price: 6999,
    colors: [
      { name: "Midnight Navy", hex: "#0B1220" },
      { name: "Black", hex: "#111111" },
    ],
    images: [
      "/images/products/heritage/midnight-heritage-01.jpg",
      "/images/products/heritage/midnight-heritage-02.jpg",
      "/images/products/heritage/midnight-heritage-03.jpg",
      "/images/products/heritage/midnight-heritage-04.jpg",
    ],
    length: "Standard saree length as supplied",
    blouse: "Blouse shown for styling reference",
    care: "Handle with care. Detailed care guidance will accompany your order.",
    isNew: true,
    isTrending: true,
    isFeatured: true,
    popularity: 92,
    createdAt: "2026-12-17",
    tags: ["heritage", "midnight", "navy", "black saree", "red gold motifs", "Jamdani"],
  },
  {
    id: "ach-030",
    slug: "ivory-noir-jamdani",
    name: "Ivory & Noir Jamdani",
    shortDescription:
      "Ivory Jamdani saree with delicate black floral motifs, a bold black border and a traditionally detailed pallu.",
    description:
      "An elegant expression of Jamdani artistry, Ivory & Noir pairs a soft ivory canvas with delicate black floral motifs and a strikingly detailed pallu. Its timeless monochrome palette brings together traditional craftsmanship and contemporary sophistication.",
    craftsmanship:
      "Jamdani saree with an ivory ground, small black floral motifs, a bold black border with fine parallel lines, traditional geometric and floral pallu detailing and decorative black tassels.",
    fabric: "Jamdani",
    material: "100% Pure Cotton",
    occasion: ["Festive", "Everyday Elegance", "Special Occasion"],
    collection: "jamdani",
    price: 7500,
    colors: [
      { name: "Ivory", hex: "#F5F0E6" },
      { name: "Black", hex: "#111111" },
    ],
    images: [
      "/images/products/jamdani/ivory-noir-01.jpg",
      "/images/products/jamdani/ivory-noir-02.jpg",
      "/images/products/jamdani/ivory-noir-03.jpg",
      "/images/products/jamdani/ivory-noir-04.jpg",
    ],
    length: "Standard saree length as supplied",
    blouse: "Blouse shown for styling reference",
    care: "Handle with care. Detailed care guidance will accompany your order.",
    isNew: true,
    isTrending: true,
    isFeatured: true,
    popularity: 93,
    createdAt: "2026-12-17",
    tags: ["Jamdani", "ivory", "black", "noir", "monochrome", "floral motifs"],
  },
  {
    id: "ach-031",
    slug: "emerald-bird-motif-jamdani",
    name: "Emerald Bird Motif Jamdani",
    shortDescription:
      "Deep emerald Jamdani saree with delicate floral motifs and a pallu of traditional bird-inspired detailing.",
    description:
      "An elegant celebration of traditional Jamdani artistry, this deep emerald saree features delicate floral motifs across its body and a beautifully patterned pallu with traditional bird-inspired detailing. A graceful blend of rich color and timeless craftsmanship.",
    craftsmanship:
      "Jamdani saree with a deep emerald ground, small floral motifs, fine silver-toned border, repeating bird motifs on the pallu with horizontal decorative bands and dark tassel finishing.",
    fabric: "Jamdani",
    material: "100% Pure Cotton",
    occasion: ["Festive", "Everyday Elegance", "Special Occasion"],
    collection: "jamdani",
    price: 4199,
    colors: [
      { name: "Emerald Green", hex: "#0B5C4A" },
      { name: "Silver", hex: "#C0C0C0" },
    ],
    images: [
      "/images/products/jamdani/emerald-bird-01.jpg",
      "/images/products/jamdani/emerald-bird-02.jpg",
      "/images/products/jamdani/emerald-bird-03.jpg",
      "/images/products/jamdani/emerald-bird-04.jpg",
    ],
    length: "Standard saree length as supplied",
    blouse: "Blouse shown for styling reference",
    care: "Handle with care. Detailed care guidance will accompany your order.",
    isNew: true,
    isTrending: true,
    isFeatured: true,
    popularity: 90,
    createdAt: "2026-12-17",
    tags: ["Jamdani", "emerald", "green saree", "bird motif", "silver"],
  },
  {
    id: "ach-032",
    slug: "midnight-black-silver-motif-jamdani",
    name: "Midnight Black Silver Motif Jamdani",
    shortDescription:
      "Midnight black Jamdani saree with silver floral motifs and a tree-inspired decorative pallu.",
    description:
      "An expression of timeless elegance, this midnight black Jamdani saree is adorned with delicate silver floral motifs and a striking pallu featuring traditional tree-inspired patterns. Its monochromatic palette and intricate detailing create a sophisticated look for celebrations and special occasions.",
    craftsmanship:
      "Jamdani saree with a midnight black ground, scattered silver floral motifs, fine silver-toned border, large tree-inspired pallu motifs with geometric bands and black tassel finishing.",
    fabric: "Jamdani",
    material: "100% Pure Cotton",
    occasion: ["Festive", "Special Occasion", "Wedding"],
    collection: "jamdani",
    price: 5799,
    colors: [
      { name: "Midnight Black", hex: "#0A0A0A" },
      { name: "Silver", hex: "#C0C0C0" },
    ],
    images: [
      "/images/products/jamdani/midnight-black-01.jpg",
      "/images/products/jamdani/midnight-black-02.jpg",
      "/images/products/jamdani/midnight-black-03.jpg",
      "/images/products/jamdani/midnight-black-04.jpg",
    ],
    length: "Standard saree length as supplied",
    blouse: "Blouse shown for styling reference",
    care: "Handle with care. Detailed care guidance will accompany your order.",
    isNew: true,
    isTrending: true,
    isFeatured: true,
    popularity: 91,
    createdAt: "2026-12-17",
    tags: ["Jamdani", "black saree", "midnight", "silver motifs", "tree pallu"],
  },
  {
    id: "ach-033",
    slug: "mustard-bloom-floral-pallu-saree",
    name: "Mustard Bloom – Floral Pallu Saree",
    shortDescription:
      "Mustard-gold saree with scattered geometric motifs and a striking deep-brown floral vine pallu.",
    description:
      "Radiating warmth and understated elegance, Mustard Bloom celebrates the beauty of traditional Indian design. Set against a rich mustard-gold canvas, delicate geometric motifs complement a striking floral vine pallu in deep earthy tones. A graceful choice for festive occasions, intimate celebrations and timeless ethnic styling.",
    craftsmanship:
      "Saree with a mustard-gold ground, small scattered geometric motifs, a fine multi-line brown border, large floral vine pallu detailing and traditional finishing.",
    fabric: "Jamdani",
    material: "100% Pure Cotton",
    occasion: ["Festive", "Everyday Elegance", "Special Occasion"],
    collection: "festive-collection",
    price: 5999,
    colors: [
      { name: "Mustard Yellow", hex: "#C4A035" },
      { name: "Brown", hex: "#5C3A21" },
    ],
    images: [
      "/images/products/heritage/mustard-bloom-01.jpg",
      "/images/products/heritage/mustard-bloom-02.jpg",
      "/images/products/heritage/mustard-bloom-03.jpg",
    ],
    length: "Standard saree length as supplied",
    blouse: "Blouse shown for styling reference",
    care: "Handle with care. Detailed care guidance will accompany your order.",
    isNew: true,
    isTrending: true,
    isFeatured: true,
    popularity: 89,
    createdAt: "2026-12-17",
    tags: ["mustard", "yellow saree", "floral pallu", "brown motifs", "Jamdani"],
  },
  {
    id: "ach-034",
    slug: "beige-blossom-jamdani-saree",
    name: "Beige Blossom – Jamdani Saree",
    shortDescription:
      "Light champagne-beige Jamdani saree with multicolored floral motifs and a botanical vine pallu.",
    description:
      "A celebration of subtle elegance, Beige Blossom features a beautiful light champagne-beige base, complemented by a delicate dusty rose border. Tiny multicolored floral motifs add understated charm, while the pallu showcases an expressive botanical vine design. A graceful choice for festive occasions and timeless ethnic styling.",
    craftsmanship:
      "Jamdani saree with a light champagne-beige ground, small multicolored floral motifs in muted green, dusty rose and earthy tones, a fine muted dusty-rose border, and a botanical floral vine pallu.",
    fabric: "Jamdani",
    material: "100% Pure Cotton",
    occasion: ["Festive", "Everyday Elegance", "Special Occasion"],
    collection: "jamdani",
    price: 4599,
    colors: [{ name: "Beige", hex: "#E8DCC8" }],
    images: [
      "/images/products/jamdani/beige-blossom-01.jpg",
      "/images/products/jamdani/beige-blossom-02.jpg",
      "/images/products/jamdani/beige-blossom-03.jpg",
      "/images/products/jamdani/beige-blossom-04.jpg",
    ],
    length: "Standard saree length as supplied",
    blouse: "Blouse shown for styling reference",
    care: "Handle with care. Detailed care guidance will accompany your order.",
    isNew: true,
    isTrending: true,
    isFeatured: true,
    popularity: 88,
    createdAt: "2026-12-17",
    tags: [
      "Jamdani",
      "beige saree",
      "champagne beige",
      "floral motifs",
      "botanical pallu",
      "Beige Blossom",
    ],
  },
];

export function getProductBySlug(slug: string) {
  return products.find((product) => product.slug === slug);
}

export function getProductById(id: string) {
  return products.find((product) => product.id === id);
}

export function getProductsByCollection(slug: string) {
  const fabrics: readonly Fabric[] = getCollection(slug)?.fabrics ?? [];
  return products.filter(
    (product) => product.collection === slug || fabrics.includes(product.fabric),
  );
}

export function getFeaturedProducts() {
  return products.filter((product) => product.isFeatured);
}

export function getNewArrivals() {
  return [...products]
    .filter((product) => product.isNew)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export function getTrendingProducts() {
  return [...products]
    .filter((product) => product.isTrending)
    .sort((a, b) => b.popularity - a.popularity);
}

export function searchProducts(query: string) {
  const q = query.trim().toLowerCase();
  if (!q) return products;
  return products.filter((product) =>
    [
      product.name,
      product.fabric,
      product.material ?? "",
      product.shortDescription,
      product.collection,
      ...product.occasion,
      ...product.tags,
    ]
      .join(" ")
      .toLowerCase()
      .includes(q),
  );
}
