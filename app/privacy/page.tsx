import { SiteShell } from "@/components/layout/SiteShell";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Privacy Policy",
  description: "How ACHRAA handles customer information for its luxury saree boutique.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <SiteShell>
      <div className="container-narrow py-10 md:py-14">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]} />
        <h1 className="font-display text-4xl md:text-5xl">Privacy Policy</h1>
        <div className="mt-8 space-y-4 text-sm leading-relaxed text-muted md:text-base">
          <p>
            ACHRAA respects your privacy. Contact details shared through newsletter, account
            or checkout forms are used to respond to enquiries and improve our service.
          </p>
          <p>
            This Phase 1 experience stores cart and wishlist preferences locally in your
            browser. No payment data is processed through a live gateway.
          </p>
          <p>
            For privacy questions, write to atelier@achraa.com.
          </p>
        </div>
      </div>
    </SiteShell>
  );
}
