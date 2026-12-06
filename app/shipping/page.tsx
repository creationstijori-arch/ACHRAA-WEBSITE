import { SiteShell } from "@/components/layout/SiteShell";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Shipping Policy",
  description: "ACHRAA shipping policy for premium saree deliveries across India.",
  path: "/shipping",
});

export default function ShippingPage() {
  return (
    <SiteShell>
      <Policy
        title="Shipping Policy"
        body={[
          "ACHRAA ships luxury sarees across India with secure packaging designed to protect silk, zari and embellishment.",
          "Standard delivery typically takes 3–6 business days depending on your PIN code. Metro cities often receive faster dispatch.",
          "Complimentary shipping is offered on eligible orders above ₹7,999. Cash on Delivery may be available on select PIN codes.",
          "You will receive tracking details once your order leaves our atelier.",
        ]}
      />
    </SiteShell>
  );
}

function Policy({ title, body }: { title: string; body: string[] }) {
  return (
    <div className="container-narrow py-10 md:py-14">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: title }]} />
      <h1 className="font-display text-4xl md:text-5xl">{title}</h1>
      <div className="mt-8 space-y-4 text-sm leading-relaxed text-muted md:text-base">
        {body.map((paragraph) => (
          <p key={paragraph.slice(0, 24)}>{paragraph}</p>
        ))}
      </div>
    </div>
  );
}
