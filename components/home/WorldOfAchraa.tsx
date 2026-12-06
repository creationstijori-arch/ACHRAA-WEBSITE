import Image from "next/image";
import { ChevronDown } from "lucide-react";
import { brandStory } from "@/data/campaigns";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";

export function WorldOfAchraa() {
  return (
    <section className="relative overflow-hidden bg-rose-gold py-28 text-center text-espresso md:py-36">
      <div className="absolute inset-0 opacity-20">
        <Image
          src={brandStory.image}
          alt=""
          fill
          className="object-cover"
          sizes="100vw"
        />
      </div>
      <div className="jaali-pattern absolute inset-0 opacity-30" aria-hidden />
      <div className="container-narrow relative">
        <Reveal>
          <p className="section-number">02 — Heritage Story</p>
          <h2 className="mt-5 font-display text-4xl tracking-[0.08em] text-emerald md:text-6xl lg:text-[4.25rem]">
            {brandStory.heading}
          </h2>
          <p className="mx-auto mt-6 max-w-xl font-display text-lg italic text-burgundy md:text-xl">
            {brandStory.subheading}
          </p>
          <div className="ornament-rule mt-8">
            <span className="ornament-diamond" />
          </div>
          <p className="mx-auto mt-8 max-w-2xl text-sm leading-relaxed text-warm-charcoal/85 md:text-base">
            {brandStory.paragraphs[0]}
          </p>
          <Button href="/about" variant="secondary" className="mt-10">
            Discover Our Legacy
          </Button>
          <div className="mt-14 flex justify-center text-gold">
            <ChevronDown className="h-5 w-5 animate-bounce" strokeWidth={1.4} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
