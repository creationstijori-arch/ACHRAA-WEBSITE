"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { heroCampaigns } from "@/data/campaigns";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export function HeroCampaign() {
  const [index, setIndex] = useState(0);
  const [restReady, setRestReady] = useState(false);
  const campaign = heroCampaigns[index];

  // Secondary slides load after the first campaign image so they never compete with LCP.
  useEffect(() => {
    const timer = window.setTimeout(() => setRestReady(true), 2500);
    return () => window.clearTimeout(timer);
  }, []);

  const goTo = (next: number) => {
    setRestReady(true);
    setIndex((next + heroCampaigns.length) % heroCampaigns.length);
  };

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      if (document.visibilityState === "visible") {
        setIndex((current) => (current + 1) % heroCampaigns.length);
      }
    }, 9000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="relative h-[100svh] min-h-[680px] overflow-hidden bg-espresso text-ivory">
      {/* Keep slides mounted for a seamless crossfade without layout shifts */}
      {heroCampaigns.map((slide, slideIndex) => {
        const active = slideIndex === index;
        if (slideIndex !== 0 && !restReady) return null;
        return (
          <div
            key={slide.id}
            className={cn(
              "absolute inset-0 transition-opacity duration-1000 ease-out",
              active ? "z-[1] opacity-100" : "z-0 opacity-0 pointer-events-none",
            )}
            aria-hidden={!active}
          >
            <Image
              src={slide.image}
              alt={slide.title}
              fill
              preload={slideIndex === 0}
              fetchPriority={slideIndex === 0 ? "high" : "low"}
              className="object-cover object-[center_20%]"
              sizes="100vw"
            />
          </div>
        );
      })}

      {/* Soft editorial veil — readable type without flattening the photograph */}
      <div className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-r from-espresso/55 via-espresso/20 to-transparent md:from-espresso/45" />
      <div className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-t from-espresso/70 via-transparent to-espresso/25" />

      <div className="relative z-10 flex h-full items-end justify-start pb-24 pt-28 md:items-center md:pb-16">
        <div className="container-luxury max-w-xl text-left md:max-w-2xl">
          <p className="text-[11px] font-medium tracking-[0.3em] uppercase text-champagne [text-shadow:0_1px_8px_rgba(0,0,0,0.5)]">
            {campaign.eyebrow}
          </p>
          <h1 className="mt-5 whitespace-pre-line font-display text-[2.6rem] leading-[0.98] tracking-[0.05em] text-champagne [text-shadow:0_2px_18px_rgba(0,0,0,0.45)] min-[400px]:text-5xl md:text-7xl lg:text-[4.75rem]">
            {campaign.title}
          </h1>
          <p className="mt-6 max-w-xl text-[0.95rem] leading-relaxed text-ivory/90 [text-shadow:0_1px_10px_rgba(0,0,0,0.4)] md:text-base">
            {campaign.subtitle}
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-start gap-3">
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
          className="flex h-10 w-10 items-center justify-center border border-gold/45 text-champagne transition-colors duration-200 hover:border-gold hover:text-gold"
          onClick={() => goTo(index - 1)}
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <button
          type="button"
          aria-label="Next campaign"
          className="flex h-10 w-10 items-center justify-center border border-gold/45 text-champagne transition-colors duration-200 hover:border-gold hover:text-gold"
          onClick={() => goTo(index + 1)}
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </section>
  );
}
