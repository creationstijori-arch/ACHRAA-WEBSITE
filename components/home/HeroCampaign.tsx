"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { heroCampaigns } from "@/data/campaigns";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export function HeroCampaign() {
  const [index, setIndex] = useState(0);
  const campaign = heroCampaigns[index];

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % heroCampaigns.length);
    }, 8000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="relative h-[100svh] min-h-[700px] overflow-hidden bg-espresso text-ivory">
      {/* Keep every slide mounted so photography never unmounts into a blank frame */}
      {heroCampaigns.map((slide, slideIndex) => (
        <div
          key={slide.id}
          className={cn(
            "absolute inset-0 transition-opacity duration-700 ease-out",
            slideIndex === index ? "opacity-100" : "opacity-0",
          )}
          aria-hidden={slideIndex !== index}
        >
          <Image
            src={slide.image}
            alt={slide.title}
            fill
            priority={slideIndex === 0}
            className="object-cover"
            sizes="100vw"
          />
        </div>
      ))}

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-espresso/65 via-espresso/15 to-espresso/10" />

      <div className="relative z-10 flex h-full items-center justify-center pb-16 pt-28">
        <div className="container-luxury max-w-4xl text-center">
          <p className="text-[11px] tracking-[0.3em] uppercase text-champagne drop-shadow-[0_1px_8px_rgba(0,0,0,0.45)]">
            {campaign.eyebrow}
          </p>
          <h1 className="mt-4 font-display text-5xl leading-[0.95] tracking-[0.06em] text-balance text-champagne drop-shadow-[0_2px_18px_rgba(0,0,0,0.5)] md:text-7xl lg:text-[4.75rem]">
            {campaign.title}
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-sm text-ivory/90 md:text-base">
            {campaign.subtitle}
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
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
