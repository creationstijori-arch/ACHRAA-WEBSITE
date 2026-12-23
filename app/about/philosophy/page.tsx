import Image from "next/image";
import { SiteShell } from "@/components/layout/SiteShell";
import { AboutChapterNav, AboutNextChapter } from "@/components/about/AboutChapterNav";
import { SignatureClosing } from "@/components/about/SignatureClosing";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Reveal } from "@/components/ui/Reveal";
import { philosophyContent } from "@/data/about";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Our Philosophy | ACHRAA",
  description:
    "The meaning of timeless luxury at ACHRAA—heritage with a contemporary eye, quality over quantity, transparency, and respect for India's textile craft.",
  path: "/about/philosophy",
});

type Principle = (typeof philosophyContent.principles)[number];

function PrincipleList({ items }: { items: Principle[] }) {
  return (
    <ol className="container-luxury">
      {items.map((principle) => (
        <li key={principle.number} className="border-t border-gold/30 last:border-b">
          <Reveal className="grid gap-4 py-12 md:grid-cols-12 md:gap-8 md:py-16">
            <p className="font-display text-2xl italic lining-nums text-gold md:col-span-2 md:text-3xl">{principle.number}</p>
            <h2 className="font-display text-[clamp(2rem,1.3rem+2.6vw,4rem)] leading-[1.05] text-emerald md:col-span-6">
              {principle.title}
            </h2>
            <p className="text-[15px] leading-[1.85] text-espresso/80 md:col-span-4 md:pt-3">{principle.text}</p>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}

export default function PhilosophyPage() {
  const { hero, principles, interlude } = philosophyContent;

  return (
    <SiteShell>
      <section className="relative overflow-hidden bg-emerald text-ivory">
        <div className="jaali-pattern pointer-events-none absolute inset-0 opacity-[0.1]" aria-hidden />
        <div className="container-luxury relative flex min-h-[72svh] flex-col justify-between pb-16 pt-8 md:min-h-[80vh] md:pb-24 md:pt-10">
          <Breadcrumbs
            tone="dark"
            items={[
              { label: "Home", href: "/" },
              { label: "About ACHRAA", href: "/about" },
              { label: hero.eyebrow },
            ]}
          />
          <div className="max-w-5xl">
            <p className="section-number">{hero.eyebrow} · A manifesto</p>
            <h1 className="mt-6 font-display text-[clamp(3rem,1.6rem+5.6vw,7.5rem)] leading-[0.98] text-ivory">
              {hero.title}
            </h1>
            <div className="mt-10 h-px w-20 bg-gold/80" aria-hidden />
            <p className="mt-8 max-w-3xl font-display text-xl italic leading-snug text-champagne md:text-[1.75rem]">
              {hero.statement}
            </p>
          </div>
        </div>
      </section>
      <AboutChapterNav current="philosophy" />

      <section aria-label="Principles" className="bg-ivory pt-20 md:pt-28">
        <PrincipleList items={principles.slice(0, 4)} />
      </section>

      <section aria-label="Interlude" className="mt-20 bg-emerald text-ivory md:mt-28">
        <div className="container-luxury grid items-center gap-10 py-20 md:grid-cols-12 md:py-28">
          <Reveal className="md:col-span-7">
            <blockquote className="font-display text-[clamp(2rem,1.3rem+2.8vw,4.25rem)] italic leading-[1.12] text-ivory">
              {interlude.quote}
            </blockquote>
            <div className="mt-8 h-px w-16 bg-gold/80" aria-hidden />
          </Reveal>
          <Reveal className="achraa-reveal--image md:col-span-4 md:col-start-9">
            <div className="relative aspect-[4/5] overflow-hidden border border-gold/30 bg-forest">
              <Image src={interlude.image} alt={interlude.imageAlt} fill className="object-cover" sizes="(max-width: 768px) 100vw, 30vw" />
            </div>
          </Reveal>
        </div>
      </section>

      <section aria-label="Principles, continued" className="bg-ivory pb-8 pt-20 md:pt-28">
        <PrincipleList items={principles.slice(4)} />
      </section>

      <AboutNextChapter current="philosophy" />
      <SignatureClosing />
    </SiteShell>
  );
}
