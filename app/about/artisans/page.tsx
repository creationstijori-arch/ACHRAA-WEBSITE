import Image from "next/image";
import { SiteShell } from "@/components/layout/SiteShell";
import { AboutHero } from "@/components/about/AboutHero";
import { AboutChapterNav, AboutNextChapter } from "@/components/about/AboutChapterNav";
import { SignatureClosing } from "@/components/about/SignatureClosing";
import { Reveal } from "@/components/ui/Reveal";
import { artisanContent } from "@/data/about";
import { createMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const metadata = createMetadata({
  title: "Our Artisans | ACHRAA",
  description:
    "The weaving communities, families and generations of knowledge behind India's handloom sarees—and how ACHRAA honours the hands behind each piece.",
  path: "/about/artisans",
  image: artisanContent.hero.image,
});

export default function ArtisansPage() {
  const { hero, intro, chapters, process, interlude, respect, imageNote } = artisanContent;
  const [lead, ...pair] = chapters;

  return (
    <SiteShell>
      <AboutHero {...hero} imagePosition="center 35%" />
      <AboutChapterNav current="artisans" />

      <section className="bg-ivory section-y">
        <div className="container-luxury grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <p className="section-number">The people of the loom</p>
            <p className="mt-6 font-display text-[clamp(1.75rem,1.2rem+2.2vw,3.25rem)] leading-[1.25] text-emerald">
              {intro[0]}
            </p>
          </Reveal>
          <Reveal className="lg:col-span-4 lg:col-start-9 lg:self-end">
            <div className="h-px w-14 bg-gold/70" aria-hidden />
            <p className="mt-6 text-[15px] leading-[1.85] text-espresso/80">{intro[1]}</p>
          </Reveal>
        </div>
      </section>

      {/* Documentary chapters */}
      <section aria-labelledby={`artisans-${lead.id}`} className="bg-ivory pb-16 md:pb-24">
        <div className="container-luxury">
          <Reveal className="achraa-reveal--image">
            <figure>
              <div className="relative aspect-[4/3] overflow-hidden bg-beige md:aspect-[21/9]">
                <Image src={lead.image} alt={lead.imageAlt} fill className="object-cover" sizes="(max-width: 1440px) 100vw, 1440px" />
              </div>
            </figure>
          </Reveal>
          <Reveal className="mt-10 grid gap-6 md:grid-cols-12">
            <div className="md:col-span-5">
              <p className="section-number">{lead.eyebrow}</p>
              <h2 id={`artisans-${lead.id}`} className="mt-4 font-display text-[clamp(2rem,1.5rem+1.6vw,3rem)] leading-[1.1] text-emerald">
                {lead.title}
              </h2>
            </div>
            <p className="text-[15px] leading-[1.85] text-espresso/80 md:col-span-6 md:col-start-7 md:pt-8">{lead.text}</p>
          </Reveal>
        </div>
      </section>

      <section aria-label="Generations and master weavers" className="bg-ivory pb-20 md:pb-32">
        <div className="container-luxury grid gap-16 md:grid-cols-2 md:gap-10 lg:gap-20">
          {pair.map((chapter, index) => (
            <Reveal key={chapter.id} className={cn(index === 1 && "md:mt-32")}>
              <div className="relative aspect-[4/5] overflow-hidden bg-beige">
                <Image src={chapter.image} alt={chapter.imageAlt} fill className="object-cover" sizes="(max-width: 768px) 100vw, 45vw" />
              </div>
              <p className="section-number mt-8">{chapter.eyebrow}</p>
              <h2 className="mt-4 font-display text-[clamp(2rem,1.5rem+1.6vw,3rem)] leading-[1.1] text-emerald">{chapter.title}</h2>
              <p className="mt-5 max-w-lg text-[15px] leading-[1.85] text-espresso/80">{chapter.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Handloom process */}
      <section aria-labelledby="artisans-process" className="relative overflow-hidden bg-emerald text-ivory section-y">
        <div className="jaali-pattern pointer-events-none absolute inset-0 opacity-[0.12]" aria-hidden />
        <div className="container-luxury relative">
          <Reveal className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="section-number">{process.eyebrow}</p>
              <h2 id="artisans-process" className="mt-5 font-display text-[clamp(2.25rem,1.6rem+2.4vw,4rem)] leading-[1.08] text-ivory">
                {process.title}
              </h2>
            </div>
            <p className="text-[15px] leading-[1.85] text-muted-on-dark lg:col-span-4 lg:col-start-9">{process.intro}</p>
          </Reveal>
          <ol className="mt-16 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {process.steps.map((step, index) => (
              <li key={step.title}>
                <Reveal delay={index * 0.04} className="border-t border-gold/35 pt-6">
                  <p className="font-display text-5xl leading-none lining-nums text-gold/80">{String(index + 1).padStart(2, "0")}</p>
                  <h3 className="mt-5 font-display text-2xl text-ivory md:text-[1.75rem]">{step.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-on-dark">{step.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Interlude */}
      <section aria-label="Interlude" className="bg-ivory section-y">
        <div className="container-luxury grid items-center gap-12 lg:grid-cols-12">
          <Reveal className="achraa-reveal--image lg:col-span-5">
            <div className="relative aspect-[4/5] overflow-hidden bg-beige">
              <Image src={interlude.image} alt={interlude.imageAlt} fill className="object-cover" sizes="(max-width: 1024px) 100vw, 40vw" />
            </div>
          </Reveal>
          <Reveal className="lg:col-span-6 lg:col-start-7">
            <span className="font-display text-7xl leading-none text-gold/60" aria-hidden>
              &ldquo;
            </span>
            <blockquote className="font-display text-[clamp(1.9rem,1.3rem+2.2vw,3.5rem)] italic leading-[1.2] text-emerald">
              {interlude.quote}
            </blockquote>
          </Reveal>
        </div>
      </section>

      {/* Respect */}
      <section aria-labelledby="artisans-respect" className="border-t border-gold/20 bg-beige/25 section-y">
        <div className="container-luxury">
          <Reveal className="mx-auto max-w-3xl text-center">
            <p className="section-number">{respect.eyebrow}</p>
            <h2 id="artisans-respect" className="mt-5 font-display text-[clamp(2.25rem,1.6rem+2.4vw,4rem)] leading-[1.08] text-emerald">
              {respect.title}
            </h2>
          </Reveal>
          <div className="mt-14 grid gap-10 md:grid-cols-3 md:gap-12">
            {respect.commitments.map((commitment, index) => (
              <Reveal key={commitment.title} delay={index * 0.05} className="text-center">
                <div className="ornament-rule" aria-hidden>
                  <span className="ornament-diamond" />
                </div>
                <h3 className="mt-6 font-display text-3xl italic text-emerald">{commitment.title}</h3>
                <p className="mx-auto mt-4 max-w-xs text-sm leading-relaxed text-espresso/80">{commitment.text}</p>
              </Reveal>
            ))}
          </div>
          <p className="mx-auto mt-16 max-w-2xl text-center text-xs leading-relaxed text-muted">{imageNote}</p>
        </div>
      </section>

      <AboutNextChapter current="artisans" />
      <SignatureClosing />
    </SiteShell>
  );
}
