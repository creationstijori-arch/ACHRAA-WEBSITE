import { SiteShell } from "@/components/layout/SiteShell";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Returns & Exchange",
  description: "ACHRAA returns and exchange policy for unused luxury sarees.",
  path: "/returns",
});

export default function ReturnsPage() {
  return (
    <SiteShell>
      <div className="container-narrow py-10 md:py-14">
        <Breadcrumbs
          items={[{ label: "Home", href: "/" }, { label: "Returns & Exchange" }]}
        />
        <h1 className="font-display text-4xl md:text-5xl">Returns & Exchange</h1>
        <div className="mt-8 space-y-4 text-sm leading-relaxed text-muted md:text-base">
          <p>
            We offer an easy 7-day exchange on unused sarees returned with original tags and
            packaging in saleable condition.
          </p>
          <p>
            Customised bridal commissions, altered blouses and products showing signs of wear
            are not eligible for exchange.
          </p>
          <p>
            To begin an exchange, contact our concierge with your order number and product
            details. Refund workflows will be connected in a later commerce phase.
          </p>
        </div>
      </div>
    </SiteShell>
  );
}
