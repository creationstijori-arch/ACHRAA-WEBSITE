"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { heroCampaigns } from "@/data/campaigns";
import { Button } from "@/components/ui/Button";
import { useCinematicHero } from "@/components/cinematic/CinematicHero";
import { cn } from "@/lib/utils";

export function HeroCampaign() {
  const [index, setIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const campaign = heroCampaigns[index];

  useCinematicHero(sectionRef);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % heroCampaigns.length);
    }, 8000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative h-[100svh] min-h-[700px] overflow-hidden bg-espresso text-ivory"
    >
      {/* Keep every slide mounted so photography never unmounts into a blank frame */}
      {heroCampaigns.map((slide, slideIndex) => {
        const active = slideIndex === index;
        return (
          <div
            key={slide.id}
            data-cinematic-hero-media
            className={cn(
              "absolute inset-0 origin-center will-change-transform",
              "transition-opacity duration-700 ease-out",
              active ? "z-[1] opacity-100" : "z-0 opacity-0 pointer-events-none",
            )}
            aria-hidden={!active}
          >
            <Image
              src={slide.image}
              alt={slide.title}
              fill
              priority={slideIndex === 0}
              fetchPriority={slideIndex === 0 ? "high" : "auto"}
              className="object-cover object-[center_20%]"
              sizes="100vw"
            />
          </div>
        );
      })}

      {/* Soft cinematic veil — readable type without flattening the photograph */}
      <div className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-r from-espresso/55 via-espresso/20 to-transparent md:from-espresso/45" />
      <div className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-t from-espresso/70 via-transparent to-espresso/25" />

      <div
        data-cinematic-hero-copy
        className="relative z-10 flex h-full items-end justify-start pb-24 pt-28 will-change-transform md:items-center md:pb-16"
      >
        <div className="container-luxury max-w-xl text-left md:max-w-2xl">
          <p className="text-[11px] tracking-[0.3em] uppercase text-champagne drop-shadow-[0_1px_8px_rgba(0,0,0,0.55)]">
            {campaign.eyebrow}
          </p>
          <h1 className="mt-4 whitespace-pre-line font-display text-5xl leading-[0.95] tracking-[0.06em] text-balance text-champagne drop-shadow-[0_2px_18px_rgba(0,0,0,0.55)] md:text-7xl lg:text-[4.75rem]">
            {campaign.title}
          </h1>
          <p className="mt-6 max-w-xl text-sm text-ivory/90 drop-shadow-[0_1px_10px_rgba(0,0,0,0.45)] md:text-base">
            {campaign.subtitle}
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-start gap-3">
            <Button href={campaign.ctaPrimary.href} variant="gold">
              {campaign.ctaPrimary.label}
            </Button>
            <Button href={campaign.ctaSecondary.href} variant="light">
              {campaign.ctaSecondary.label}
            </Button>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 right-6 z-10 flex items-center gap-3 md:right-10">
        <button
          type="button"
          aria-label="Previous campaign"
          className="flex h-10 w-10 items-center justify-center border border-gold/45 text-champagne"
          onClick={() =>
            setIndex((current) => (current - 1 + heroCampaigns.length) % heroCampaigns.length)
          }
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <button
          type="button"
          aria-label="Next campaign"
          className="flex h-10 w-10 items-center justify-center border border-gold/45 text-champagne"
          onClick={() => setIndex((current) => (current + 1) % heroCampaigns.length)}
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </section>
  );
}
