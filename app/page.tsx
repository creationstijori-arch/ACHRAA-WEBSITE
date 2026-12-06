import { SiteShell } from "@/components/layout/SiteShell";
import { HeroCampaign } from "@/components/home/HeroCampaign";
import { FeaturedCollections } from "@/components/home/FeaturedCollections";
import { NewArrivals } from "@/components/home/NewArrivals";
import { BrandStory } from "@/components/home/BrandStory";
import { ShopByOccasion } from "@/components/home/ShopByOccasion";
import { SignatureCampaign } from "@/components/home/SignatureCampaign";
import { TrendingCarousel } from "@/components/home/TrendingCarousel";
import { CustomerExperience } from "@/components/home/CustomerExperience";
import { Newsletter } from "@/components/home/Newsletter";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Luxury Indian Sarees | Premium Banarasi, Bridal & Silk Collections",
  description:
    "Shop premium Banarasi, Kanjivaram, bridal and contemporary silk sarees online in India. ACHRAA delivers an editorial luxury fashion experience rooted in Indian craftsmanship.",
  path: "/",
  keywords: [
    "luxury saree brand India",
    "buy Banarasi sarees online",
    "bridal sarees online India",
  ],
});

export default function HomePage() {
  return (
    <SiteShell transparentHeader>
      <HeroCampaign />
      <FeaturedCollections />
      <NewArrivals />
      <BrandStory />
      <ShopByOccasion />
      <SignatureCampaign />
      <TrendingCarousel />
      <CustomerExperience />
      <Newsletter />
    </SiteShell>
  );
}
