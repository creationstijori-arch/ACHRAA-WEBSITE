/**
 * The Textile Atlas of Bengal — structured, sourced content for the
 * Craftsmanship page. Every region and tradition lists its sources; fields
 * are omitted where no reliable documentation was found.
 */

import { bengalHeritageImages } from "@/data/heritage";

export type AtlasStatus = "current" | "heritage" | "future";
export type AtlasTraditionKind = "weave" | "fibre" | "historic" | "embroidery";

export interface AtlasSource {
  label: string;
  url: string;
}

export interface AtlasImage {
  src: string;
  alt: string;
  /** `collection` = ACHRAA product photography; `illustrative` = editorial illustration. */
  kind: "collection" | "illustrative";
  position?: string;
}

export interface AtlasTradition {
  id: string;
  name: string;
  kind: AtlasTraditionKind;
  status: AtlasStatus;
  summary: string;
  geography: string;
  regionIds: string[];
  note?: string;
  collectionHref?: string;
}

export interface AtlasRegion {
  id: string;
  name: string;
  locality?: string;
  district: string;
  country: "West Bengal, India" | "Bangladesh";
  context: "west-bengal" | "greater-bengal";
  lat: number;
  lng: number;
  /** Centres inside the Bhagirathi weaving belt, shown in the zoomed view. */
  belt?: boolean;
  label?: "left" | "right" | "top" | "bottom";
  specialty: string;
  traditionIds: string[];
  varieties: string[];
  fabrics: string[];
  techniques?: string;
  motifs?: string;
  borderPallu?: string;
  colours?: string;
  history: string;
  process?: string;
  community?: string;
  distinctive: string;
  note?: string;
  image?: AtlasImage;
  sources: AtlasSource[];
}

export const atlasStatusLabel: Record<AtlasStatus, string> = {
  current: "Current collection",
  heritage: "Textile heritage",
  future: "Coming in future collections",
};

export const atlasKindLabel: Record<AtlasTraditionKind, string> = {
  weave: "Handloom weave",
  fibre: "Fibre & sericulture",
  historic: "Historic textile",
  embroidery: "Embroidery — not a weave",
};

const src = {
  giSantipore: { label: "GI Registry of India — Santipore Saree, application 138 (registered 2009)", url: "https://search.ipindia.gov.in/GIRPublicSearch/Application/Details/138" },
  giBaluchari: { label: "GI Registry of India — Baluchari Saree, application 173 (registered 2012)", url: "https://search.ipindia.gov.in/GIRPublicSearch/Application/Details/173" },
  giDhaniakhali: { label: "GI Registry of India — Dhaniakhali Saree, application 176 (registered 2012)", url: "https://search.ipindia.gov.in/GIRPublicSearch/Application/Details/176" },
  giTangail: { label: "GI Registry of India — Tangail Saree of Bengal, application 702 (registered 2024)", url: "https://search.ipindia.gov.in/GIRPublicSearch/Application/Details/702" },
  giGarad: { label: "GI Registry of India — Garad Saree, application 703 (registered 2024)", url: "https://search.ipindia.gov.in/GIRPublicSearch/Application/Details/703" },
  giKorial: { label: "GI Registry of India — Korial Saree, application 704 (registered 2024)", url: "https://search.ipindia.gov.in/GIRPublicSearch/Application/Details/704" },
  giBegampur: { label: "GI Registry of India — Begampur Cotton Handloom Saree, application 877 (registered 2026)", url: "https://search.ipindia.gov.in/GIRPublicSearch/Application/Details/877" },
  giNakshiKantha: { label: "GI Registry of India — Nakshi Kantha, application 52 (registered 2008)", url: "https://search.ipindia.gov.in/GIRPublicSearch/Application/Details/52" },
  wbItems: { label: "Directorate of Textiles, Government of West Bengal — district-wise items of production", url: "https://textilesdirectorate.wb.gov.in/products" },
  wbClusters: { label: "Directorate of Textiles, West Bengal — district-wise list of handloom clusters (2017)", url: "https://textilesdirectorate.wb.gov.in/files/contents/pdfs/handloom_cluster_list_in_districtwise.pdf" },
  wbBaluchari: { label: "Directorate of Textiles, West Bengal — Baluchari", url: "https://textilesdirectorate.wb.gov.in/h_baluchari" },
  wbGarad: { label: "Directorate of Textiles, West Bengal — Garad Saree", url: "https://textilesdirectorate.wb.gov.in/h_garad" },
  wbKorial: { label: "Directorate of Textiles, West Bengal — Korial Saree", url: "https://textilesdirectorate.wb.gov.in/h_korial" },
  handloomDhaniakhali: { label: "India Handloom Brand (Ministry of Textiles) — Dhaniakhali Cotton Saree", url: "https://www.indiahandloombrand.gov.in/pages/downloadFile/dhaniakhali-cotton-saree.pdf" },
  tourismSantipore: { label: "Incredible India (Ministry of Tourism) — Santipore Saree", url: "https://www.incredibleindia.gov.in/en/west-bengal/santipore-saree" },
  unescoJamdani: { label: "UNESCO — Traditional art of Jamdani weaving (inscribed 2013)", url: "https://ich.unesco.org/en/RL/traditional-art-of-jamdani-weaving-00879" },
  fuliaStudy: { label: "Origin and Evolution of the Handloom Industry of Fulia, Nadia (Ecology and Evolutionary Biology, 2015)", url: "https://doi.org/10.11648/j.eco.20150406.16" },
  expressTangail: { label: "The Indian Express — What's in a name? For Tangail weavers, a history of a divided land (2024)", url: "https://indianexpress.com/article/cities/kolkata/bengal-weavers-tangail-handloom-phulia-textile-9236165/" },
  nadiaStudy: { label: "S. Debnath — Weavers of Nadia and Purba Bardhaman (IJCRT, 2022)", url: "https://ijcrt.org/papers/IJCRT2211092.pdf" },
  nadiaThesis: { label: "S. Debnath — Handloom Textile Industry and Government Policy (Jadavpur University, 2022)", url: "https://irju.jdvu.ac.in/jspui/bitstream/123456789/10394/1/PhD%20Thesis%20%28International%20Relations%29%20Soumen%20Debnath.pdf" },
  impartBegampur: { label: "Impart Encyclopedia of Art — Begampur Sari", url: "https://imp-art.org/articles/begampur-sari/" },
  telegraphBaluchari: { label: "The Telegraph — Back from the brink: tracing the Baluchari's renaissance in Bengal (2022)", url: "https://www.telegraphindia.com/my-kolkata/lifestyle/how-the-bishnupur-baluchari-sari-weaving-tradition-survived-bengals-tumultuous-history/cid/1855543" },
  statesmanBaluchari: { label: "The Statesman — Baluchari: six yards of woven wonders (2024)", url: "https://www.thestatesman.com/supplements/evolve/baluchari-six-yards-of-woven-wonders-1503274696.html" },
  wbSilk: { label: "Directorate of Textiles, West Bengal — Development of sericulture and silk industry", url: "https://textilesdirectorate.wb.gov.in/development_sericulture_and_silk_industry" },
  millenniumGi: { label: "Millennium Post — Three Bengal handloom sarees recognised as GI products (2024)", url: "https://www.millenniumpost.in/bengal/three-bengal-handloom-sarees-recognised-as-gi-products-546929" },
  indiaInch: { label: "India InCH — Handloom weaving of Cooch Behar and West Bengal", url: "https://www.indiainch.org/craft/handloom-weaving-of-cooch-behar-west-bengal/" },
  birbhumCensus: { label: "Census of India 2011 — District Census Handbook, Birbhum", url: "https://censusindia.mha.gov.in/nada/index.php/catalog/1342/download/4382/DH_2011_1908_PART_A_DCHB_BIRBHUM.pdf" },
  civilTantipara: { label: "Civil Society — A brand gets built in rural Bengal (Tantipara, 2024)", url: "https://archive.civilsocietyonline.com/cover-story/a-brand-gets-built-in-rural-bengal/" },
  dailyStarMuslin: { label: "The Daily Star — Muslin's revival weaves past into present (2025)", url: "https://online.thedailystar.net/business/economy/news/muslins-revival-weaves-past-present-3927381" },
  tangailBd: { label: "Tangail Saree as a Geographical Indication of Bangladesh (2025)", url: "https://doi.org/10.69971/tipr.3.1.2025.42" },
} satisfies Record<string, AtlasSource>;

export const atlasSources = src;

export const atlasIntro = {
  eyebrow: "A living archive",
  title: "The Textile Atlas of Bengal",
  subtitle:
    "Discover the regions, artisans and centuries-old weaving traditions behind Bengal's remarkable textile heritage.",
  disclaimer:
    "The atlas documents where Bengal's textile traditions are recorded. “Current collection” means ACHRAA currently offers sarees of that weave, and “Coming in future collections” marks weaves ACHRAA plans to offer but does not sell yet. Neither label indicates that any ACHRAA saree was made in a particular place shown here. Bangladesh is shown for historical context only.",
};

export const atlasTraditions: AtlasTradition[] = [
  {
    id: "jamdani",
    name: "Jamdani",
    kind: "weave",
    status: "current",
    summary: "Motifs woven by hand into fine cotton with a discontinuous supplementary weft—pattern made on the loom, not stitched on afterwards.",
    geography: "Historic heartland around Dhaka, Bangladesh (UNESCO, 2013). In West Bengal it is woven at Phulia, Shantipur, Nabadwip, Samudragarh and Dhatrigram.",
    regionIds: ["dhaka", "phulia", "shantipur", "nabadwip", "samudragarh", "dhatrigram"],
    collectionHref: "/collections/jamdani",
  },
  {
    id: "tant",
    name: "Tant",
    kind: "weave",
    status: "future",
    summary: "Bengal's family of light, breathable cotton handloom sarees—the everyday drape of the region, defined by crisp grounds and expressive borders.",
    geography: "Centred on Nadia and Hooghly, with distinct named styles at Shantipur, Dhaniakhali and Begampur.",
    regionIds: ["shantipur", "phulia", "dhaniakhali", "begampur"],
    note: "ACHRAA's Begumpuri sarees belong to this cotton handloom family.",
  },
  {
    id: "tangail",
    name: "Tangail",
    kind: "weave",
    status: "future",
    summary: "Fine cotton sarees with extra-weft figuring close to Jamdani, carried to West Bengal by the Basak weavers of Tangail after Partition.",
    geography: "Named after Tangail, Bangladesh. In India, the “Tangail Saree of Bengal” GI (2024) covers Nadia and Purba Bardhaman.",
    regionIds: ["tangail", "phulia", "samudragarh", "dhatrigram", "coochbehar"],
  },
  {
    id: "dhaniakhali",
    name: "Dhaniakhali",
    kind: "weave",
    status: "future",
    summary: "Compact cotton sarees with broad two-colour dobby borders and the twisted ‘khejur chhori’ weft in the pallu.",
    geography: "Dhaniakhali and surrounding blocks of Hooghly district (GI, 2012).",
    regionIds: ["dhaniakhali"],
  },
  {
    id: "begumpuri",
    name: "Begumpuri",
    kind: "weave",
    status: "current",
    summary: "Light, slightly translucent cotton with bold contrasting borders, stripes and serrated edge motifs.",
    geography: "Begampur and adjoining villages of Hooghly district (GI, 2026).",
    regionIds: ["begampur"],
    collectionHref: "/collections/begumpuri-sarees",
  },
  {
    id: "baluchari",
    name: "Baluchari",
    kind: "weave",
    status: "future",
    summary: "Silk sarees whose pallus carry woven narrative scenes, today made on jacquard looms.",
    geography: "Named after Baluchar in Murshidabad district; woven today chiefly at Bishnupur, Bankura (GI, 2012).",
    regionIds: ["bishnupur", "murshidabad"],
  },
  {
    id: "garad-korial",
    name: "Garad & Korial",
    kind: "weave",
    status: "future",
    summary: "Undyed silk sarees with red borders, worn for worship; Korial's border is a more intense, solid red.",
    geography: "Mirzapur and nearby villages of Murshidabad, and villages in Birbhum (both GI, 2024).",
    regionIds: ["murshidabad"],
  },
  {
    id: "silk",
    name: "Bengal silk",
    kind: "fibre",
    status: "future",
    summary: "Mulberry sericulture, reeling and silk weaving—the chain that supplies Garad, Korial, Baluchari and silk yardage.",
    geography: "Silk rearing is concentrated in Malda; silk is also produced and woven in Murshidabad, Birbhum, Bankura and Purulia.",
    regionIds: ["malda", "murshidabad", "bishnupur"],
  },
  {
    id: "tussar",
    name: "Tussar",
    kind: "fibre",
    status: "future",
    summary: "Wild silk with a natural gold tone and textured slub, woven in western Bengal.",
    geography: "Recorded in Bankura, Purulia and Birbhum; Tantipara in Birbhum is a long-standing tussar weaving village.",
    regionIds: ["tantipara"],
  },
  {
    id: "muslin",
    name: "Muslin heritage",
    kind: "historic",
    status: "heritage",
    summary: "The legendary fine cotton of the Dhaka region, made from phuti karpas cotton and ultra-fine hand-spun yarn.",
    geography: "Historically the Dhaka region, Bangladesh; a revival project began there in 2018. It is not a current West Bengal cluster.",
    regionIds: ["dhaka"],
  },
  {
    id: "kantha",
    name: "Kantha & Nakshi Kantha",
    kind: "embroidery",
    status: "heritage",
    summary: "Running-stitch embroidery layered onto finished cloth—an embellishment tradition, not a weave, so it has no weaving cluster on this map.",
    geography: "Practised across Bengal. West Bengal's Nakshi Kantha GI (2008) lists many registered makers around Bolpur, Birbhum; Bangladesh registered Jamalpur Nakshikantha in 2024.",
    regionIds: [],
  },
];

export const atlasRegions: AtlasRegion[] = [
  {
    id: "phulia",
    name: "Phulia",
    district: "Nadia",
    country: "West Bengal, India",
    context: "west-bengal",
    lat: 23.2344,
    lng: 88.5062,
    belt: true,
    label: "right",
    specialty: "Tangail-style cotton sarees and Jamdani, woven by families who settled here after Partition.",
    traditionIds: ["tangail", "jamdani", "tant"],
    varieties: ["Tangail sarees", "Jamdani sarees", "Fine cotton Tant sarees"],
    fabrics: ["Fine cotton", "Silk and silk-warp Tangail variants are also recorded"],
    techniques:
      "Figured Tangail sarees use extra weft laid into each motif by hand, in a technique closely related to Jamdani.",
    motifs: "Small butis across the body with figured borders and pallus; designs were reworked in Phulia from the Tangail originals.",
    colours: "Light, often pastel grounds suited to everyday wear in a humid climate.",
    history:
      "A 2015 study of the town records no handloom industry at Phulia before Independence. After Partition in 1947, and again around 1971, Basak weavers from the villages around Tangail settled here; the state set up a weavers' colony, and Phulia became West Bengal's leading Tangail centre. In the 1950s master weavers there reworked the saree's designs.",
    process:
      "Yarn is sized and warped, then woven on handlooms. For figured pieces the weaver lays a separate thread into every motif as the ground cloth advances, building pattern pick by pick.",
    community:
      "Chiefly the Basak weaving community. Their ancestors were muslin weavers from Dhamrai and Chowhat near Dhaka, who moved to Tangail in the late nineteenth century.",
    distinctive: "A living bridge between East and West Bengal: Tangail's lineage re-rooted in Nadia and refined in finer, more varied designs.",
    image: {
      src: bengalHeritageImages.jamdaniWeaving,
      alt: "Illustration of hands inserting extra-weft motifs at a handloom",
      kind: "illustrative",
    },
    sources: [src.fuliaStudy, src.expressTangail, src.giTangail, src.wbItems],
  },
  {
    id: "shantipur",
    name: "Shantipur",
    district: "Nadia",
    country: "West Bengal, India",
    context: "west-bengal",
    lat: 23.242,
    lng: 88.4344,
    belt: true,
    label: "bottom",
    specialty: "The Santipore saree—fine cotton Tant with a long recorded history, registered as a GI in 2009.",
    traditionIds: ["tant", "jamdani", "tangail"],
    varieties: ["Santipore (Shantipuri) sarees, including the Nilambari", "Tangail and Jamdani sarees", "Dhotis"],
    fabrics: ["Fine cotton", "Borders may use twisted cotton, muga silk or zari"],
    techniques:
      "Fine, uniform weaving of around 100–112 counts in warp and weft. Long woven on pit looms: the barrel dobby, introduced around 1920–25, enabled the shift from throw-shuttle to fly-shuttle pit looms; a 100-hook jacquard followed later in the twentieth century.",
    motifs: "Geometric, floral, paisley and temple-inspired patterns, with extra-weft figures on a very fine ground.",
    borderPallu: "Contrasting borders; the Nilambari's pallu is banded with stripes of varying thickness.",
    colours: "The Nilambari—a deep navy body likened to the night sky—is the best-known Santipore style.",
    history:
      "Anecdotal records credit Raja Ganesha of Gaur with bringing weavers to the area in the fifteenth century, and weaving later developed under the Nadia Raj. The Santipore saree was registered as a GI in 2009.",
    process:
      "Yarn is sized and warped, then woven on pit or frame looms; the dobby or jacquard lifts warp threads for border designs while extra-weft figures are inserted in the body.",
    community: "Shantipur is one of Nadia's two handloom zones, alongside Nabadwip.",
    distinctive: "Exceptional fineness and drape, and a design vocabulary refined over centuries for Bengal's climate.",
    image: {
      src: bengalHeritageImages.tant,
      alt: "Illustration of an ivory Bengal cotton saree with a red border",
      kind: "illustrative",
    },
    sources: [src.giSantipore, src.tourismSantipore, src.indiaInch, src.nadiaStudy],
  },
  {
    id: "nabadwip",
    name: "Nabadwip",
    district: "Nadia",
    country: "West Bengal, India",
    context: "west-bengal",
    lat: 23.4037,
    lng: 88.3659,
    belt: true,
    label: "right",
    specialty: "Jamdani in fine, around 100-count cotton, within a busy working handloom economy.",
    traditionIds: ["jamdani"],
    varieties: ["Jamdani sarees", "Everyday cotton sarees", "Lungis, gamchas and shirting"],
    fabrics: ["Fine cotton, around 100-count, for Jamdani", "Coarser cotton for everyday cloth"],
    techniques: "Discontinuous supplementary-weft Jamdani on handlooms, alongside plain weaving of everyday cloth.",
    history:
      "Weaving spread at Nabadwip after Independence, when weaving families from Pabna, Dhaka and Tangail in East Bengal settled here. Nabadwip is now one of Nadia's two handloom zones and is listed among the state's handloom clusters.",
    community: "Weaving families who came from East Bengal after 1947.",
    distinctive: "Fine-count Jamdani made within a working handloom economy that also supplies Bengal's everyday cloth.",
    sources: [src.nadiaThesis, src.nadiaStudy, src.wbClusters],
  },
  {
    id: "samudragarh",
    name: "Samudragarh",
    district: "Purba Bardhaman",
    locality: "Purbasthali I block",
    country: "West Bengal, India",
    context: "west-bengal",
    lat: 23.3488,
    lng: 88.3216,
    belt: true,
    label: "left",
    specialty: "Tangail and Jamdani weaving on the west bank of the Bhagirathi, facing Nabadwip.",
    traditionIds: ["tangail", "jamdani"],
    varieties: ["Tangail sarees", "Jamdani sarees"],
    fabrics: ["Cotton"],
    techniques: "Extra-weft figuring closely related to Jamdani.",
    history:
      "Samudragarh is one of the places where Tangail's Basak weavers settled after Partition. It lies within the Purba Bardhaman area covered by the 2024 “Tangail Saree of Bengal” GI.",
    community: "Basak weaving families with roots in the Tangail villages.",
    distinctive: "Faces Nabadwip across the Bhagirathi—part of the riverside chain of villages where the Tangail lineage took root in West Bengal.",
    image: {
      src: bengalHeritageImages.workshop,
      alt: "Illustration of handlooms in a village weaving workshop",
      kind: "illustrative",
    },
    sources: [src.fuliaStudy, src.expressTangail, src.giTangail, src.wbItems],
  },
  {
    id: "dhatrigram",
    name: "Dhatrigram",
    district: "Purba Bardhaman",
    locality: "Kalna I block",
    country: "West Bengal, India",
    context: "west-bengal",
    lat: 23.2956,
    lng: 88.3134,
    belt: true,
    label: "left",
    specialty: "A Kalna-subdivision weaving village for Tangail and Jamdani sarees.",
    traditionIds: ["tangail", "jamdani"],
    varieties: ["Tangail sarees", "Jamdani sarees"],
    fabrics: ["Cotton"],
    history:
      "Some of Tangail's migrant weavers settled at Dhatrigram, in the Kalna I block, after Partition, and Purba Bardhaman is one of the two districts covered by the 2024 “Tangail Saree of Bengal” GI.",
    community: "Weaving families of the Kalna subdivision, including descendants of Tangail's migrant weavers.",
    distinctive: "Shows how the Tangail tradition spread beyond Phulia into the villages of the Kalna subdivision.",
    image: {
      src: bengalHeritageImages.artisan,
      alt: "Illustration of a Bengali weaver at a handloom",
      kind: "illustrative",
      position: "center 30%",
    },
    sources: [src.fuliaStudy, src.giTangail, src.wbItems],
  },
  {
    id: "begampur",
    name: "Begampur",
    district: "Hooghly",
    locality: "Chanditala",
    country: "West Bengal, India",
    context: "west-bengal",
    lat: 22.7368,
    lng: 88.2518,
    belt: true,
    label: "right",
    specialty: "Begampur (Begumpuri) cotton sarees—light, crisp and boldly bordered; registered as a GI in 2026.",
    traditionIds: ["begumpuri", "tant"],
    varieties: ["Begampur cotton sarees, including wide-bordered matapar designs", "Cotton dhotis"],
    fabrics: ["Cotton"],
    techniques: "Lightweight, slightly translucent cotton; serrated borders and pallu butas are woven with extra-weft threads.",
    motifs: "Serrated edges, stripes, and in newer designs birds, animals and plants on the borders and pallu.",
    borderPallu: "Broad contrasting borders (mathapaar); the classic laal paar pairs a red border with an undyed cotton body.",
    colours: "White, black, red, orange, blue and purple, with the red-bordered laal paar the most common traditional variant.",
    history:
      "Cotton weaving around Begampur is traced by some accounts to the fourteenth century. A revival led by the Weavers' Service Centre, Kolkata, from 2010 focused on design development. The Begampur Cotton Handloom Saree was registered as a GI in 2026.",
    community: "Weavers of Begampur and adjoining Hooghly villages; the GI was filed by the Begampur Handloom Cluster Development Society.",
    distinctive: "A light, slightly translucent cotton made for heat, with borders that do the talking.",
    image: {
      src: "/images/products/begumpuri/noir-ruby-03.jpg",
      alt: "ACHRAA Begumpuri saree in noir with ruby stripes and a serrated pallu",
      kind: "collection",
      position: "center 40%",
    },
    sources: [src.giBegampur, src.impartBegampur, src.wbItems, src.indiaInch],
  },
  {
    id: "dhaniakhali",
    name: "Dhaniakhali",
    district: "Hooghly",
    country: "West Bengal, India",
    context: "west-bengal",
    lat: 22.9669,
    lng: 88.0906,
    belt: true,
    label: "left",
    specialty: "Compact cotton sarees with bold dobby borders; registered as a GI in 2012.",
    traditionIds: ["dhaniakhali", "tant"],
    varieties: ["Dhaniakhali cotton sarees"],
    fabrics: ["Cotton, 80s–100s count in warp and weft"],
    techniques:
      "Fly-shuttle pit looms with a barrel dobby (‘kat-kal’) for the border. A bamboo ‘sar’ reed is used, and hank yarn is sized with starches such as sago, arrowroot, rice, wheat and puffed paddy.",
    motifs: "Stripes and checks on the body; floral, geometric and temple motifs in the border.",
    borderPallu: "Broad ‘maatha paar’ or ‘beluari paar’ borders, often in two colours; the pallu carries the ‘khejur chhori’, a two-colour twisted weft that creates an arrow-like effect.",
    colours: "Originally natural grey or off-white grounds with red, black, purple, orange or green borders; dyed yarn arrived in 1942 and the palette has since widened.",
    history:
      "The saree took its present form in the twentieth century, when the barrel dobby carried the decorative borders of dhotis into saree weaving in the early 1940s. Production extends to Haripal, Rajbalhat, Dwarhata, Gurap and Antpur.",
    process: "Hank yarn is sized, warped and woven on fly-shuttle pit looms, the dobby lifting extra warp for the border pattern.",
    distinctive: "More picks than ends per inch—a measurable signature of its close, durable cloth.",
    sources: [src.giDhaniakhali, src.handloomDhaniakhali],
  },
  {
    id: "bishnupur",
    name: "Bishnupur",
    district: "Bankura",
    country: "West Bengal, India",
    context: "west-bengal",
    lat: 23.075,
    lng: 87.317,
    label: "right",
    specialty: "Baluchari—silk sarees with narrative pallus; registered as a GI in 2012.",
    traditionIds: ["baluchari", "silk"],
    varieties: ["Baluchari sarees: single-colour, meenakari (multicoloured) and swarnachari (gold- or silver-toned thread)"],
    fabrics: ["Mulberry silk", "Metallic thread for swarnachari"],
    techniques:
      "Jacquard weaving: the design is drawn on graph paper and punched into cards, which are laced in sequence and fixed to the jacquard to lift the warp for each figure. Older Baluchari pieces were woven on jala looms, a draw-loom system.",
    motifs: "Figurative panels—historically scenes of Nawabi life, later episodes from the Ramayana and Mahabharata—framed by floral and paisley ornament. Early pieces even recorded railways and steamboats.",
    borderPallu: "A wide pallu, often with a large central paisley panel surrounded by small rectangles of scenes; narrow floral borders.",
    colours: "Deep silk grounds; swarnachari, first woven around 1989–90 on black and white silks, now appears in many colours.",
    history:
      "Baluchari takes its name from Baluchar in Murshidabad district, where the Nawab Murshid Quli Khan settled weavers in the eighteenth century. After decline and floods the tradition moved to Bishnupur, where the artist Subho Thakur introduced master weaver Akshay Kumar Das to the jacquard in the twentieth century, enabling its revival.",
    process: "Card-punching, warping and jacquard weaving; a single saree can take from about two weeks to a month.",
    community: "Bishnupur's silk-weaving families; Bishnupur is today the largest producer of Baluchari sarees.",
    distinctive: "The Bengal saree whose pallu reads like a sequence of miniature paintings—woven, not painted or embroidered.",
    image: {
      src: bengalHeritageImages.baluchari,
      alt: "Illustration of a Baluchari silk pallu with woven narrative figures",
      kind: "illustrative",
    },
    sources: [src.giBaluchari, src.wbBaluchari, src.telegraphBaluchari, src.statesmanBaluchari],
  },
  {
    id: "murshidabad",
    name: "Murshidabad",
    locality: "Mirzapur, Raghunathganj I",
    district: "Murshidabad",
    country: "West Bengal, India",
    context: "west-bengal",
    lat: 24.4091,
    lng: 88.0679,
    label: "right",
    specialty: "Bengal's silk heartland: Garad and Korial, and the birthplace of Baluchari.",
    traditionIds: ["garad-korial", "silk", "baluchari"],
    varieties: ["Garad sarees", "Korial sarees", "Silk yardage and shirting"],
    fabrics: ["Mulberry silk—for Garad, a twisted silk warp with two- to three-ply Malda silk weft"],
    techniques: "Extra-warp and extra-weft designs at the border and pallu, woven on the loom.",
    motifs: "Red kalka (paisley) motifs scattered diagonally across the Garad ground.",
    borderPallu: "Garad has plain red borders on a natural ground; Korial shares the style with an intense, solid red border.",
    colours: "Undyed silk with red—a colour language of devotion associated with Durga Puja and ritual.",
    history:
      "Murshidabad was the seat of the Nawabs of Bengal; Murshid Quli Khan settled weavers from the Dhaka region at Baluchar on the Bhagirathi, where the Baluchari was born. Garad and Korial, woven at Mirzapur and nearby villages, were registered as GIs in 2024.",
    community: "Weavers of Mirzapur and Perapur in the Raghunathganj I and II blocks.",
    distinctive: "Undyed silk worn for worship: the ivory-and-red saree that marks Bengal's festive calendar.",
    note: "Garad and Korial are also woven at Gaganpur and Panchgechhia in Birbhum's Murarai blocks.",
    image: {
      src: bengalHeritageImages.garad,
      alt: "Illustration of an ivory silk saree with a red border",
      kind: "illustrative",
      position: "center 20%",
    },
    sources: [src.giGarad, src.giKorial, src.wbGarad, src.wbKorial, src.millenniumGi, src.telegraphBaluchari],
  },
  {
    id: "malda",
    name: "Malda",
    locality: "English Bazar",
    district: "Malda",
    country: "West Bengal, India",
    context: "west-bengal",
    lat: 25.0119,
    lng: 88.1433,
    label: "right",
    specialty: "West Bengal's principal centre for mulberry silk rearing.",
    traditionIds: ["silk"],
    varieties: ["Raw mulberry silk yarn", "Plain silk fabrics"],
    fabrics: ["Mulberry silk"],
    techniques: "Sericulture and reeling: silkworms are reared on mulberry and their cocoons reeled into raw silk.",
    history:
      "Malda, on the north bank of the Ganga, is described as today's most important centre for silk rearing in West Bengal. Its yarn feeds Bengal's looms—the state specifies Malda silk for the weft of the Garad saree.",
    distinctive: "Less a saree centre than the source of the thread: the first link in Bengal's silk chain.",
    sources: [src.indiaInch, src.wbSilk, src.wbGarad],
  },
  {
    id: "tantipara",
    name: "Tantipara",
    locality: "Rajnagar block",
    district: "Birbhum",
    country: "West Bengal, India",
    context: "west-bengal",
    lat: 23.9159,
    lng: 87.3694,
    label: "left",
    specialty: "Tussar silk weaving in a village whose name means the weavers' quarter.",
    traditionIds: ["tussar"],
    varieties: ["Tussar sarees and yardage", "Hand-printed tussar"],
    fabrics: ["Tussar (wild) silk"],
    techniques: "Handloom weaving of tussar; some weavers now pair it with natural dyes and hand printing.",
    colours: "Tussar's natural honey-gold, increasingly with natural dyes.",
    history:
      "Birbhum's 2011 District Census Handbook records silk and tussar cloth from Bakreswar, Tantipara and Illambazar. More recently, a community enterprise has worked with Tantipara's weavers to revive natural-dye tussar.",
    community: "Inter-generational tussar weaving families.",
    distinctive: "Wild silk's texture and gold, woven where weaving gave the village its name.",
    note: "Elsewhere in Birbhum: Garad and Korial at Gaganpur and Panchgechhia, and Kantha embroidery around Bolpur–Santiniketan—an embroidery tradition, not a weave.",
    image: {
      src: bengalHeritageImages.tussar,
      alt: "Illustration of the natural slub texture of tussar silk",
      kind: "illustrative",
    },
    sources: [src.birbhumCensus, src.civilTantipara, src.wbItems, src.giNakshiKantha],
  },
  {
    id: "coochbehar",
    name: "Cooch Behar",
    district: "Cooch Behar",
    country: "West Bengal, India",
    context: "west-bengal",
    lat: 26.3242,
    lng: 89.451,
    label: "right",
    specialty: "Rajbanshi cotton weaving of checks and stripes in north Bengal.",
    traditionIds: ["tangail"],
    varieties: ["Checked and striped saris woven by Rajbanshi weavers", "Tangail and fine cotton sarees", "Mulberry and muga silk mekhla chadar"],
    fabrics: ["Cotton", "Mulberry and muga silk"],
    techniques: "Simple pit looms for cotton saris; state handloom clusters at Dinhata and Tufanganj weave silk mekhla chadar.",
    motifs: "Checks and stripes.",
    history:
      "North Bengal's districts—Cooch Behar, Jalpaiguri, Malda and the Dinajpurs—hold a rich tradition of handloom cotton among their communities; Rajbanshi weavers make checked and striped saris on simple pit looms. The state lists Tangail and fine cotton sarees among Cooch Behar's products.",
    distinctive: "A northern, community-rooted textile culture, distinct from the Bhagirathi belt.",
    sources: [src.indiaInch, src.wbItems, src.wbSilk],
  },
  {
    id: "dhaka",
    name: "Dhaka",
    district: "Dhaka Division",
    country: "Bangladesh",
    context: "greater-bengal",
    lat: 23.7644,
    lng: 90.3889,
    label: "left",
    specialty: "The historic heart of Jamdani and of Dhakai muslin.",
    traditionIds: ["jamdani", "muslin"],
    varieties: ["Jamdani sarees", "Dhakai muslin (historic; under revival)"],
    fabrics: ["Sheer cotton; historic muslin used phuti karpas cotton from the Meghna's banks"],
    techniques: "Jamdani motifs are created directly on the loom using the discontinuous weft technique.",
    history:
      "UNESCO inscribed the traditional art of Jamdani weaving, practised around Dhaka, in 2013. Dhaka's muslin was famed in Mughal-era trade before collapsing in the colonial period; a government project begun in 2018 is reviving phuti karpas cotton and ultra-fine hand-spinning, and Dhakai Muslin became a Bangladesh GI in 2021.",
    community: "Weavers, spinners, dyers and loom-dressers form a closely knit community; Jamdani passes mainly from parents to children in home workshops.",
    distinctive: "The source of the Jamdani lineage that West Bengal's weavers continue today.",
    note: "Shown for historical context. Dhaka is in Bangladesh, and the atlas does not indicate ACHRAA sourcing from Bangladesh.",
    image: {
      src: bengalHeritageImages.muslin,
      alt: "Illustration of sheer muslin cloth draped over a loom beam",
      kind: "illustrative",
    },
    sources: [src.unescoJamdani, src.dailyStarMuslin],
  },
  {
    id: "tangail",
    name: "Tangail",
    district: "Tangail District",
    country: "Bangladesh",
    context: "greater-bengal",
    lat: 24.2644,
    lng: 89.9181,
    label: "right",
    specialty: "Origin of the Tangail saree and of the Basak weavers who carried it west.",
    traditionIds: ["tangail"],
    varieties: ["Tangail sarees"],
    fabrics: ["Fine cotton"],
    history:
      "In the late nineteenth century Basak weavers from Dhamrai and Chowhat near Dhaka settled in villages around Tangail at the invitation of local zamindars. After Partition in 1947, and again around 1971, many of their descendants migrated to West Bengal. Bangladesh registered Tangail Saree as a GI in 2024, the same year India registered “Tangail Saree of Bengal”.",
    distinctive: "One tradition, two homelands: the saree's name stayed in Tangail while many of its weavers settled in West Bengal.",
    note: "Shown for historical context. Tangail is in Bangladesh, and the atlas does not indicate ACHRAA sourcing from Bangladesh.",
    sources: [src.fuliaStudy, src.expressTangail, src.tangailBd],
  },
];

export function getAtlasTradition(id: string) {
  return atlasTraditions.find((tradition) => tradition.id === id);
}

export type WeavingDiagram = "loom" | "warp-weft" | "jamdani" | "tant" | "jacquard";

export interface WeavingTopic {
  id: string;
  number: string;
  title: string;
  paragraphs: string[];
  diagram?: WeavingDiagram;
  diagramCaption?: string;
  image?: { src: string; alt: string };
  sources?: AtlasSource[];
}

export const weavingIntro = {
  eyebrow: "Knowledge of the loom",
  title: "The Art of Bengal Weaving",
  subtitle: "How a handloom saree is made—from the first warp thread to the last pick of the pallu.",
};

export const weavingTopics: WeavingTopic[] = [
  {
    id: "handloom",
    number: "01",
    title: "How a traditional handloom works",
    paragraphs: [
      "A handloom holds a set of lengthwise threads—the warp—under tension between two beams. Treadles raise and lower alternate warp threads through heddles, opening a passage called the shed.",
      "The weaver passes the weft through the shed, then pulls the reed forward to beat it into place. In Bengal's pit looms the weaver sits at ground level with the treadles in a pit below; the fly shuttle, worked by a cord, sends the shuttle across without passing it by hand.",
    ],
    diagram: "loom",
    diagramCaption: "A pit loom in section: warp beam, heddles, reed and cloth beam.",
  },
  {
    id: "warp-weft",
    number: "02",
    title: "Warp and weft",
    paragraphs: [
      "Every woven cloth is an interlacing of warp and weft. In plain weave each weft thread passes over one warp and under the next, alternating row by row.",
      "The ratio between them shapes the cloth: Dhaniakhali is defined in part by having more weft picks than warp ends per inch, which gives it its close, durable hand.",
    ],
    diagram: "warp-weft",
    diagramCaption: "Plain weave: weft (horizontal) passing over and under the warp (vertical).",
    sources: [src.handloomDhaniakhali],
  },
  {
    id: "jamdani-technique",
    number: "03",
    title: "Handwoven Jamdani",
    paragraphs: [
      "Jamdani's motifs are created directly on the loom using the discontinuous weft technique. Alongside the ground weft, the weaver lays a separate thread into each motif only, turning it back at the motif's edge.",
      "Traditionally this is done with fine bamboo needles, with a paper pattern kept beneath the warp as a guide; motifs grow pick by pick as the ground cloth advances. It is time-consuming, labour-intensive work, often shared by two weavers at one loom.",
    ],
    diagram: "jamdani",
    diagramCaption: "Discontinuous supplementary weft: extra thread appears only within the motif.",
    sources: [src.unescoJamdani, src.indiaInch],
  },
  {
    id: "tant-technique",
    number: "04",
    title: "Traditional Tant weaving",
    paragraphs: [
      "Tant sarees are woven on fly-shuttle pit or frame looms. Borders are built with extra warp threads lifted by a dobby—at Shantipur the barrel dobby arrived around 1920–25—or, for larger designs, a jacquard.",
      "Each centre has its signature: the Nilambari's banded pallu at Shantipur, the two-colour ‘khejur chhori’ at Dhaniakhali, the serrated borders of Begampur.",
    ],
    diagram: "tant",
    diagramCaption: "Extra-warp border: additional warp threads floated to form the border pattern.",
    sources: [src.tourismSantipore, src.handloomDhaniakhali, src.impartBegampur],
  },
  {
    id: "baluchari-technique",
    number: "05",
    title: "How Baluchari narratives are made",
    paragraphs: [
      "A Baluchari scene begins on graph paper. Each square becomes an instruction punched into a card; thousands of cards are laced in sequence and mounted on the jacquard.",
      "As the weaver works, each card raises the hooks—and warp threads—needed for that pick, so figures, borders and frames appear in the silk line by line. Older Baluchar pieces were woven with the jala, a draw-loom system that the punched card later replaced.",
    ],
    diagram: "jacquard",
    diagramCaption: "Jacquard: a punched card selects which hooks—and warp threads—rise.",
    sources: [src.wbBaluchari, src.telegraphBaluchari],
  },
  {
    id: "preparation",
    number: "06",
    title: "Preparing cotton and silk",
    paragraphs: [
      "Yarn is prepared long before it reaches the loom. At Dhaniakhali, cotton hank yarn is sized with starches such as sago, arrowroot, rice, wheat and puffed paddy to strengthen it for weaving.",
      "Silk begins with sericulture: silkworms are reared on mulberry—Malda is the state's principal centre—and cocoons are reeled into raw silk. For Baluchari, the yarn is boiled in a soda and soap mixture to soften it, dyed and stretched by hand; for Garad, the state specifies a twisted silk warp and two- to three-ply Malda silk weft.",
    ],
    image: { src: bengalHeritageImages.tussar, alt: "Illustrative close-up of textured silk" },
    sources: [src.handloomDhaniakhali, src.indiaInch, src.statesmanBaluchari, src.wbGarad],
  },
  {
    id: "dyes",
    number: "07",
    title: "Natural and traditional dyes",
    paragraphs: [
      "Colour arrived in different ways at different centres. Dhaniakhali's original sarees were natural grey or off-white with red or black borders; dyed yarn was introduced in 1942.",
      "Garad and Korial keep a natural, undyed silk ground, with colour concentrated in the red border and motifs. Where natural dyes are documented today it is often as a revival—Tantipara's tussar weavers are one example.",
    ],
    image: { src: bengalHeritageImages.garad, alt: "Illustrative image of an undyed silk saree with a red border" },
    sources: [src.handloomDhaniakhali, src.wbGarad, src.civilTantipara],
  },
  {
    id: "time",
    number: "08",
    title: "Time, skill and craftsmanship",
    paragraphs: [
      "A handloom saree records hours of skilled attention. Jamdani is described by UNESCO as time-consuming and labour-intensive, and is often worked by two weavers at one loom; a Baluchari can take from about two weeks to a month.",
      "Behind every loom stands a wider circle of spinners, dyers, warpers, card-punchers and loom-dressers. Knowledge passes largely through families and neighbourhood workshops—which is why the survival of a weave depends on fair value for the people who make it.",
    ],
    image: { src: bengalHeritageImages.artisan, alt: "Illustrative image of a weaver at a handloom" },
    sources: [src.unescoJamdani, src.indiaInch, src.telegraphBaluchari],
  },
];

export interface AtlasGalleryItem {
  src: string;
  alt: string;
  category: string;
  caption: string;
  kind: "collection" | "illustrative";
  orientation: "portrait" | "landscape";
}

export const atlasGallery: AtlasGalleryItem[] = [
  { src: "/images/products/jamdani/emerald-bird-04.jpg", alt: "Emerald Jamdani pallu with rows of woven bird motifs", category: "Jamdani motifs", caption: "Bird motifs in rows across a Jamdani pallu.", kind: "collection", orientation: "portrait" },
  { src: "/images/products/jamdani/midnight-black-04.jpg", alt: "Black Jamdani saree with white butis and leaf motifs across the pallu", category: "Jamdani motifs", caption: "White butis and leaf motifs on a black ground.", kind: "collection", orientation: "portrait" },
  { src: bengalHeritageImages.tant, alt: "Ivory Bengal cotton saree with a red figured border", category: "Tant borders", caption: "A red figured border on an ivory cotton ground.", kind: "illustrative", orientation: "portrait" },
  { src: "/images/products/begumpuri/noir-ruby-03.jpg", alt: "Begumpuri saree with ruby stripes and serrated pallu bands", category: "Begumpuri patterns", caption: "Stripes and serrated bands across a Begumpuri pallu.", kind: "collection", orientation: "portrait" },
  { src: bengalHeritageImages.baluchari, alt: "Baluchari pallu with woven narrative figures in gold-toned thread", category: "Baluchari pallu", caption: "Narrative figures framed by woven floral borders.", kind: "illustrative", orientation: "landscape" },
  { src: "/images/products/jamdani/ivory-noir-03.jpg", alt: "Ivory Jamdani saree with a black border and leaf motifs on the pallu", category: "Jamdani motifs", caption: "Leaf motifs and geometric bands at the pallu.", kind: "collection", orientation: "portrait" },
  { src: bengalHeritageImages.garad, alt: "Ivory silk saree with a red patterned border", category: "Bengal silk", caption: "An ivory silk ground with a red border.", kind: "illustrative", orientation: "portrait" },
  { src: bengalHeritageImages.tussar, alt: "Macro view of textured tussar silk", category: "Bengal silk", caption: "The natural slub of tussar silk.", kind: "illustrative", orientation: "landscape" },
  { src: bengalHeritageImages.jamdaniWeaving, alt: "Hands inserting an extra-weft motif at a handloom", category: "Handloom process", caption: "Extra weft laid into a motif by hand.", kind: "illustrative", orientation: "portrait" },
  { src: "/images/products/begumpuri/olive-aurelia-04.jpg", alt: "Olive Begumpuri saree with a yellow check and patterned border", category: "Begumpuri patterns", caption: "Checks with a patterned border in olive and yellow.", kind: "collection", orientation: "portrait" },
  { src: bengalHeritageImages.workshop, alt: "Handloom workshop with wooden looms in a Bengal village", category: "Artisan craftsmanship", caption: "Wooden looms in a village workshop.", kind: "illustrative", orientation: "landscape" },
  { src: bengalHeritageImages.artisan, alt: "Weaver at work at a traditional handloom", category: "Artisan craftsmanship", caption: "Attention at the loom.", kind: "illustrative", orientation: "portrait" },
];

export const atlasGalleryNote =
  "“From the ACHRAA collection” marks photographs of sarees ACHRAA currently offers. Other images are illustrative editorial imagery: they do not depict named artisans or document a specific cluster.";
