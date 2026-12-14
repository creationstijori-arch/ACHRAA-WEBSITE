"use client";

import Image from "next/image";
import { signatureCampaign } from "@/data/campaigns";
import { Button } from "@/components/ui/Button";
import { PinnedStory } from "@/components/cinematic/PinnedStory";

export function SignatureCampaign() {
  return (
    <PinnedStory intensity="strong">
      <section className="relative flex min-h-[100svh] items-center overflow-hidden bg-burgundy py-24 text-ivory md:py-32">
        <div className="absolute inset-0">
          <div data-cinematic-media className="absolute inset-0 will-change-transform">
            <Image
              src={signatureCampaign.image}
              alt=""
              fill
              className="object-cover object-[center_20%] opacity-75"
              sizes="100vw"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-burgundy/85 via-burgundy/70 to-espresso/55" />
        </div>
        <div className="container-narrow relative text-center">
          <p data-cinematic="eyebrow" className="section-number text-champagne">
            04 — Signature Campaign
          </p>
          <h2
            data-cinematic="title"
            className="mt-5 font-display text-4xl tracking-[0.06em] text-champagne md:text-6xl text-balance"
          >
            {signatureCampaign.title}
          </h2>
          <div className="ornament-rule mt-6">
            <span className="ornament-diamond" />
          </div>
          <p
            data-cinematic="body"
            className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-ivory/80 md:text-base"
          >
            {signatureCampaign.subtitle}
          </p>
          <div data-cinematic="cta" className="mt-8">
            <Button href={signatureCampaign.href} variant="gold">
              Enter Signature
            </Button>
          </div>
        </div>
      </section>
    </PinnedStory>
  );
}
