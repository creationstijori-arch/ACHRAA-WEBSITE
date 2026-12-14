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
import { HomeScrollMode } from "@/components/cinematic/HomeScrollMode";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "The Art of Indian Heritage | Royal Luxury Sarees",
  description:
    "ACHRAA is an Indian luxury fashion house presenting Banarasi, Kanjivaram, bridal and contemporary heirloom silks through cinematic royal storytelling.",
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
      <HomeScrollMode />
      {/* 01 Hero — pinned campaign + camera zoom-out */}
      <HeroCampaign />
      {/* 02 Brand story — pinned editorial storytelling */}
      <WorldOfAchraa />
      {/* 03 Heritage — scroll-linked reveal (no pin) */}
      <ShopByHeritage />
      {/* 04 Signature / Banarasi — pinned image storytelling */}
      <SignatureCampaign />
      {/* 05 New Arrivals — header reveal only; product cards stay still */}
      <NewArrivals />
      <Craftsmanship />
      <ShopByOccasion />
      {/* 06 Bridal — signature shutter pin */}
      <RoyalCampaign />
      <TrendingCarousel />
      {/* 07 Privilege — refined scroll reveal */}
      <PrivilegePromo />
      <CustomerExperience />
      {/* 08 Footer — uninterrupted */}
      <Newsletter />
    </SiteShell>
  );
}
