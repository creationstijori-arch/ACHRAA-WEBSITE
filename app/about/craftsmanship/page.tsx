import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SiteShell } from "@/components/layout/SiteShell";
import { AboutHero } from "@/components/about/AboutHero";
import { AboutChapterNav, AboutNextChapter } from "@/components/about/AboutChapterNav";
import { SignatureClosing } from "@/components/about/SignatureClosing";
import { TextileAtlasBengal } from "@/components/about/TextileAtlasBengal";
import { AtlasGallery, BengalWeavingArt } from "@/components/about/BengalWeavingArt";
import { ComingSoonBadge } from "@/components/ui/ComingSoonBadge";
import { Reveal } from "@/components/ui/Reveal";
import { craftContent } from "@/data/about";
import { atlasIntro } from "@/data/bengal-atlas";
import { isComingSoon } from "@/lib/availability";
import { createMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const metadata = createMetadata({
  title: "Our Craftsmanship | ACHRAA",
  description:
    "Jamdani, Banarasi, Begumpuri and Kanjivaram—how India's great weaving traditions are made, how fabric differs from weave, and the Textile Atlas of Bengal: its weaving regions, techniques and heritage.",
  path: "/about/craftsmanship",
  image: craftContent.hero.image,
});

export default function CraftsmanshipPage() {
  const { hero, intro, distinction, traditions, otherTraditions, anatomy } = craftContent;

  return (
    <SiteShell>
      <AboutHero {...hero} imagePosition="center 40%" />
      <AboutChapterNav current="craftsmanship" />

      <section className="bg-ivory section-y">
        <div className="container-narrow">
          <Reveal className="max-w-4xl">
            <p className="section-number">The making</p>
            <p className="mt-6 font-display text-[clamp(1.75rem,1.2rem+2.2vw,3.25rem)] leading-[1.25] text-emerald">
              {intro}
            </p>
          </Reveal>
        </div>
      </section>

      {/* Fabric vs weave */}
      <section aria-labelledby="craft-distinction" className="bg-ivory pb-20 md:pb-32">
        <div className="container-luxury">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="section-number">{distinction.eyebrow}</p>
            <h2 id="craft-distinction" className="mt-5 font-display text-[clamp(2.25rem,1.6rem+2.4vw,4rem)] leading-[1.08] text-emerald">
              {distinction.title}
            </h2>
          </Reveal>

          <div className="relative mt-14 grid gap-4 md:grid-cols-2 md:gap-0">
            {[distinction.fabric, distinction.weave].map((side, index) => (
              <Reveal
                key={side.label}
                delay={index * 0.05}
                className={cn(
                  "px-7 py-10 md:px-12 md:py-14",
                  index === 0 ? "border border-gold/35 bg-beige/30" : "bg-emerald text-ivory",
                )}
              >
                <p className={cn("section-number", index === 1 && "text-champagne")}>{side.question}</p>
                <h3 className={cn("mt-4 font-display text-5xl md:text-6xl", index === 0 ? "text-emerald" : "text-ivory")}>
                  {side.label}
                </h3>
                <p className={cn("mt-6 max-w-md text-[15px] leading-[1.85]", index === 0 ? "text-espresso/80" : "text-muted-on-dark")}>
                  {side.text}
                </p>
                <ul className="mt-8 flex flex-wrap gap-2">
                  {side.examples.map((example) => (
                    <li
                      key={example}
                      className={cn(
                        "px-3 py-1.5 font-display text-base italic",
                        index === 0 ? "border border-gold/40 text-espresso" : "border border-gold/45 text-champagne",
                      )}
                    >
                      {example}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
            <span
              className="absolute left-1/2 top-1/2 hidden h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-gold/60 bg-ivory font-display text-3xl italic text-gold md:flex"
              aria-hidden
            >
              &amp;
            </span>
          </div>

          <Reveal className="mx-auto mt-12 max-w-3xl border-y border-gold/35 py-8 text-center">
            <p className="font-display text-xl italic leading-relaxed text-espresso md:text-2xl">{distinction.example}</p>
          </Reveal>
        </div>
      </section>

      {/* Traditions */}
      <div className="bg-ivory">
        {traditions.map((tradition, index) => {
          const reverse = index % 2 === 1;
          return (
            <section
              key={tradition.id}
              id={tradition.id}
              aria-labelledby={`craft-${tradition.id}`}
              className={cn("scroll-mt-32 py-16 md:py-24", reverse ? "bg-beige/25" : "bg-ivory")}
            >
              <div className="container-luxury grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
                <Reveal
                  className={cn(
                    "achraa-reveal--image lg:col-span-6",
                    reverse && "lg:order-2 lg:col-start-7",
                  )}
                >
                  <div className="relative md:pb-16 md:pr-16">
                    <div className="relative aspect-[4/5] overflow-hidden bg-beige md:w-[86%]">
                      <Image
                        src={tradition.image}
                        alt={tradition.imageAlt}
                        fill
                        className="object-cover object-[center_25%]"
                        sizes="(max-width: 1024px) 100vw, 44vw"
                      />
                    </div>
                    {tradition.secondaryImage ? (
                      <div className="absolute bottom-0 right-0 hidden aspect-square w-[44%] overflow-hidden border-[6px] border-ivory bg-beige shadow-[0_20px_60px_-30px_rgba(36,27,25,0.5)] md:block">
                        <Image
                          src={tradition.secondaryImage}
                          alt={tradition.secondaryAlt ?? ""}
                          fill
                          className="object-cover"
                          sizes="20vw"
                        />
                      </div>
                    ) : null}
                  </div>
                </Reveal>

                <Reveal
                  className={cn(
                    "lg:col-span-5",
                    reverse ? "lg:order-1 lg:col-start-1" : "lg:col-start-8",
                  )}
                >
                  <p className="section-number">
                    {tradition.number} · {tradition.region}
                  </p>
                  <h2
                    id={`craft-${tradition.id}`}
                    className="mt-5 font-display text-[clamp(3rem,2rem+3.5vw,5.5rem)] leading-none text-emerald"
                  >
                    {tradition.name}
                  </h2>
                  <p className="mt-4 font-display text-xl italic text-espresso/75 md:text-2xl">{tradition.tagline}</p>
                  <div className="mt-6 h-px w-14 bg-gold/70" aria-hidden />
                  <div className="mt-6 space-y-4 text-[15px] leading-[1.85] text-espresso/80">
                    {tradition.paragraphs.map((paragraph) => (
                      <p key={paragraph.slice(0, 24)}>{paragraph}</p>
                    ))}
                  </div>
                  <dl className="mt-8 divide-y divide-gold/20 border-y border-gold/20">
                    {tradition.details.map((detail) => (
                      <div key={detail.label} className="grid gap-1 py-3 sm:grid-cols-[9rem_1fr] sm:gap-4">
                        <dt className="text-[11px] tracking-[0.16em] uppercase text-gold">{detail.label}</dt>
                        <dd className="text-sm text-espresso/85">{detail.value}</dd>
                      </div>
                    ))}
                  </dl>
                  {tradition.link ? (
                    <Link
                      href={tradition.link.href}
                      className="group mt-8 inline-flex min-h-11 items-center gap-3 text-[12px] tracking-[0.16em] uppercase text-emerald transition-colors hover:text-gold"
                    >
                      <span className="border-b border-gold/50 pb-1 group-hover:border-gold">{tradition.link.label}</span>
                      {isComingSoon(tradition.link.href) ? <ComingSoonBadge className="text-[#7a6126]" /> : null}
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
                    </Link>
                  ) : null}
                </Reveal>
              </div>
            </section>
          );
        })}
      </div>

      {/* Further traditions */}
      <section aria-labelledby="craft-further" className="bg-emerald text-ivory section-y">
        <div className="container-luxury">
          <Reveal className="max-w-2xl">
            <p className="section-number">{otherTraditions.eyebrow}</p>
            <h2 id="craft-further" className="mt-5 font-display text-[clamp(2.25rem,1.6rem+2.4vw,4rem)] leading-[1.08] text-ivory">
              {otherTraditions.title}
            </h2>
          </Reveal>
          <ul className="mt-14 grid gap-px bg-gold/25 sm:grid-cols-2 lg:grid-cols-4">
            {otherTraditions.items.map((item) => (
              <li key={item.name} className="bg-emerald">
                <Link href={item.href} className="group flex h-full flex-col px-6 py-9 transition-colors duration-300 hover:bg-forest md:px-8">
                  <span className="text-[11px] tracking-[0.16em] uppercase text-gold">{item.region}</span>
                  <span className="mt-4 font-display text-4xl text-ivory">{item.name}</span>
                  <span className="mt-4 flex-1 text-sm leading-relaxed text-muted-on-dark">{item.text}</span>
                  <span className="mt-6 inline-flex items-center gap-2 text-[11px] tracking-[0.18em] uppercase text-champagne group-hover:text-ivory">
                    Discover
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Anatomy */}
      <section aria-labelledby="craft-anatomy" className="bg-ivory section-y">
        <div className="container-luxury grid gap-12 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-5">
            <p className="section-number">{anatomy.eyebrow}</p>
            <h2 id="craft-anatomy" className="mt-5 font-display text-[clamp(2.25rem,1.6rem+2.4vw,4rem)] leading-[1.08] text-emerald">
              {anatomy.title}
            </h2>
            <dl className="mt-10 space-y-7">
              {anatomy.items.map((item) => (
                <div key={item.term} className="grid gap-2 sm:grid-cols-[7rem_1fr] sm:gap-6">
                  <dt className="font-display text-2xl italic text-gold">{item.term}</dt>
                  <dd className="text-[15px] leading-[1.8] text-espresso/80">{item.text}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
          <Reveal className="achraa-reveal--image lg:col-span-6 lg:col-start-7 lg:self-center">
            <div className="relative aspect-[16/10] overflow-hidden bg-beige">
              <Image
                src={anatomy.image}
                alt={anatomy.imageAlt}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Textile Atlas of Bengal */}
      <section id="textile-map" aria-labelledby="textile-map-title" className="scroll-mt-28 border-t border-gold/20 bg-beige/25 section-y">
        <div className="container-luxury">
          <Reveal className="mb-12 grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="section-number">{atlasIntro.eyebrow}</p>
              <h2 id="textile-map-title" className="mt-5 font-display text-[clamp(2.5rem,1.6rem+3.2vw,4.75rem)] leading-[1.04] text-emerald">
                {atlasIntro.title}
              </h2>
            </div>
            <p className="font-display text-xl italic leading-relaxed text-espresso/80 lg:col-span-4 lg:col-start-9 md:text-[1.4rem]">
              {atlasIntro.subtitle}
            </p>
          </Reveal>
          <TextileAtlasBengal />
        </div>
      </section>

      <BengalWeavingArt />
      <AtlasGallery />

      <AboutNextChapter current="craftsmanship" />
      <SignatureClosing />
    </SiteShell>
  );
}
