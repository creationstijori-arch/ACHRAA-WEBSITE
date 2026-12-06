import { SiteShell } from "@/components/layout/SiteShell";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Terms & Conditions",
  description: "Terms and conditions for shopping the ACHRAA luxury saree experience.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <SiteShell>
      <div className="container-narrow py-10 md:py-14">
        <Breadcrumbs
          items={[{ label: "Home", href: "/" }, { label: "Terms & Conditions" }]}
        />
        <h1 className="font-display text-4xl md:text-5xl">Terms & Conditions</h1>
        <div className="mt-8 space-y-4 text-sm leading-relaxed text-muted md:text-base">
          <p>
            By browsing ACHRAA you agree to use the website for personal, non-commercial
            discovery of our luxury saree collections.
          </p>
          <p>
            Product imagery, descriptions and pricing in this Phase 1 frontend are for
            demonstration and may evolve before production commerce launch.
          </p>
          <p>
            All brand trademarks, design systems and original content remain the property of
            ACHRAA.
          </p>
        </div>
      </div>
    </SiteShell>
  );
}
