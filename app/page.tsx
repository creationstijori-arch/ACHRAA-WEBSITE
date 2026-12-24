import { SiteShell } from "@/components/layout/SiteShell";
import { HeroCampaign } from "@/components/home/HeroCampaign";
import { WorldOfAchraa } from "@/components/home/WorldOfAchraa";
import { ShopByHeritage } from "@/components/home/ShopByHeritage";
import { SignatureCampaign } from "@/components/home/SignatureCampaign";
import { NewArrivals } from "@/components/home/NewArrivals";
import { Craftsmanship } from "@/components/home/Craftsmanship";
import { ShopByOccasion } from "@/components/home/ShopByOccasion";
import { RoyalCampaign } from "@/components/home/RoyalCampaign";
import { TrendingCarousel } from "@/components/home/TrendingCarousel";
import { CustomerExperience } from "@/components/home/CustomerExperience";
import { PrivilegePromo } from "@/components/membership/PrivilegePromo";
import { Newsletter } from "@/components/home/Newsletter";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "The Art of Indian Heritage | Royal Luxury Sarees",
  description:
    "ACHRAA is an Indian luxury fashion house presenting Bengal handloom—Jamdani and Begumpuri sarees—through cinematic royal storytelling, with Banarasi, Kanjivaram and more regional weaves coming soon.",
  path: "/",
  keywords: [
    "luxury saree brand India",
    "buy Banarasi sarees online",
    "bridal sarees online India",
    "royal Indian fashion",
    "Indian heritage sarees",
  ],
});

export default function HomePage() {
  return (
    <SiteShell transparentHeader>
      <HeroCampaign />
      <WorldOfAchraa />
      <ShopByHeritage />
      <SignatureCampaign />
      <NewArrivals />
      <Craftsmanship />
      <ShopByOccasion />
      <RoyalCampaign />
      <TrendingCarousel />
      <PrivilegePromo />
      <CustomerExperience />
      <Newsletter />
    </SiteShell>
  );
}
