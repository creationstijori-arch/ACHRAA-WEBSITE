"use client";

import Image from "next/image";
import { ChevronDown } from "lucide-react";
import { brandStory } from "@/data/campaigns";
import { Button } from "@/components/ui/Button";
import { PinnedStory } from "@/components/cinematic/PinnedStory";

export function WorldOfAchraa() {
  return (
    <PinnedStory intensity="medium">
      <section className="relative flex min-h-[100svh] items-center overflow-hidden bg-rose-gold py-28 text-center text-espresso md:py-36">
        <div data-cinematic-media className="absolute inset-0 will-change-transform">
          <Image
            src={brandStory.image}
            alt=""
            fill
            className="object-cover object-center"
            sizes="100vw"
          />
        </div>
        <div className="absolute inset-0 bg-rose-gold/40" aria-hidden />
        <div className="absolute inset-0 bg-gradient-to-b from-rose-gold/30 via-transparent to-rose-gold/50" aria-hidden />
        <div className="jaali-pattern absolute inset-0 opacity-20" aria-hidden />
        <div className="container-narrow relative">
          <p data-cinematic="eyebrow" className="section-number">
            02 — Heritage Story
          </p>
          <h2
            data-cinematic="title"
            className="mt-5 font-display text-4xl tracking-[0.08em] text-emerald md:text-6xl lg:text-[4.25rem]"
          >
            {brandStory.heading}
          </h2>
          <p
            data-cinematic="body"
            className="mx-auto mt-6 max-w-xl font-display text-lg italic text-burgundy md:text-xl"
          >
            {brandStory.subheading}
          </p>
          <div className="ornament-rule mt-8">
            <span className="ornament-diamond" />
          </div>
          <p
            data-cinematic="body"
            className="mx-auto mt-8 max-w-2xl text-sm leading-relaxed text-warm-charcoal/85 md:text-base"
          >
            {brandStory.paragraphs[0]}
          </p>
          <div data-cinematic="cta" className="mt-10">
            <Button href="/about" variant="secondary">
              Discover Our Legacy
            </Button>
          </div>
          <div className="mt-14 flex justify-center text-gold">
            <ChevronDown className="h-5 w-5 animate-bounce" strokeWidth={1.4} />
          </div>
        </div>
      </section>
    </PinnedStory>
  );
}
