import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { HeritageMap } from "@/components/heritage/HeritageMap";
import {
  artisanSection,
  embellishmentIntro,
  embellishmentTechniques,
  heritageChapterNav,
  heritageHero,
  heritageTraditions,
  patternSection,
  textileMapIntro,
} from "@/data/heritage";
import { cn } from "@/lib/utils";

function ChapterLink({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      className="text-[11px] tracking-[0.18em] uppercase text-emerald/75 transition hover:text-gold"
    >
      {label}
    </a>
  );
}

export function HeritageExperience() {
  return (
    <div className="bg-ivory text-espresso">
      {/* Hero */}
      <section className="relative min-h-[78vh] overflow-hidden bg-espresso text-champagne md:min-h-[88vh]">
        <Image
          src={heritageHero.image}
          alt={heritageHero.imageAlt}
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-espresso/80 via-espresso/45 to-espresso/25" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-espresso/75 via-transparent to-espresso/35" />
        <div className="container-luxury relative flex min-h-[78vh] flex-col justify-end pb-16 pt-32 md:min-h-[88vh] md:pb-24">
          <p className="section-number text-gold">{heritageHero.eyebrow}</p>
          <h1 className="mt-5 max-w-4xl font-display text-4xl tracking-[0.06em] text-balance text-champagne md:text-6xl lg:text-[4.5rem]">
            {heritageHero.heading}
          </h1>
          <div className="ornament-rule mt-6 justify-start">
            <span className="ornament-diamond" />
          </div>
          <p className="mt-6 max-w-xl font-display text-lg italic text-champagne/90 md:text-2xl">
            {heritageHero.subtitle}
          </p>
        </div>
      </section>

      <div className="container-luxury py-10 md:py-14">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Heritage" },
          ]}
        />

        <div className="mx-auto max-w-3xl text-center">
          <p className="section-number">A living archive</p>
          <h2 className="mt-4 font-display text-3xl tracking-[0.06em] text-emerald md:text-5xl">
            EXPLORE BENGAL&apos;S TEXTILE TRADITIONS
          </h2>
          <div className="ornament-rule mt-6">
            <span className="ornament-diamond" />
          </div>
          <p className="mt-6 text-sm leading-relaxed text-muted md:text-base">
            From Jamdani&apos;s floating florals to Tant cotton, Baluchari narratives, ceremonial
            Garad and Korial, Tussar&apos;s wild sheen and the remembered fineness of Bengal muslin—
            each chapter honours technique, place and the hands that keep the loom alive.
          </p>
        </div>

        <nav
          aria-label="Heritage chapters"
          className="mt-12 flex flex-wrap items-center justify-center gap-x-5 gap-y-3 border-y border-gold/20 py-5"
        >
          {heritageChapterNav.map((item) => (
            <ChapterLink key={item.id} href={`#${item.id}`} label={item.label} />
          ))}
        </nav>

        {/* Traditions */}
        <div className="mt-6 space-y-24 md:mt-10 md:space-y-32">
          {heritageTraditions.map((tradition, index) => {
            const reverse = index % 2 === 1;
            const primary = tradition.images[0];
            const secondary = tradition.images[1];

            return (
              <section
                key={tradition.id}
                id={tradition.id}
                className="scroll-mt-36"
              >
                <div
                  className={cn(
                    "grid items-center gap-10 lg:grid-cols-2 lg:gap-16",
                    reverse && "lg:[&>*:first-child]:order-2",
                  )}
                >
                  <div>
                    <p className="section-number">
                      {tradition.number} — Tradition
                    </p>
                    <h2 className="mt-4 font-display text-4xl tracking-[0.05em] text-emerald md:text-5xl">
                      {tradition.title}
                    </h2>
                    <p className="mt-3 font-display text-lg italic text-burgundy md:text-xl">
                      {tradition.tagline}
                    </p>
                    <div className="ornament-rule mt-6 justify-start">
                      <span className="ornament-diamond" />
                    </div>
                    <div className="mt-6 space-y-4 text-sm leading-relaxed text-muted md:text-base">
                      {tradition.paragraphs.map((paragraph) => (
                        <p key={paragraph.slice(0, 48)}>{paragraph}</p>
                      ))}
                    </div>
                    {tradition.cta ? (
                      <Button href={tradition.cta.href} variant="secondary" className="mt-8">
                        {tradition.cta.label}
                      </Button>
                    ) : null}
                  </div>

                  <div className="space-y-4">
                    <div
                      className={cn(
                        "relative overflow-hidden bg-beige",
                        primary.orientation === "portrait"
                          ? "aspect-[4/5]"
                          : "aspect-[5/4]",
                      )}
                    >
                      <Image
                        src={primary.src}
                        alt={primary.alt}
                        fill
                        className="object-cover"
                        sizes="(max-width:1024px) 100vw, 45vw"
                      />
                    </div>
                    {secondary ? (
                      <div
                        className={cn(
                          "relative overflow-hidden bg-beige",
                          secondary.orientation === "portrait"
                            ? "ml-auto aspect-[4/5] w-[78%]"
                            : "aspect-[16/10]",
                        )}
                      >
                        <Image
                          src={secondary.src}
                          alt={secondary.alt}
                          fill
                          className="object-cover"
                          sizes="(max-width:1024px) 100vw, 35vw"
                        />
                      </div>
                    ) : null}
                  </div>
                </div>
              </section>
            );
          })}
        </div>

        {/* Embellishment */}
        <section id="embellishment" className="mt-28 scroll-mt-36 md:mt-36">
          <div className="mx-auto max-w-3xl text-center">
            <p className="section-number">{embellishmentIntro.eyebrow}</p>
            <h2 className="mt-4 font-display text-4xl tracking-[0.06em] text-emerald md:text-5xl">
              {embellishmentIntro.heading}
            </h2>
            <div className="ornament-rule mt-6">
              <span className="ornament-diamond" />
            </div>
            <p className="mt-6 text-sm leading-relaxed text-muted md:text-base">
              {embellishmentIntro.supporting}
            </p>
          </div>

          <div className="mt-14 grid gap-8 md:grid-cols-2">
            {embellishmentTechniques.map((technique) => (
              <article
                key={technique.id}
                className="border border-gold/20 bg-beige/25"
              >
                <div className="relative aspect-[5/4] overflow-hidden bg-beige">
                  <Image
                    src={technique.image}
                    alt={technique.imageAlt}
                    fill
                    className="object-cover"
                    sizes="(max-width:768px) 100vw, 50vw"
                  />
                </div>
                <div className="p-6 md:p-8">
                  <p className="text-[11px] tracking-[0.2em] uppercase text-gold">
                    {technique.category === "embroidery"
                      ? "Embroidery"
                      : technique.category === "metal-thread"
                        ? "Metal thread"
                        : technique.category === "weaving"
                          ? "Weaving"
                          : "Motif language"}
                  </p>
                  <h3 className="mt-3 font-display text-3xl text-emerald">
                    {technique.title}
                  </h3>
                  <div className="mt-4 space-y-3 text-sm leading-relaxed text-muted">
                    {technique.paragraphs.map((paragraph) => (
                      <p key={paragraph.slice(0, 40)}>{paragraph}</p>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Pattern */}
        <section id="pattern" className="mt-28 scroll-mt-36 md:mt-36">
          <div className="grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
            <div>
              <p className="section-number">{patternSection.eyebrow}</p>
              <h2 className="mt-4 font-display text-4xl tracking-[0.06em] text-emerald md:text-5xl">
                {patternSection.heading}
              </h2>
              <div className="ornament-rule mt-6 justify-start">
                <span className="ornament-diamond" />
              </div>
              <div className="mt-6 space-y-4 text-sm leading-relaxed text-muted md:text-base">
                {patternSection.paragraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 40)}>{paragraph}</p>
                ))}
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {patternSection.images.map((image) => (
                <div
                  key={image.src}
                  className="relative aspect-[4/5] overflow-hidden bg-beige"
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    className="object-cover"
                    sizes="(max-width:640px) 100vw, 30vw"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Map */}
        <section id="map" className="mt-28 scroll-mt-36 md:mt-36">
          <div className="mx-auto max-w-3xl text-center">
            <p className="section-number">{textileMapIntro.eyebrow}</p>
            <h2 className="mt-4 font-display text-4xl tracking-[0.06em] text-emerald md:text-5xl">
              {textileMapIntro.heading}
            </h2>
            <div className="ornament-rule mt-6">
              <span className="ornament-diamond" />
            </div>
            <p className="mt-6 text-sm leading-relaxed text-muted md:text-base">
              {textileMapIntro.supporting}
            </p>
          </div>
          <div className="mt-12">
            <HeritageMap />
          </div>
        </section>

        {/* Artisans */}
        <section id="artisans" className="mt-28 scroll-mt-36 md:mt-36">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div className="grid gap-4">
              {artisanSection.images.map((image, index) => (
                <div
                  key={image.src}
                  className={cn(
                    "relative overflow-hidden bg-beige",
                    index === 0 ? "aspect-[4/5]" : "aspect-[16/10]",
                  )}
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    className="object-cover"
                    sizes="(max-width:1024px) 100vw, 45vw"
                  />
                </div>
              ))}
            </div>
            <div>
              <p className="section-number">{artisanSection.eyebrow}</p>
              <h2 className="mt-4 font-display text-4xl tracking-[0.05em] text-emerald md:text-5xl">
                {artisanSection.heading}
              </h2>
              <div className="ornament-rule mt-6 justify-start">
                <span className="ornament-diamond" />
              </div>
              <div className="mt-6 space-y-4 text-sm leading-relaxed text-muted md:text-base">
                {artisanSection.paragraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 40)}>{paragraph}</p>
                ))}
              </div>
              <Button href={artisanSection.cta.href} variant="primary" className="mt-8">
                {artisanSection.cta.label}
              </Button>
            </div>
          </div>
        </section>

        {/* Closing */}
        <section className="mt-28 border border-gold/25 bg-rose-gold/30 px-6 py-14 text-center md:mt-36 md:px-12 md:py-20">
          <p className="section-number">Continue the journey</p>
          <h2 className="mt-4 font-display text-3xl tracking-[0.06em] text-emerald md:text-5xl">
            FROM ARCHIVE TO ATELIER
          </h2>
          <div className="ornament-rule mt-6">
            <span className="ornament-diamond" />
          </div>
          <p className="mx-auto mt-6 max-w-2xl text-sm leading-relaxed text-muted md:text-base">
            Explore ACHRAA&apos;s curated sarees with the same reverence for handloom structure,
            ceremonial colour and regional craft that shapes this Bengal textile archive.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Button href="/sarees" variant="primary">
              Shop All Sarees
            </Button>
            <Button href="/about" variant="secondary">
              About ACHRAA
            </Button>
          </div>
          <p className="mt-8 text-[11px] tracking-[0.16em] uppercase text-muted">
            <Link href="/shop/fabric/tussar" className="transition hover:text-gold">
              Tussar Silks
            </Link>
            <span className="mx-3 text-gold/50">·</span>
            <Link href="/collections/bridal-dreams" className="transition hover:text-gold">
              Bridal Collection
            </Link>
            <span className="mx-3 text-gold/50">·</span>
            <Link href="/collections/festive-collection" className="transition hover:text-gold">
              Festive Collection
            </Link>
          </p>
        </section>
      </div>
    </div>
  );
}
