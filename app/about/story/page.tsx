import Image from "next/image";
import { SiteShell } from "@/components/layout/SiteShell";
import { AboutHero } from "@/components/about/AboutHero";
import { AboutChapterNav, AboutNextChapter } from "@/components/about/AboutChapterNav";
import { SignatureClosing } from "@/components/about/SignatureClosing";
import { Reveal } from "@/components/ui/Reveal";
import { storyContent } from "@/data/about";
import { createMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const metadata = createMetadata({
  title: "Our Story | ACHRAA",
  description:
    "The vision behind ACHRAA—an Indian handloom house presenting India's textile heritage with contemporary elegance, for customers in India and around the world.",
  path: "/about/story",
  image: storyContent.hero.image,
});

export default function OurStoryPage() {
  const { hero, opening, sections, identity, approach } = storyContent;

  return (
    <SiteShell>
      <AboutHero {...hero} imagePosition="center 30%" />
      <AboutChapterNav current="story" />

      <section className="bg-ivory section-y">
        <div className="container-narrow text-center">
          <Reveal>
            <div className="ornament-rule" aria-hidden>
              <span className="ornament-diamond" />
            </div>
            <p className="mx-auto mt-10 max-w-4xl font-display text-[clamp(1.75rem,1.2rem+2.2vw,3.25rem)] leading-[1.25] text-emerald">
              {opening}
            </p>
          </Reveal>
        </div>
      </section>

      <div className="bg-ivory pb-12 md:pb-20">
        {sections.map((section, index) => {
          const reverse = index % 2 === 1;
          return (
            <section
              key={section.id}
              id={section.id}
              aria-labelledby={`story-${section.id}`}
              className="container-luxury scroll-mt-32 py-14 md:py-20"
            >
              <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
                <Reveal
                  className={cn(
                    "achraa-reveal--image",
                    section.portrait ? "lg:col-span-5" : "lg:col-span-7",
                    reverse && (section.portrait ? "lg:order-2 lg:col-start-8" : "lg:order-2 lg:col-start-6"),
                  )}
                >
                  <div
                    className={cn(
                      "relative overflow-hidden bg-beige",
                      section.portrait ? "aspect-[4/5]" : "aspect-[4/3] lg:aspect-[3/2]",
                    )}
                  >
                    <Image
                      src={section.image}
                      alt={section.imageAlt}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 58vw"
                    />
                  </div>
                </Reveal>
                <Reveal
                  className={cn(
                    "lg:col-span-4",
                    reverse ? "lg:order-1 lg:col-start-1" : "lg:col-start-9",
                  )}
                >
                  <p className="font-display text-6xl leading-none lining-nums text-gold/45 md:text-7xl" aria-hidden>
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <p className="section-number mt-6">{section.eyebrow}</p>
                  <h2
                    id={`story-${section.id}`}
                    className="mt-4 font-display text-[clamp(2rem,1.5rem+1.6vw,3rem)] leading-[1.1] text-emerald"
                  >
                    {section.title}
                  </h2>
                  <div className="mt-6 h-px w-14 bg-gold/70" aria-hidden />
                  <div className="mt-6 space-y-4 text-[15px] leading-[1.85] text-espresso/80">
                    {section.paragraphs.map((paragraph) => (
                      <p key={paragraph.slice(0, 24)}>{paragraph}</p>
                    ))}
                  </div>
                </Reveal>
              </div>
            </section>
          );
        })}
      </div>

      <section aria-labelledby="story-identity" className="relative overflow-hidden bg-emerald text-ivory section-y">
        <div className="jaali-pattern pointer-events-none absolute inset-0 opacity-[0.12]" aria-hidden />
        <div className="container-luxury relative">
          <Reveal className="mx-auto max-w-3xl text-center">
            <p className="section-number">{identity.eyebrow}</p>
            <h2 id="story-identity" className="mt-5 font-display text-[clamp(2.25rem,1.6rem+2.4vw,4rem)] leading-[1.08] text-ivory">
              {identity.title}
            </h2>
            <p className="mt-6 text-[15px] leading-[1.85] text-muted-on-dark">{identity.intro}</p>
          </Reveal>
          <div className="mt-16 grid gap-px bg-gold/25 md:grid-cols-3">
            {identity.pillars.map((pillar, index) => (
              <Reveal key={pillar.title} delay={index * 0.05} className="bg-emerald px-6 py-10 text-center md:px-10 md:py-14">
                <p className="font-display text-4xl italic text-champagne md:text-5xl">{pillar.title}</p>
                <p className="mx-auto mt-5 max-w-xs text-sm leading-relaxed text-muted-on-dark">{pillar.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="story-approach" className="bg-ivory section-y">
        <div className="container-luxury">
          <Reveal className="max-w-2xl">
            <p className="section-number">{approach.eyebrow}</p>
            <h2 id="story-approach" className="mt-5 font-display text-[clamp(2.25rem,1.6rem+2.4vw,4rem)] leading-[1.08] text-emerald">
              {approach.title}
            </h2>
          </Reveal>
          <ol className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {approach.steps.map((step, index) => (
              <li key={step.title}>
                <Reveal delay={index * 0.05} className="border-t border-gold/50 pt-6">
                  <p className="font-display text-2xl italic text-gold">{step.number}</p>
                  <h3 className="mt-4 font-display text-2xl text-emerald md:text-[1.75rem]">{step.title}</h3>
                  <p className="mt-4 text-sm leading-relaxed text-muted">{step.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <AboutNextChapter current="story" />
      <SignatureClosing />
    </SiteShell>
  );
}
