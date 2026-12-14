/**
 * ACHRAA centralized visual asset map (v2 — cache-busting filenames).
 * All paths point to real local JPEGs under public/images/.
 */

export const campaignImages = {
  hero01: "/images/campaign/hero-banarasi-palace-v2.jpg",
  hero02: "/images/campaign/hero-bridal-night-v2.jpg",
  hero03: "/images/campaign/hero-contemporary-court-v2.jpg",
  signature: "/images/campaign/signature-emerald-court-v2.jpg",
  bridal: "/images/bridal/bridal-palace-editorial-v2.jpg",
  brandStory: "/images/campaign/brand-story-heritage-v2.jpg",
  brandSecondary: "/images/models/artisan-weaving-portrait-v2.jpg",
  heritageBanarasi: "/images/heritage/banarasi-model-v2.jpg",
  heritageKanjivaram: "/images/heritage/kanjivaram-model-v2.jpg",
  heritageBengal: "/images/heritage/bengal-handloom-model-v2.jpg",
  heritageJamdani: "/images/heritage/jamdani-model-v2.jpg",
  heritageChanderi: "/images/heritage/chanderi-model-v2.jpg",
  heritageContemporary: "/images/heritage/contemporary-model-v2.jpg",
  collectionBanarasi: "/images/collections/banarasi-banner-v2.jpg",
  collectionBridal: "/images/bridal/bridal-collection-banner-v2.jpg",
  collectionKanjivaram: "/images/collections/kanjivaram-banner-v2.jpg",
  collectionContemporary: "/images/collections/contemporary-banner-v2.jpg",
  collectionFestive: "/images/collections/festive-banner-v2.jpg",
  collectionDesigner: "/images/collections/designer-banner-v2.jpg",
  collectionNew: "/images/collections/new-arrivals-banner-v2.jpg",
  collectionSignature: "/images/collections/signature-banner-v2.jpg",
  navSeason: "/images/models/nav-season-v2.jpg",
  navSignature: "/images/models/nav-signature-v2.jpg",
  navSilk: "/images/models/nav-silk-v2.jpg",
  navWedding: "/images/models/nav-wedding-v2.jpg",
  navBridal: "/images/models/nav-bridal-v2.jpg",
  navReception: "/images/models/nav-reception-v2.jpg",
} as const;

export const editorialImages = {
  craftLoom: "/images/campaign/craft-loom-v2.jpg",
  craftZari: "/images/campaign/craft-zari-v2.jpg",
  craftRegions: "/images/campaign/craft-regions-v2.jpg",
} as const;

export const requiredCampaignFiles = [
  ...Object.values(campaignImages).map((p) => p.replace(/^\/images\//, "")),
  ...Object.values(editorialImages).map((p) => p.replace(/^\/images\//, "")),
] as const;
