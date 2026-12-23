/**
 * Editorial content for the About ACHRAA chapters.
 * Copy describes the house's vision and widely documented textile knowledge only —
 * no founding dates, artisan identities, partnerships or sourcing claims.
 */
import { campaignImages, editorialImages } from "@/data/image-assets";
import { bengalHeritageImages } from "@/data/heritage";

export type AboutChapterId = "story" | "craftsmanship" | "artisans" | "philosophy";

export type AboutChapter = {
  id: AboutChapterId;
  number: string;
  label: string;
  title: string;
  href: string;
  summary: string;
  image: string;
  imageAlt: string;
};

export const aboutChapters: AboutChapter[] = [
  {
    id: "story",
    number: "01",
    label: "Our Story",
    title: "The House of ACHRAA",
    href: "/about/story",
    summary:
      "The vision behind an Indian handloom house—and its ambition to present India's textile heritage on an international stage.",
    image: campaignImages.signature,
    imageAlt: "Model in a richly woven saree within an emerald palace courtyard",
  },
  {
    id: "craftsmanship",
    number: "02",
    label: "Our Craftsmanship",
    title: "The Art of the Weave",
    href: "/about/craftsmanship",
    summary:
      "Jamdani, Banarasi, Begumpuri and Kanjivaram—how India's great weaves are made, and how fabric differs from technique.",
    image: editorialImages.craftLoom,
    imageAlt: "Handloom with emerald, crimson and gold warp threads in warm light",
  },
  {
    id: "artisans",
    number: "03",
    label: "Our Artisans",
    title: "The Hands Behind the Heritage",
    href: "/about/artisans",
    summary:
      "The weaving communities, families and generations of knowledge that keep India's handlooms alive.",
    image: bengalHeritageImages.hero,
    imageAlt: "Weaver working at a traditional handloom in soft morning light",
  },
  {
    id: "philosophy",
    number: "04",
    label: "Our Philosophy",
    title: "The Meaning of Timeless Luxury",
    href: "/about/philosophy",
    summary:
      "Seven principles that guide the house—from quality over quantity to transparency in every description.",
    image: bengalHeritageImages.jamdaniMotif,
    imageAlt: "Close detail of fine floral motifs on translucent ivory cloth",
  },
];

export function getAboutChapter(id: AboutChapterId) {
  return aboutChapters.find((chapter) => chapter.id === id)!;
}

/* ---------- Our Story ---------- */

export const storyContent = {
  hero: {
    eyebrow: "Our Story",
    title: "The House of ACHRAA",
    subtitle: "Where India's looms meet the language of couture.",
    image: campaignImages.signature,
    imageAlt: "Model in a richly woven saree standing in an emerald palace courtyard",
  },
  opening:
    "ACHRAA begins with a conviction: that India's handloom textiles deserve to be seen, worn and cherished with the same reverence the world reserves for its great fashion houses.",
  sections: [
    {
      id: "vision",
      eyebrow: "The Vision",
      title: "A house for India's textile heritage",
      paragraphs: [
        "India holds one of the richest textile vocabularies in the world—a living archive of weaves, motifs and regional techniques refined over centuries. Too often, that archive is presented as a marketplace rather than as an art.",
        "ACHRAA was imagined as the opposite: a house where every saree is presented with space, light and context, so that the craft is understood before it is bought.",
      ],
      image: campaignImages.brandStory,
      imageAlt: "Woman at a handloom beside green and gold silk in a heritage interior",
    },
    {
      id: "international",
      eyebrow: "The Ambition",
      title: "Indian craft, on an international stage",
      paragraphs: [
        "Indian handloom belongs alongside the world's most admired luxury textiles. ACHRAA's ambition is to present it that way—to customers in India and to those who discover it from abroad.",
        "That is why the house is built for an international audience from the start: clear descriptions, considered photography, and shopping in the region and currency of each visitor.",
      ],
      image: campaignImages.hero03,
      imageAlt: "Saree presented in a contemporary palace courtyard",
    },
    {
      id: "journey",
      eyebrow: "The Journey",
      title: "Learning the looms, region by region",
      paragraphs: [
        "Every tradition has its own grammar. Jamdani patterns are built by hand, motif by motif, in the weave. Banarasi brocade layers silk and zari into dense ornament. Kanjivaram borders are interlocked with the body. Begumpuri cotton is known for its crisp hand and geometric borders.",
        "ACHRAA's work begins with learning that grammar—so that each piece can be described accurately, and each tradition honoured on its own terms.",
      ],
      image: editorialImages.craftRegions,
      imageAlt: "Folded silk sarees in jewel tones with gold woven borders on a carved table",
    },
    {
      id: "contemporary",
      eyebrow: "The Connection",
      title: "Heritage, worn in the present",
      paragraphs: [
        "Tradition is not a costume. The sarees that last are the ones that feel natural today—at a wedding, a festive evening or a quiet day of everyday elegance.",
        "ACHRAA presents traditional craftsmanship through a contemporary lens: restrained styling, timeless colour and an editorial eye, so that heritage feels as relevant now as it did for the generations before.",
      ],
      image: campaignImages.heritageJamdani,
      imageAlt: "Model in a soft handloom saree with woven floral motifs",
      portrait: true,
    },
  ],
  identity: {
    eyebrow: "The Identity",
    title: "What ACHRAA stands for",
    intro:
      "The name ACHRAA is the signature of the house—an identity built on three commitments that shape every collection, description and photograph.",
    pillars: [
      {
        title: "Heritage",
        text: "India's weaving traditions, presented with context and respect for their origins.",
      },
      {
        title: "Craft",
        text: "An eye for the loom—technique, structure and the hand of the maker.",
      },
      {
        title: "Elegance",
        text: "A restrained, timeless sensibility that lets the textile speak first.",
      },
    ],
  },
  approach: {
    eyebrow: "The ACHRAA Approach",
    title: "Four chapters of the house",
    steps: [
      {
        number: "I",
        title: "The Archive",
        text: "Studying India's weaving traditions—their techniques, motifs and regions—before presenting a single piece.",
      },
      {
        number: "II",
        title: "The Edit",
        text: "Curating sarees with care, and describing each one precisely: its weave, its fabric and its details.",
      },
      {
        number: "III",
        title: "The Atelier",
        text: "Presenting every piece with editorial photography and storytelling worthy of the craft behind it.",
      },
      {
        number: "IV",
        title: "The World",
        text: "Welcoming customers across India and abroad, with region-aware shopping and the ACHRAA Privilege programme.",
      },
    ],
  },
};

/* ---------- Our Craftsmanship ---------- */

export type CraftTradition = {
  id: string;
  number: string;
  name: string;
  region: string;
  tagline: string;
  paragraphs: string[];
  details: { label: string; value: string }[];
  image: string;
  imageAlt: string;
  secondaryImage?: string;
  secondaryAlt?: string;
  link?: { label: string; href: string };
};

export const craftContent = {
  hero: {
    eyebrow: "Our Craftsmanship",
    title: "The Art of the Weave",
    subtitle: "How India's great textile traditions are made—thread by thread.",
    image: editorialImages.craftLoom,
    imageAlt: "Handloom with emerald, crimson and gold warp threads in warm light",
  },
  intro:
    "A handloom saree is built, not printed. Its pattern, border and pallu are decided on the loom, one pass of the weft at a time. To understand a saree is to understand two things: what it is made of, and how it was woven.",
  distinction: {
    eyebrow: "Fabric & Weave",
    title: "Two questions describe every saree",
    fabric: {
      label: "Fabric",
      question: "What is it made of?",
      text: "Fabric composition describes the fibre itself—cotton, silk or a blend. It shapes how a saree feels, how it drapes and how it should be cared for.",
      examples: ["100% pure cotton", "Mulberry silk", "Silk–cotton blend"],
    },
    weave: {
      label: "Weave",
      question: "How was it made?",
      text: "A weave or technique describes how threads are arranged on the loom to create structure and pattern. It names a tradition, not a fibre.",
      examples: ["Jamdani", "Banarasi brocade", "Kanjivaram", "Begumpuri"],
    },
    example:
      "Jamdani is a weaving technique. Pure cotton is a fabric composition. A Jamdani saree in pure cotton is both—which is why every ACHRAA product page lists the weave and the fabric separately.",
  },
  traditions: [
    {
      id: "jamdani",
      number: "01",
      name: "Jamdani",
      region: "Bengal · West Bengal and Bangladesh",
      tagline: "Pattern woven into air",
      paragraphs: [
        "Jamdani is a supplementary-weft technique: as the ground cloth advances, the weaver inserts additional threads by hand to form each motif. The pattern is part of the cloth itself—not embroidered or printed on afterwards.",
        "Classically woven on fine cotton grounds, Jamdani is known for floating florals, small buti sprigs, paisley-like kalka forms and geometric lattices. UNESCO inscribed the traditional art of Jamdani weaving on its list of the Intangible Cultural Heritage of Humanity.",
      ],
      details: [
        { label: "Technique", value: "Discontinuous supplementary weft, inserted by hand" },
        { label: "Typical ground", value: "Fine cotton; also woven with silk or blends" },
        { label: "Signature", value: "Motifs that appear to float on a translucent ground" },
      ],
      image: bengalHeritageImages.jamdaniWeaving,
      imageAlt: "Hands inserting motif threads into a fine cotton warp on a handloom",
      secondaryImage: bengalHeritageImages.jamdaniMotif,
      secondaryAlt: "Close detail of fine floral motifs on translucent ivory cloth",
      link: { label: "Explore Jamdani Sarees", href: "/collections/jamdani" },
    },
    {
      id: "banarasi",
      number: "02",
      name: "Banarasi",
      region: "Varanasi · Uttar Pradesh",
      tagline: "Brocade in silk and zari",
      paragraphs: [
        "Banarasi weaving is renowned for brocade—patterning in which extra threads of silk and zari are woven into the cloth to build dense floral, foliate and paisley ornament across the body, border and pallu.",
        "Intricate pieces can take many days, sometimes weeks, on the loom depending on the density of the design. Banaras brocades and sarees are protected by a Geographical Indication.",
      ],
      details: [
        { label: "Technique", value: "Brocade — extra-weft patterning" },
        { label: "Typical fabric", value: "Silk, often with zari" },
        { label: "Signature", value: "Rich floral and foliate motifs, ornate borders and pallus" },
      ],
      image: campaignImages.heritageBanarasi,
      imageAlt: "Model in a Banarasi-style silk saree with gold brocade",
      secondaryImage: editorialImages.craftZari,
      secondaryAlt: "Close detail of gold metallic thread ornament on deep silk",
      link: { label: "Explore Banarasi Heritage", href: "/collections/banarasi-heritage" },
    },
    {
      id: "begumpuri",
      number: "03",
      name: "Begumpuri",
      region: "Begampur, Hooghly · West Bengal",
      tagline: "Crisp cotton, measured geometry",
      paragraphs: [
        "Begumpuri is a Bengal cotton handloom tradition associated with Begampur in Hooghly district. Its sarees are recognised by a crisp, lightweight hand and a disciplined visual language of stripes, checks and contrasting borders.",
        "Breathable and practical, Begumpuri has long been worn for everyday elegance and festive occasions alike—a reminder that refinement in Indian textiles is often found in restraint.",
      ],
      details: [
        { label: "Technique", value: "Bengal cotton handloom" },
        { label: "Typical fabric", value: "Cotton" },
        { label: "Signature", value: "Checks and stripes, geometric borders, a crisp hand" },
      ],
      image: "/images/products/begumpuri/noir-ruby-03.jpg",
      imageAlt: "Begumpuri saree with ruby checks, a geometric border and a tasselled pallu",
      secondaryImage: "/images/products/begumpuri/olive-aurelia-04.jpg",
      secondaryAlt: "Olive Begumpuri saree with golden checks and a geometric border",
      link: { label: "Explore Begumpuri Sarees", href: "/collections/begumpuri-sarees" },
    },
    {
      id: "kanjivaram",
      number: "04",
      name: "Kanjivaram",
      region: "Kanchipuram · Tamil Nadu",
      tagline: "Temple borders, interlocked in silk",
      paragraphs: [
        "Kanjivaram sarees are woven from mulberry silk and are celebrated for their weight, lustre and bold contrasting borders and pallus, often with temple-inspired motifs and zari.",
        "In the traditional korvai technique, a border of a different colour is interlocked with the body during weaving, so that the two meet seamlessly. Kanchipuram silk sarees are protected by a Geographical Indication.",
      ],
      details: [
        { label: "Technique", value: "Korvai — interlocked contrasting borders" },
        { label: "Typical fabric", value: "Mulberry silk, often with zari" },
        { label: "Signature", value: "Temple borders, contrasting pallus, substantial drape" },
      ],
      image: campaignImages.heritageKanjivaram,
      imageAlt: "Model in a Kanjivaram-style silk saree with a contrasting temple border",
      secondaryImage: campaignImages.navSilk,
      secondaryAlt: "Silk saree with a broad green and gold border against temple pillars",
      link: { label: "Explore Royal Kanjivaram", href: "/collections/royal-kanjivaram" },
    },
  ] satisfies CraftTradition[],
  otherTraditions: {
    eyebrow: "Further traditions",
    title: "A wider vocabulary of the loom",
    items: [
      {
        name: "Tant",
        region: "Nadia · West Bengal",
        text: "Lightweight Bengal cotton handloom from weaving towns such as Santipur and Phulia, known for crisp borders and a breathable drape.",
        href: "/heritage#tant",
      },
      {
        name: "Baluchari",
        region: "Bishnupur · West Bengal",
        text: "A silk tradition whose pallus carry woven narrative scenes, associated with Baluchar in Murshidabad and later Bishnupur.",
        href: "/heritage#baluchari",
      },
      {
        name: "Chanderi",
        region: "Chanderi · Madhya Pradesh",
        text: "Sheer, lightweight cloth woven in silk, cotton or blends, often with fine zari borders and small butis.",
        href: "/shop/fabric/chanderi",
      },
      {
        name: "Tussar",
        region: "Eastern India",
        text: "A wild silk prized for its natural golden tone, textured slub and matte-luminous sheen.",
        href: "/heritage#tussar",
      },
    ],
  },
  anatomy: {
    eyebrow: "Reading a saree",
    title: "Motifs, borders, pallus and zari",
    image: bengalHeritageImages.motifs,
    imageAlt: "Traditional motifs—lotus, fish, peacock, paisley and vine—in gold and emerald",
    items: [
      {
        term: "Body",
        text: "The main field of the saree. It may be plain, checked, striped or scattered with small motifs.",
      },
      {
        term: "Border",
        text: "The woven edges that frame the length of the saree—often in a contrasting colour or a denser pattern.",
      },
      {
        term: "Pallu",
        text: "The decorative end that falls over the shoulder, where a weaver's most elaborate work is usually found.",
      },
      {
        term: "Motifs",
        text: "Recurring forms such as buti (small sprigs), kalka (paisley-like shapes), florals, vines and geometric lattices.",
      },
      {
        term: "Zari",
        text: "Metallic thread. When woven, it forms part of the cloth's structure; when embroidered, it is applied after weaving.",
      },
    ],
  },
};

/* ---------- Our Artisans ---------- */

export const artisanContent = {
  hero: {
    eyebrow: "Our Artisans",
    title: "The Hands Behind the Heritage",
    subtitle: "Every handloom saree carries the time, patience and skill of the people who weave it.",
    image: bengalHeritageImages.hero,
    imageAlt: "Weaver working at a traditional handloom in soft morning light",
  },
  intro: [
    "Behind every handloom saree is a weaver—and behind every weaver, a community. India's textile heritage survives not in museums alone, but in homes, workshops and weaving towns where looms are still worked by hand.",
    "Handloom weaving is slow knowledge. It is learned by watching, practising and correcting, often within families, over years rather than weeks.",
  ],
  chapters: [
    {
      id: "communities",
      eyebrow: "Weaving communities",
      title: "Where the craft lives",
      text: "Traditional weaving is rooted in place. Clusters of families and neighbourhood workshops share looms, skills and design vocabularies, and the identity of a tradition is often inseparable from the community that keeps it.",
      image: bengalHeritageImages.workshop,
      imageAlt: "Village handloom workshop with wooden looms and skeins of yarn",
    },
    {
      id: "generations",
      eyebrow: "Generations",
      title: "Knowledge passed from hand to hand",
      text: "Reading a design, setting a warp and keeping an even tension are skills transmitted through practice—from parent to child, and from master to apprentice. Much of this knowledge has never been written down.",
      image: bengalHeritageImages.jamdaniWeaving,
      imageAlt: "Weathered hands inserting motif threads into a fine warp",
    },
    {
      id: "masters",
      eyebrow: "Master weavers",
      title: "Mastery measured in patience",
      text: "In many weaving traditions, a master weaver is recognised for the complexity of design they can carry on the loom and the evenness of their cloth. Their work sets the standard that younger weavers learn towards.",
      image: bengalHeritageImages.artisan,
      imageAlt: "Weaver concentrating at a handloom with green and ivory threads",
    },
  ],
  process: {
    eyebrow: "From yarn to drape",
    title: "The making of a handloom saree",
    intro:
      "Steps vary between traditions and regions, but most handloom sarees pass through the same essential stages.",
    steps: [
      {
        title: "Preparing the yarn",
        text: "Yarn is cleaned, sometimes dyed, and wound onto bobbins and spools ready for the loom.",
      },
      {
        title: "Warping",
        text: "Hundreds or thousands of lengthwise threads are measured and arranged in order to form the warp.",
      },
      {
        title: "Dressing the loom",
        text: "Each warp thread is drawn through the heddles and reed—a painstaking task that sets the structure of the cloth.",
      },
      {
        title: "Setting the design",
        text: "Patterns are prepared by hand or with a pattern mechanism, depending on the tradition and complexity of ornament.",
      },
      {
        title: "Weaving",
        text: "Pass by pass, the weft is woven through the warp. Motifs, borders and the pallu are built as the cloth grows.",
      },
      {
        title: "Finishing",
        text: "The finished saree is inspected, its ends finished—sometimes with knotted tassels—and gently prepared for wear.",
      },
    ],
  },
  interlude: {
    quote: "A handloom saree records every hour of its making—in the evenness of its weave and the precision of its pattern.",
    image: campaignImages.brandSecondary,
    imageAlt: "Weathered hands working golden threads at a wooden handloom",
  },
  respect: {
    eyebrow: "Our respect for the craft",
    title: "How ACHRAA honours the hands behind each saree",
    commitments: [
      {
        title: "Accuracy",
        text: "We describe each saree's weave and fabric precisely, and avoid claims we cannot verify.",
      },
      {
        title: "Credit",
        text: "When ACHRAA names a weaver, family or weaving cluster, it will be with verified information and their consent.",
      },
      {
        title: "Presentation",
        text: "We present handwork with the care, context and photography that craft of this kind deserves.",
      },
    ],
  },
  imageNote: "Photography on this page is illustrative editorial imagery and does not depict named ACHRAA artisans.",
};

/* ---------- Our Philosophy ---------- */

export const philosophyContent = {
  hero: {
    eyebrow: "Our Philosophy",
    title: "The Meaning of Timeless Luxury",
    statement: "Luxury, for ACHRAA, is not excess. It is attention—to craft, to truth and to the woman who wears it.",
  },
  principles: [
    {
      number: "01",
      title: "Heritage, with a contemporary eye",
      text: "We honour India's weaving traditions as living crafts—presented for how women dress and live today, not preserved behind glass.",
    },
    {
      number: "02",
      title: "Quality over quantity",
      text: "A considered edit of pieces chosen to be worn for years, rather than an endless catalogue chosen to be replaced.",
    },
    {
      number: "03",
      title: "Authenticity and transparency",
      text: "Weave and fabric are named separately and precisely. If something cannot be verified, we do not claim it.",
    },
    {
      number: "04",
      title: "Respect for craftsmanship",
      text: "Handwork is slow by nature. We present it with the time, space and context it deserves.",
    },
    {
      number: "05",
      title: "Timeless over temporary",
      text: "Colour, proportion and ornament that outlast a season—sarees meant to become heirlooms.",
    },
    {
      number: "06",
      title: "Thoughtful luxury",
      text: "Care in every detail of the experience, from description and photography to the moment a saree arrives.",
    },
    {
      number: "07",
      title: "Celebrating Indian textiles",
      text: "Every piece is an invitation to discover the regions, techniques and stories of India's textile heritage.",
    },
  ],
  interlude: {
    quote: "A saree woven by hand is never only a garment. It is time, made visible.",
    image: bengalHeritageImages.jamdaniMotif,
    imageAlt: "Close detail of fine floral motifs on translucent ivory cloth",
  },
};
