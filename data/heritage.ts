/**
 * Bengal Textile Heritage — editorial content for /heritage.
 * Historical notes are framed carefully where scholarly consensus is debated.
 */

export const bengalHeritageImages = {
  hero: "/images/heritage/bengal/bengal-hero-loom.jpg",
  jamdaniMotif: "/images/heritage/bengal/bengal-jamdani-motif.jpg",
  jamdaniWeaving: "/images/heritage/bengal/bengal-jamdani-weaving.jpg",
  tant: "/images/heritage/bengal/bengal-tant-saree.jpg",
  baluchari: "/images/heritage/bengal/bengal-baluchari-pallu.jpg",
  garad: "/images/heritage/bengal/bengal-garad-korial.jpg",
  tussar: "/images/heritage/bengal/bengal-tussar-texture.jpg",
  muslin: "/images/heritage/bengal/bengal-muslin-silk.jpg",
  kantha: "/images/heritage/bengal/bengal-kantha.jpg",
  nakshiKantha: "/images/heritage/bengal/bengal-nakshi-kantha.jpg",
  blockPrint: "/images/heritage/bengal/bengal-block-print.jpg",
  batik: "/images/heritage/bengal/bengal-batik-shantiniketan.jpg",
  motifs: "/images/heritage/bengal/bengal-motifs-gallery.jpg",
  artisan: "/images/heritage/bengal/bengal-artisan-portrait.jpg",
  workshop: "/images/heritage/bengal/bengal-workshop-village.jpg",
  loomDetail: "/images/campaign/craft-loom-v2.jpg",
  zariDetail: "/images/campaign/craft-zari-v2.jpg",
  regions: "/images/campaign/craft-regions-v2.jpg",
  bengalModel: "/images/heritage/bengal-handloom-model-v2.jpg",
  jamdaniModel: "/images/heritage/jamdani-model-v2.jpg",
} as const;

export const heritageHero = {
  eyebrow: "Bengal Textile Archive",
  heading: "THE TEXTILE HERITAGE OF BENGAL",
  subtitle: "Centuries of craftsmanship, woven into timeless elegance.",
  image: bengalHeritageImages.hero,
  imageAlt:
    "Bengali artisan weaving at a traditional handloom in warm cinematic light",
};

export type HeritageCta = {
  label: string;
  href: string;
};

export type HeritageTradition = {
  id: string;
  number: string;
  title: string;
  tagline: string;
  paragraphs: string[];
  images: { src: string; alt: string; orientation?: "portrait" | "landscape" }[];
  cta?: HeritageCta;
};

export const heritageTraditions: HeritageTradition[] = [
  {
    id: "jamdani",
    number: "01",
    title: "Jamdani",
    tagline: "Supplementary-weft poetry on the finest cotton grounds",
    paragraphs: [
      "Jamdani is among the most celebrated weaving traditions associated with historical Bengal—especially the greater Dhaka region, now in Bangladesh, and later weaving centres across undivided Bengal’s cultural geography. UNESCO recognised traditional art of Jamdani weaving as Intangible Cultural Heritage, underscoring its living craft status.",
      "Unlike surface embroidery, classic Jamdani motifs are created on the loom through a discontinuous supplementary-weft technique: the weaver inserts denser patterned threads by hand while the ground cloth advances. The result is a translucent cotton (historically linked to fine muslin grounds) with floating florals and geometrics that seem to hover in the weave.",
      "Motifs range from buti (small floral sprigs) and kalka (paisley-like forms) to lattice and geometric fields. Exact origin dates are debated among historians; what is clear is a long continuum of courtly and mercantile patronage, followed by revival efforts in both Bangladesh and West Bengal’s handloom clusters such as Fulia–Phulia.",
      "Today, Jamdani remains a marker of patience and skill—each motif requiring continuous attention at the loom, generation after generation.",
    ],
    images: [
      {
        src: bengalHeritageImages.jamdaniMotif,
        alt: "Close-up of Jamdani floral supplementary-weft motifs on fine cloth",
        orientation: "landscape",
      },
      {
        src: bengalHeritageImages.jamdaniWeaving,
        alt: "Hands weaving Jamdani motifs on a traditional handloom",
        orientation: "portrait",
      },
    ],
  },
  {
    id: "tant",
    number: "02",
    title: "Tant / Bengal Cotton",
    tagline: "Breathable cotton drapes of everyday Bengali elegance",
    paragraphs: [
      "Tant refers to traditional Bengal cotton handloom sarees—lightweight, breathable weaves long associated with daily and festive wear in Bengali households. Important weaving centres include Santipur, Fulia/Phulia and other clusters in Nadia and neighbouring districts of West Bengal.",
      "Typical Tant sarees favour crisp cotton handles, often with contrasting borders and a distinctive pallu. Designs may include simple geometric borders, floral butis, or more elaborate temple-inspired edges depending on the loom and market.",
      "Because cotton breathes in humid climates, Tant became central to everyday Bengali saree culture—practical yet refined, suited to work, ritual visits and warm-weather celebrations. Contemporary Tant continues this lineage with both traditional and updated colour stories.",
    ],
    images: [
      {
        src: bengalHeritageImages.tant,
        alt: "Traditional Bengal Tant cotton saree with classic border detailing",
        orientation: "portrait",
      },
      {
        src: bengalHeritageImages.workshop,
        alt: "West Bengal handloom workshop with traditional wooden looms",
        orientation: "landscape",
      },
    ],
    cta: { label: "Discover Handloom Sarees", href: "/sarees" },
  },
  {
    id: "baluchari",
    number: "03",
    title: "Baluchari",
    tagline: "Narrative silk from Murshidabad’s courtly imagination",
    paragraphs: [
      "Baluchari sarees take their name from Baluchar in Murshidabad district, West Bengal. Under historical patronage in the Murshidabad region, weavers developed silk sarees whose pallus and borders carried intricate figurative storytelling—scenes drawn from mythology, courtly life and historical imagination.",
      "The craft is a silk weaving tradition: narrative panels are woven into the textile rather than painted or embroidered onto it. Motifs may depict processions, deities, architectural frames and ornamental borders that read almost like miniature paintings translated into warp and weft.",
      "Production centres and styles have shifted over time; Bishnupur later became closely associated with continuing Baluchari weaving. Exact chronologies vary in secondary sources, but the signature remains: a ceremonial silk drape whose pallu tells a story.",
    ],
    images: [
      {
        src: bengalHeritageImages.baluchari,
        alt: "Detailed Baluchari silk pallu with narrative woven motifs",
        orientation: "landscape",
      },
      {
        src: bengalHeritageImages.bengalModel,
        alt: "Bengal heritage silk drape in editorial light",
        orientation: "portrait",
      },
    ],
  },
  {
    id: "garad-korial",
    number: "04",
    title: "Garad and Korial",
    tagline: "Ceremonial ivories edged in crimson devotion",
    paragraphs: [
      "Garad and Korial are traditional Bengali ceremonial silk sarees closely linked to ritual and festive dress. They are often recognised by luminous ivory or off-white grounds paired with red borders and pallu accents—a colour language that appears again and again in Bengali ceremonial aesthetics.",
      "Garad is typically associated with pure, restrained silk grounds and clean borders suited to pujas and formal ritual occasions. Korial is frequently described in relation to richer border and pallu treatments within a related ivory-and-red vocabulary; terminology and local usage can vary, and community knowledge remains an important guide alongside published textile histories.",
      "Together they represent a quieter side of Bengal’s silk heritage—less about dense all-over patterning, more about luminous ground, disciplined borders and cultural resonance in marriage and ritual life.",
    ],
    images: [
      {
        src: bengalHeritageImages.garad,
        alt: "Ivory Garad-style Bengali ceremonial saree with crimson border",
        orientation: "portrait",
      },
    ],
    cta: {
      label: "Explore Bridal Silks",
      href: "/collections/bridal-dreams",
    },
  },
  {
    id: "tussar",
    number: "05",
    title: "Tussar Silk of Bengal",
    tagline: "Wild silk’s natural texture and honeyed light",
    paragraphs: [
      "Tussar (also spelled Tasar) is a wild silk valued for its naturally textured yarns, soft gold-to-honey tones and organic irregularity. While Tussar production spans several Indian regions, Bengal’s textile culture has long included Tussar weaving and draping within its broader silk vocabulary.",
      "The fibre’s distinctive slub and matte-luminous sheen make Tussar immediately recognisable. Motifs and borders tend to honour the cloth’s natural character—often quieter than court brocades, celebrating texture as ornament.",
      "Regional variations across eastern India mean no single “Bengal-only” formula defines every Tussar piece; instead, look for handloom structure, natural colour depth and the tactile presence of wild silk.",
    ],
    images: [
      {
        src: bengalHeritageImages.tussar,
        alt: "Macro detail of natural Tussar silk texture and golden slub",
        orientation: "landscape",
      },
    ],
    cta: { label: "Explore Tussar Silks", href: "/shop/fabric/tussar" },
  },
  {
    id: "silk-muslin",
    number: "06",
    title: "Bengal Silk and Muslin",
    tagline: "Historic fineness, trade routes and living handloom",
    paragraphs: [
      "Historical Bengal was renowned for extraordinarily fine cotton muslins—cloths celebrated in early modern trade networks linking eastern India to wider Indian Ocean and European markets. Dhaka muslin, in particular, became legendary for gossamer fineness. Exact technical reconstructions of every historic grade remain a subject of research and revival projects.",
      "Bengal’s silk traditions developed alongside cotton excellence: mulberry and other silks supported ceremonial and market textiles across the region. Trade, court demand and later colonial economic pressures reshaped production; some historic specialties declined even as handloom communities adapted.",
      "It is important to distinguish celebrated historical muslin—often discussed as a pinnacle of pre-industrial cotton craft—from today’s handloom cottons and silks, which continue related values of fineness, drape and regional skill without claiming identical historic mill grades. ACHRAA presents this continuum with respect for both archive and living loom.",
    ],
    images: [
      {
        src: bengalHeritageImages.muslin,
        alt: "Fine translucent muslin cloth in soft heritage light",
        orientation: "landscape",
      },
      {
        src: bengalHeritageImages.jamdaniModel,
        alt: "Airy heritage weave presented in editorial draping",
        orientation: "portrait",
      },
    ],
  },
];

export type EmbellishmentTechnique = {
  id: string;
  title: string;
  category: "embroidery" | "weaving" | "metal-thread" | "motif-language";
  paragraphs: string[];
  image: string;
  imageAlt: string;
};

export const embellishmentIntro = {
  eyebrow: "Surface, stitch and structure",
  heading: "THE ART OF EMBELLISHMENT",
  supporting:
    "Bengal’s beauty is not only woven. Running stitches, narrative quilts, metallic thread and a shared vocabulary of motifs enrich cloth—each technique with its own logic.",
};

export const embellishmentTechniques: EmbellishmentTechnique[] = [
  {
    id: "kantha",
    title: "Kantha Embroidery",
    category: "embroidery",
    paragraphs: [
      "Kantha is a Bengali embroidery tradition built primarily on the running stitch. Historically practised in domestic contexts, it layered and strengthened worn cloth—especially quilts and wraps—while decorating surfaces with flora, fauna and scenes of everyday life.",
      "From household textile practice it has moved into contemporary fashion and artisanal apparel, while retaining its recognisable linear stitch rhythm and storytelling impulse.",
    ],
    image: bengalHeritageImages.kantha,
    imageAlt: "Kantha running-stitch floral embroidery on soft cotton",
  },
  {
    id: "nakshi-kantha",
    title: "Nakshi Kantha",
    category: "embroidery",
    paragraphs: [
      "Nakshi Kantha refers to richly patterned, narrative forms of Kantha embroidery—often larger compositions with symbolic motifs, borders and scenes. Regional styles across Bengal (including areas now in Bangladesh and West Bengal) developed distinctive palettes and motif preferences.",
      "Symbolism may include lotus (purity and auspiciousness), fish (abundance), peacocks and domestic scenes. These meanings are cultural associations rather than fixed dictionaries; local makers remain the authoritative interpreters of their own cloth.",
    ],
    image: bengalHeritageImages.nakshiKantha,
    imageAlt: "Nakshi Kantha narrative embroidery with folk motifs",
  },
  {
    id: "zari",
    title: "Zari Work",
    category: "metal-thread",
    paragraphs: [
      "Zari is metallic thread—traditionally silver-gilt or related metal-wrapped yarns—used to enrich luxury Indian textiles. In many heritage sarees, zari appears as woven structure: borders, butis and pallu patterns formed on the loom.",
      "This differs from surface embroidery that applies metal thread after weaving. Bengal’s ceremonial silks may use woven metallic accents; elsewhere in India, both woven zari and embroidered metalwork appear. ACHRAA distinguishes loom-integrated zari from post-weave embellishment whenever describing a piece.",
    ],
    image: bengalHeritageImages.zariDetail,
    imageAlt: "Close-up of metallic zari thread detailing on heritage silk",
  },
  {
    id: "motifs",
    title: "Traditional Decorative Motifs",
    category: "motif-language",
    paragraphs: [
      "Across weave, print and embroidery, Bengal’s makers return to a shared visual language: lotus, fish, peacock, paisley/kalka, floral vines, geometric lattices and narrative scenes. The same motif may be woven as supplementary weft, printed from a block, or stitched in Kantha—technique changes the hand, not always the symbol.",
      "Reading a textile means asking how the motif was made: woven, embroidered, printed or painted—each path leaves a different texture and light.",
    ],
    image: bengalHeritageImages.motifs,
    imageAlt: "Gallery of traditional Bengali textile motifs in close detail",
  },
];

export const patternSection = {
  eyebrow: "Design languages of Bengal",
  heading: "THE LANGUAGE OF PATTERN",
  supporting:
    "Beyond the loom, Bengal’s cloth speaks through blocks, wax, brush and modern art-school experiments—always grounded in regional hands.",
  paragraphs: [
    "Traditional block printing impresses carved wooden blocks charged with dye onto cloth, building repeats of florals, geometrics and borders. Related printed traditions across eastern India share tools and markets while retaining local drawing styles.",
    "Batik—wax-resist dyeing—has a notable modern chapter in and around Shantiniketan, where art education and craft experimentation encouraged distinctive graphic and folk-inspired textiles. This artistic development sits alongside older resist and painted practices rather than replacing them.",
    "Hand-painted and botanical patterns, whether studio-led or workshop-based, continue Bengal’s interest in flora and line. When dating a design language, it helps to separate pre-modern regional craft from twentieth-century art-school and revival aesthetics.",
  ],
  images: [
    {
      src: bengalHeritageImages.blockPrint,
      alt: "Traditional floral block-printed textile detail",
    },
    {
      src: bengalHeritageImages.batik,
      alt: "Shantiniketan-inspired batik textile with folk floral geometry",
    },
  ],
};

export type TextileCentre = {
  id: string;
  name: string;
  region: "West Bengal" | "Bangladesh" | "Historical Bengal";
  craft: string;
  summary: string;
  characteristics: string;
  image: string;
  /** Approximate positions on the stylised map (percentages). */
  map: { x: number; y: number };
};

export const textileMapIntro = {
  eyebrow: "Geography of craft",
  heading: "THE TEXTILE MAP OF BENGAL",
  supporting:
    "Historical Bengal spans territories now in West Bengal (India) and Bangladesh. Centres below honour that shared cultural geography while naming present-day locations clearly.",
};

export const textileCentres: TextileCentre[] = [
  {
    id: "santipur",
    name: "Santipur",
    region: "West Bengal",
    craft: "Tant & fine cotton handloom",
    summary:
      "A historic handloom town in Nadia district, long associated with refined Bengal cotton weaving and saree production.",
    characteristics:
      "Lightweight cotton grounds, articulate borders and a strong everyday-to-festive Tant identity.",
    image: bengalHeritageImages.tant,
    map: { x: 28, y: 42 },
  },
  {
    id: "fulia",
    name: "Fulia / Phulia",
    region: "West Bengal",
    craft: "Jamdani & Tant weaving",
    summary:
      "Neighbouring handloom settlements known for cotton sarees, including Jamdani-inspired supplementary-weft work and Tant weaving.",
    characteristics:
      "Fine cotton handles, floral butis and contemporary interpretations of classic Bengal loom languages.",
    image: bengalHeritageImages.jamdaniWeaving,
    map: { x: 32, y: 38 },
  },
  {
    id: "murshidabad",
    name: "Murshidabad",
    region: "West Bengal",
    craft: "Baluchari origins & silk culture",
    summary:
      "Former nawabi capital region linked to the Baluchar weaving locality and broader Murshidabad silk histories.",
    characteristics:
      "Narrative silk pallus, ceremonial silk culture and courtly ornamental taste.",
    image: bengalHeritageImages.baluchari,
    map: { x: 36, y: 28 },
  },
  {
    id: "bishnupur",
    name: "Bishnupur",
    region: "West Bengal",
    craft: "Baluchari weaving",
    summary:
      "Temple town in Bankura district closely associated with continuing Baluchari silk weaving traditions.",
    characteristics:
      "Figurative pallu storytelling, silk structure and ornamental borders.",
    image: bengalHeritageImages.baluchari,
    map: { x: 22, y: 55 },
  },
  {
    id: "bankura",
    name: "Bankura",
    region: "West Bengal",
    craft: "Regional craft & Baluchari landscape",
    summary:
      "District encompassing Bishnupur and a wider craft ecology of western Bengal, including textile and terracotta cultures.",
    characteristics:
      "Silk weaving clusters and a strong visual culture of ornament shared across media.",
    image: bengalHeritageImages.regions,
    map: { x: 18, y: 58 },
  },
  {
    id: "nadia",
    name: "Nadia",
    region: "West Bengal",
    craft: "Tant heartland",
    summary:
      "District home to Santipur, Fulia/Phulia and related cotton handloom networks that define much of modern Bengal Tant.",
    characteristics:
      "Dense loom communities, cotton expertise and border-focused saree aesthetics.",
    image: bengalHeritageImages.workshop,
    map: { x: 30, y: 45 },
  },
  {
    id: "dhaka",
    name: "Dhaka",
    region: "Bangladesh",
    craft: "Historic Jamdani & muslin heritage",
    summary:
      "Capital region of Bangladesh and historic heart of world-famous muslin and Jamdani traditions of Bengal.",
    characteristics:
      "Ultra-fine cotton memory, supplementary-weft Jamdani and living intangible heritage practice.",
    image: bengalHeritageImages.jamdaniMotif,
    map: { x: 68, y: 48 },
  },
];

export const artisanSection = {
  eyebrow: "Communities of the loom",
  heading: "EVERY THREAD HAS A STORY",
  paragraphs: [
    "Handloom weaving is slow knowledge. Warping, joining, reading a design and maintaining tension are skills transmitted through practice—often within families and neighbourhood loom clusters rather than formal classrooms alone.",
    "A single heritage saree may represent days or weeks of focused labour depending on yarn, density and ornament. Supplementary-weft Jamdani, figurative Baluchari and fine ceremonial silks ask for particular patience; even “simple” cotton Tant rewards precision at the border and pallu.",
    "Preserving these techniques means sustaining livelihoods, fair valuation of handwork and respect for regional knowledge—whether in West Bengal’s weaving towns or Bangladesh’s Jamdani communities. ACHRAA approaches this archive as a house of reverence, not as a catalogue of invented biographies.",
  ],
  images: [
    {
      src: bengalHeritageImages.artisan,
      alt: "Bengali handloom weaver at work in a traditional workshop",
    },
    {
      src: bengalHeritageImages.loomDetail,
      alt: "Detail of a traditional handloom structure and warp",
    },
  ],
  cta: { label: "Shop Heritage Sarees", href: "/sarees" } satisfies HeritageCta,
};

export const heritageChapterNav = [
  { id: "jamdani", label: "Jamdani" },
  { id: "tant", label: "Tant" },
  { id: "baluchari", label: "Baluchari" },
  { id: "garad-korial", label: "Garad & Korial" },
  { id: "tussar", label: "Tussar" },
  { id: "silk-muslin", label: "Silk & Muslin" },
  { id: "embellishment", label: "Embellishment" },
  { id: "pattern", label: "Pattern" },
  { id: "map", label: "Textile Map" },
  { id: "artisans", label: "Artisans" },
] as const;
