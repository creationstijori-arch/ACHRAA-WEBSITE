/**
 * The ACHRAA Journal. There is no CMS yet: articles live here as typed data, and
 * every route, card and sitemap entry is derived from this module.
 * Publish only verifiable, editorially reviewed content; set `sample: true` on any
 * placeholder so it is visibly labelled on the site.
 */
import { editorialImages } from "@/data/image-assets";
import { bengalHeritageImages } from "@/data/heritage";

export type JournalCategorySlug =
  | "textile-stories"
  | "art-of-weaving"
  | "heritage-history"
  | "styling-inspiration"
  | "artisan-stories"
  | "world-of-achraa";

export type JournalCategory = {
  slug: JournalCategorySlug;
  name: string;
  description: string;
};

export const journalCategories: JournalCategory[] = [
  {
    slug: "textile-stories",
    name: "Textile Stories",
    description: "The weaves, motifs and textiles that define India's handloom heritage.",
  },
  {
    slug: "art-of-weaving",
    name: "The Art of Weaving",
    description: "How a saree is made—techniques, structures and the language of the loom.",
  },
  {
    slug: "heritage-history",
    name: "Heritage & History",
    description: "The materials and traditions that shaped Indian textiles over centuries.",
  },
  {
    slug: "styling-inspiration",
    name: "Styling & Inspiration",
    description: "Wearing, caring for and treasuring a handloom saree.",
  },
  {
    slug: "artisan-stories",
    name: "Artisan Stories",
    description: "Stories from weaving communities, shared accurately and with their consent.",
  },
  {
    slug: "world-of-achraa",
    name: "The World of ACHRAA",
    description: "News, collections and moments from inside the house.",
  },
];

export type JournalBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string }
  | { type: "quote"; text: string }
  | { type: "list"; items: string[] }
  | { type: "image"; src: string; alt: string; caption?: string };

export type JournalArticle = {
  slug: string;
  title: string;
  dek: string;
  category: JournalCategorySlug;
  coverImage: string;
  coverAlt: string;
  coverPosition?: string;
  /** Portrait covers are framed upright on the article page instead of as a wide banner. */
  coverOrientation?: "landscape" | "portrait";
  author: string;
  /** ISO date (YYYY-MM-DD). */
  publishedAt: string;
  body: JournalBlock[];
  furtherReading?: { label: string; href: string }[];
  featured?: boolean;
  /** Marks illustrative placeholder content; rendered with a visible label. */
  sample?: boolean;
};

export const journalArticles: JournalArticle[] = [
  {
    slug: "fabric-or-weave-how-to-read-a-handloom-saree",
    title: "Fabric or Weave? How to Read a Handloom Saree",
    dek: "Two questions describe every saree: what it is made of, and how it was made. Knowing the difference changes how you see the cloth.",
    category: "art-of-weaving",
    coverImage: bengalHeritageImages.jamdaniMotif,
    coverAlt: "Close detail of fine floral motifs on translucent ivory cloth",
    author: "ACHRAA Editorial",
    publishedAt: "2026-12-24",
    featured: true,
    body: [
      {
        type: "paragraph",
        text: "When a saree is described as a Jamdani or a Banarasi, the word usually names a weaving tradition—a way of building pattern and structure on the loom. When it is described as pure cotton or silk, the words name the fibre. The two are often blurred in conversation, but they answer different questions.",
      },
      { type: "heading", text: "Fabric: what the cloth is made of" },
      {
        type: "paragraph",
        text: "Fabric composition describes the yarn itself. Cotton is breathable, with a soft, dry hand and a matte surface. Silk carries a natural lustre and a fluid drape. Blends combine qualities of both. Composition guides how a saree feels against the skin, how it falls and how it should be cared for.",
      },
      { type: "heading", text: "Weave: how the cloth was made" },
      {
        type: "paragraph",
        text: "A weave or technique describes how threads are arranged on the loom. Jamdani introduces motifs by hand as a supplementary weft. Banarasi brocade builds dense ornament in silk and zari. Kanjivaram is known for contrasting borders interlocked with the body. Begumpuri is a Bengal cotton handloom tradition with crisp stripes, checks and borders.",
      },
      {
        type: "quote",
        text: "Jamdani is a technique. Pure cotton is a fabric. A Jamdani saree in pure cotton is both.",
      },
      { type: "heading", text: "Why one does not imply the other" },
      {
        type: "paragraph",
        text: "Many traditions are closely associated with a particular fibre, but association is not definition. Jamdani is classically woven on fine cotton grounds, yet it can also be woven with silk or blended yarns. A single word is rarely enough to describe a saree accurately.",
      },
      { type: "heading", text: "Questions worth asking" },
      {
        type: "list",
        items: [
          "What is the fibre content—cotton, silk or a blend?",
          "Which weaving tradition or technique was used?",
          "Is the pattern woven into the cloth, or printed or embroidered afterwards?",
          "If there is zari, is it woven or embroidered?",
        ],
      },
      { type: "heading", text: "How ACHRAA describes its sarees" },
      {
        type: "paragraph",
        text: "On every ACHRAA product page, the weave and the fabric are listed separately—for example, Weave: Jamdani and Fabric: 100% Pure Cotton—so that each piece is described as precisely as possible.",
      },
    ],
    furtherReading: [
      { label: "Our Craftsmanship", href: "/about/craftsmanship" },
      { label: "Shop Jamdani Sarees", href: "/collections/jamdani" },
    ],
  },
  {
    slug: "jamdani-pattern-woven-into-air",
    title: "Jamdani: Pattern Woven Into Air",
    dek: "How Bengal's most celebrated handloom technique builds motifs by hand, one pass of the weft at a time.",
    category: "textile-stories",
    coverImage: bengalHeritageImages.jamdaniWeaving,
    coverAlt: "Hands inserting motif threads into a fine cotton warp on a handloom",
    coverPosition: "center 40%",
    coverOrientation: "portrait",
    author: "ACHRAA Editorial",
    publishedAt: "2026-12-24",
    body: [
      {
        type: "paragraph",
        text: "Few textiles are as quietly astonishing as a fine Jamdani. Its motifs seem to float on the cloth—sprigs, vines and lattices suspended on a ground so light it can appear translucent. The effect is not applied to the fabric. It is woven into it.",
      },
      { type: "heading", text: "A supplementary-weft technique" },
      {
        type: "paragraph",
        text: "Jamdani is a discontinuous supplementary-weft technique. As the weaver works the ground cloth, additional threads are inserted by hand for each motif, pass by pass. Because the pattern is built as the cloth grows, the design is part of the textile's structure rather than something added afterwards.",
      },
      {
        type: "paragraph",
        text: "Traditionally, motifs are carried in the weaver's eye and memory, sometimes guided by a pattern placed beneath the warp. The slow, precise work is what gives Jamdani its characteristic clarity.",
      },
      {
        type: "quote",
        text: "In Jamdani, the pattern is not printed on the cloth or stitched onto it—it is woven into it.",
      },
      { type: "heading", text: "The motif vocabulary" },
      {
        type: "list",
        items: [
          "Buti — small, scattered sprigs across the body",
          "Kalka — paisley-like forms, often on the pallu",
          "Florals and vines that trail along the borders",
          "Geometric lattices and diamonds",
        ],
      },
      { type: "heading", text: "Bengal and beyond" },
      {
        type: "paragraph",
        text: "Jamdani is historically associated with the Dhaka region and continues in West Bengal, notably in weaving towns of Nadia such as Phulia and Santipur. UNESCO inscribed the traditional art of Jamdani weaving on its Representative List of the Intangible Cultural Heritage of Humanity.",
      },
      {
        type: "image",
        src: bengalHeritageImages.jamdaniMotif,
        alt: "Close detail of fine floral motifs on translucent ivory cloth",
        caption: "Jamdani-style floral motifs on a fine ivory ground. Illustrative editorial image.",
      },
      { type: "heading", text: "Fibre and technique" },
      {
        type: "paragraph",
        text: "Jamdani is classically woven on fine cotton, but the technique is not limited to one fibre—it can also be woven with silk or blended yarns. That is why ACHRAA lists the weave and the fabric of each saree separately.",
      },
    ],
    furtherReading: [
      { label: "The Bengal Heritage Archive", href: "/heritage#jamdani" },
      { label: "Shop Jamdani Sarees", href: "/collections/jamdani" },
    ],
  },
  {
    slug: "the-anatomy-of-a-saree",
    title: "Body, Border and Pallu: The Anatomy of a Saree",
    dek: "A short guide to the parts of a saree—and where a weaver's finest work is usually found.",
    category: "art-of-weaving",
    coverImage: bengalHeritageImages.motifs,
    coverAlt: "Traditional motifs—lotus, fish, peacock, paisley and vine—in gold and emerald",
    author: "ACHRAA Editorial",
    publishedAt: "2026-12-24",
    body: [
      {
        type: "paragraph",
        text: "An unstitched length of cloth, the saree is one of the world's oldest continuously worn garments. Its beauty is in its composition: a few distinct zones, each with its own role, woven together as a single piece.",
      },
      { type: "heading", text: "The body" },
      {
        type: "paragraph",
        text: "The body is the main field of the saree, the part that wraps and pleats. It may be plain, checked or striped, or scattered with small motifs called butis. In many traditions the body is deliberately quieter, so that the border and pallu can speak.",
      },
      { type: "heading", text: "The border" },
      {
        type: "paragraph",
        text: "Borders run along the length of the saree and frame the body. They are often in a contrasting colour or a denser pattern. In Kanjivaram weaving, a contrasting border may be interlocked with the body using the korvai technique; in Begumpuri, crisp geometric borders give the cotton its distinctive structure.",
      },
      { type: "heading", text: "The pallu" },
      {
        type: "paragraph",
        text: "The pallu is the decorative end that falls over the shoulder. Because it is the most visible part of a draped saree, it is usually where a weaver concentrates the most elaborate work—dense brocade in a Banarasi, narrative scenes in a Baluchari, or a cascade of motifs in a Jamdani.",
      },
      {
        type: "quote",
        text: "The body wraps, the border frames, the pallu speaks.",
      },
      { type: "heading", text: "Motifs and zari" },
      {
        type: "paragraph",
        text: "Motifs—florals, paisleys, vines, birds and geometric forms—carry much of a tradition's identity. Zari, a metallic thread, adds light: when woven, it is part of the cloth's structure; when embroidered, it is stitched on after weaving.",
      },
    ],
    furtherReading: [
      { label: "Our Craftsmanship", href: "/about/craftsmanship" },
      { label: "Shop All Sarees", href: "/sarees" },
    ],
  },
  {
    slug: "zari-the-light-in-the-weave",
    title: "Zari: The Light in the Weave",
    dek: "The metallic thread behind India's most luminous textiles—what it is, how it is used, and how woven zari differs from embroidery.",
    category: "heritage-history",
    coverImage: editorialImages.craftZari,
    coverAlt: "Close detail of gold metallic thread ornament on deep silk",
    author: "ACHRAA Editorial",
    publishedAt: "2026-12-24",
    body: [
      {
        type: "paragraph",
        text: "Zari is the metallic thread that gives Indian textiles their glow. Along a Banarasi pallu or a Kanjivaram border, it catches light and turns cloth into ceremony.",
      },
      { type: "heading", text: "What zari is" },
      {
        type: "paragraph",
        text: "Traditionally, zari was made by wrapping fine, flattened silver—often gilded—around a silk core. Today, zari may also be made with copper or with metallised synthetic yarns, which is why makers distinguish between pure, tested and imitation zari.",
      },
      { type: "heading", text: "Woven or embroidered" },
      {
        type: "paragraph",
        text: "When zari is woven, it is part of the structure of the cloth—laid in as weft to form borders, motifs and pallus. When it is embroidered, it is stitched onto a fabric after weaving. Both can be beautiful, but they are different crafts and should be described as such.",
      },
      {
        type: "list",
        items: [
          "Woven zari forms part of the fabric itself.",
          "Embroidered zari is applied to a finished cloth.",
          "A saree's description should state which one it is.",
        ],
      },
      { type: "heading", text: "Where you will find it" },
      {
        type: "paragraph",
        text: "Zari is central to Banarasi brocade and to the borders and pallus of Kanjivaram silk. Fine zari borders also appear in lighter traditions such as Chanderi. Cotton handloom sarees, by contrast, often rely on coloured threads and woven structure for their ornament.",
      },
    ],
    furtherReading: [
      { label: "Banarasi craftsmanship", href: "/about/craftsmanship#banarasi" },
      { label: "Kanjivaram craftsmanship", href: "/about/craftsmanship#kanjivaram" },
    ],
  },
  {
    slug: "caring-for-a-handloom-cotton-saree",
    title: "Caring for a Handloom Cotton Saree",
    dek: "Simple, gentle habits that help a handwoven cotton saree keep its colour, crispness and character for years.",
    category: "styling-inspiration",
    coverImage: "/images/products/begumpuri/olive-aurelia-04.jpg",
    coverAlt: "Olive Begumpuri saree with golden checks and a geometric border",
    coverPosition: "center 30%",
    coverOrientation: "portrait",
    author: "ACHRAA Editorial",
    publishedAt: "2026-12-24",
    body: [
      {
        type: "paragraph",
        text: "A handloom cotton saree is made to be worn, and it rewards a little care. These general guidelines apply to most handwoven cotton; where they differ from the care guidance that accompanies your order, always follow that guidance.",
      },
      { type: "heading", text: "Washing" },
      {
        type: "list",
        items: [
          "For a first wash, dry cleaning is the gentlest choice—especially for deep or contrasting colours.",
          "If hand washing is advised, use cold water and a mild detergent, and wash separately.",
          "Avoid wringing; press water out gently.",
        ],
      },
      { type: "heading", text: "Drying and pressing" },
      {
        type: "list",
        items: [
          "Dry in shade to protect colours from strong sunlight.",
          "Iron on a medium setting, ideally on the reverse.",
          "Take extra care with woven motifs and borders.",
        ],
      },
      { type: "heading", text: "Storing" },
      {
        type: "paragraph",
        text: "Store your saree folded in a breathable cotton or muslin cover, away from damp. Refolding it along different lines from time to time helps prevent permanent creases in the fabric.",
      },
      {
        type: "quote",
        text: "Handloom cotton softens beautifully with time and wear—care is what lets it age gracefully.",
      },
    ],
    furtherReading: [
      { label: "Shop Begumpuri Sarees", href: "/collections/begumpuri-sarees" },
      { label: "Shop Bengal Handloom", href: "/collections/bengal-handloom" },
    ],
  },
];

export function getJournalCategory(slug: string) {
  return journalCategories.find((category) => category.slug === slug);
}

export function getJournalArticle(slug: string) {
  return journalArticles.find((article) => article.slug === slug);
}

export function getArticlesByCategory(slug: JournalCategorySlug) {
  return journalArticles.filter((article) => article.category === slug);
}

export function getFeaturedArticle() {
  return journalArticles.find((article) => article.featured) ?? journalArticles[0];
}

export function getRelatedArticles(article: JournalArticle, limit = 3) {
  const sameCategory = journalArticles.filter(
    (candidate) => candidate.slug !== article.slug && candidate.category === article.category,
  );
  const others = journalArticles.filter(
    (candidate) => candidate.slug !== article.slug && candidate.category !== article.category,
  );
  return [...sameCategory, ...others].slice(0, limit);
}

export function readingMinutes(article: JournalArticle) {
  const words = article.body
    .flatMap((block) =>
      block.type === "list" ? block.items : block.type === "image" ? [block.caption ?? ""] : [block.text],
    )
    .join(" ")
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(2, Math.round(words / 200));
}

export function formatJournalDate(iso: string) {
  return new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric" }).format(
    new Date(`${iso}T00:00:00`),
  );
}

export const journalMasthead = {
  title: "The ACHRAA Journal",
  subtitle: "Stories of Indian textiles, the art of weaving and the world of the house.",
};
