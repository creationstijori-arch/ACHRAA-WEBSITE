import { SiteShell } from "@/components/layout/SiteShell";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { faqItems } from "@/data/campaigns";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "FAQ | Choosing Luxury Sarees in India",
  description:
    "Answers about Banarasi sarees, Kanjivaram silk, bridal saree selection, festive styling and shopping premium sarees online in India.",
  path: "/faq",
});

export default function FaqPage() {
  return (
    <SiteShell>
      <div className="container-narrow py-10 md:py-14">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "FAQ" }]} />
        <h1 className="font-display text-4xl md:text-5xl">Frequently Asked Questions</h1>
        <p className="mt-4 text-muted">
          Helpful guidance for choosing premium Banarasi, bridal and festive sarees online.
        </p>
        <div className="mt-10 space-y-4">
          {faqItems.map((item) => (
            <details key={item.question} className="border border-charcoal/10 bg-beige/20 p-5">
              <summary className="cursor-pointer font-medium">{item.question}</summary>
              <p className="mt-3 text-sm leading-relaxed text-muted">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </SiteShell>
  );
}
