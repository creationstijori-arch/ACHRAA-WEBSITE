import Image from "next/image";
import { SiteShell } from "@/components/layout/SiteShell";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { brandStory, faqItems } from "@/data/campaigns";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "About ACHRAA | Royal Indian Luxury Saree House",
  description:
    "ACHRAA is a royal Indian luxury saree house celebrating Banarasi, Kanjivaram and heritage silk craftsmanship through an international editorial experience.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <SiteShell>
      <div className="container-luxury py-10 md:py-14">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "About Us" }]} />
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="text-[11px] tracking-[0.24em] uppercase text-gold">Our House</p>
            <h1 className="mt-4 font-display text-4xl md:text-6xl text-balance">
              {brandStory.heading}
            </h1>
            <div className="ornament-rule mt-6 justify-start">
              <span className="ornament-diamond" />
            </div>
            <div className="mt-6 space-y-4 text-sm leading-relaxed text-muted md:text-base">
              {brandStory.paragraphs.map((p) => (
                <p key={p.slice(0, 20)}>{p}</p>
              ))}
            </div>
          </div>
          <div className="relative aspect-[4/5] overflow-hidden bg-beige arch-frame">
            <Image
              src={brandStory.image}
              alt="Silk loom craftsmanship at ACHRAA"
              fill
              preload
              className="object-cover"
              sizes="(max-width:1024px) 100vw, 50vw"
            />
          </div>
        </div>

        <section className="mt-20">
          <h2 className="font-display text-3xl md:text-4xl">Frequently Asked Questions</h2>
          <div className="mt-8 space-y-4">
            {faqItems.map((item) => (
              <details key={item.question} className="border border-charcoal/10 bg-beige/20 p-5">
                <summary className="cursor-pointer font-medium">{item.question}</summary>
                <p className="mt-3 text-sm leading-relaxed text-muted">{item.answer}</p>
              </details>
            ))}
          </div>
        </section>
      </div>
    </SiteShell>
  );
}
