"use client";

import Image from "next/image";
import { royalCampaign } from "@/data/campaigns";
import { Button } from "@/components/ui/Button";
import { ShutterReveal } from "@/components/cinematic/ShutterReveal";

/** Signature bridal shutter — the only full shutter on the homepage. */
export function RoyalCampaign() {
  return (
    <ShutterReveal tone="burgundy">
      <section className="relative flex min-h-[100svh] items-center overflow-hidden bg-espresso py-24 text-center text-ivory md:py-32">
        <div className="absolute inset-0">
          <div data-cinematic-media className="absolute inset-0 will-change-transform">
            <Image
              src={royalCampaign.image}
              alt=""
              fill
              className="object-cover object-[center_18%] opacity-70"
              sizes="100vw"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/70 to-espresso/45" />
        </div>
        <div className="container-narrow relative">
          <p data-cinematic="eyebrow" className="section-number">
            {royalCampaign.eyebrow}
          </p>
          <h2
            data-cinematic="title"
            className="mt-5 font-display text-4xl tracking-[0.06em] text-champagne md:text-6xl text-balance"
          >
            {royalCampaign.title}
          </h2>
          <div className="ornament-rule mt-6">
            <span className="ornament-diamond" />
          </div>
          <p
            data-cinematic="body"
            className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-ivory/85 md:text-base"
          >
            {royalCampaign.subtitle}
          </p>
          <div data-cinematic="cta" className="mt-8">
            <Button href={royalCampaign.href} variant="gold">
              Explore Bridal
            </Button>
          </div>
        </div>
      </section>
    </ShutterReveal>
  );
}
