import { SiteShell } from "@/components/layout/SiteShell";
import { HeritageExperience } from "@/components/heritage/HeritageExperience";
import { createMetadata } from "@/lib/seo";
import { SITE } from "@/lib/utils";

const heritageMeta = createMetadata({
  title: "Bengal Textile Heritage",
  description:
    "Discover the textile heritage of Bengal—Jamdani, Tant, Baluchari, Garad and Korial, Tussar silk, muslin history, Kantha embroidery, traditional motifs and regional weaving centres—presented by ACHRAA.",
  path: "/heritage",
  keywords: [
    "Bengal textile heritage",
    "Jamdani saree history",
    "Tant saree",
    "Baluchari saree",
    "Garad Korial",
    "Kantha embroidery",
    "Bengal handloom",
    "Dhaka muslin",
  ],
  image: `${SITE.url}/images/heritage/bengal/bengal-hero-loom.jpg`,
});

export const metadata = {
  ...heritageMeta,
  title: {
    absolute: `Bengal Textile Heritage | ${SITE.name}`,
  },
};

export default function HeritagePage() {
  return (
    <SiteShell>
      <HeritageExperience />
    </SiteShell>
  );
}
