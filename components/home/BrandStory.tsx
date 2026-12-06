import Image from "next/image";
import { brandStory } from "@/data/campaigns";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";

export function BrandStory() {
  return (
    <section className="bg-ivory py-20 md:py-28">
      <div className="container-luxury grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <div className="relative aspect-[4/5] overflow-hidden bg-beige">
            <Image
              src={brandStory.image}
              alt="Handloom silk saree weaving craftsmanship"
              fill
              className="object-cover"
              sizes="(max-width:1024px) 100vw, 50vw"
            />
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="text-[11px] tracking-[0.28em] uppercase text-gold">Brand Story</p>
          <h2 className="mt-4 font-display text-4xl leading-tight md:text-5xl text-balance">
            {brandStory.heading}
          </h2>
          <div className="gold-rule mt-6" />
          <div className="mt-6 space-y-4 text-sm leading-relaxed text-muted md:text-base">
            {brandStory.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
          </div>
          <Button href="/about" className="mt-8" variant="secondary">
            Our Heritage
          </Button>
        </Reveal>
      </div>

      <div className="container-luxury mt-16 grid gap-6 md:grid-cols-[1.2fr_0.8fr]">
        <Reveal>
          <div className="relative aspect-[16/9] overflow-hidden bg-beige md:aspect-[21/9]">
            <Image
              src={brandStory.secondaryImage}
              alt="Bridal ivory silk saree editorial"
              fill
              className="object-cover"
              sizes="100vw"
            />
          </div>
        </Reveal>
        <Reveal delay={0.08}>
          <div className="flex h-full flex-col justify-center bg-burgundy px-8 py-12 text-ivory md:px-10">
            <p className="text-[11px] tracking-[0.24em] uppercase text-gold">
              Craftsmanship
            </p>
            <h3 className="mt-4 font-display text-3xl">
              Traditional weaving. Contemporary presentation.
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-ivory/80">
              ACHRAA presents Indian textile heritage with the clarity of a luxury fashion
              house—detailed product stories, fabric education and cinematic imagery.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
