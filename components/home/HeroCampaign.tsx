"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { heroCampaigns } from "@/data/campaigns";
import { Button } from "@/components/ui/Button";

export function HeroCampaign() {
  const [index, setIndex] = useState(0);
  const reduce = useReducedMotion();
  const campaign = heroCampaigns[index];

  useEffect(() => {
    if (reduce) return;
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % heroCampaigns.length);
    }, 7000);
    return () => window.clearInterval(timer);
  }, [reduce]);

  return (
    <section className="relative h-[100svh] min-h-[640px] overflow-hidden bg-charcoal text-ivory">
      <AnimatePresence mode="wait">
        <motion.div
          key={campaign.id}
          className="absolute inset-0"
          initial={reduce ? false : { opacity: 0, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <Image
            src={campaign.image}
            alt={campaign.title}
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/75 via-charcoal/25 to-charcoal/20" />
        </motion.div>
      </AnimatePresence>

      <div className="relative z-10 flex h-full items-end pb-24 md:items-center md:pb-0">
        <div className="container-luxury max-w-3xl">
          <motion.div
            key={`${campaign.id}-copy`}
            initial={reduce ? false : { opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-[11px] tracking-[0.3em] uppercase text-gold">
              {campaign.eyebrow}
            </p>
            <h1 className="mt-4 font-display text-5xl leading-[0.95] text-balance md:text-7xl">
              {campaign.title}
            </h1>
            <p className="mt-5 max-w-xl text-base text-ivory/85 md:text-lg">
              {campaign.subtitle}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={campaign.ctaPrimary.href} variant="light">
                {campaign.ctaPrimary.label}
              </Button>
              <Button href={campaign.ctaSecondary.href} variant="ghost" className="text-ivory">
                {campaign.ctaSecondary.label}
              </Button>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-8 right-6 z-10 flex items-center gap-3 md:right-10">
        <button
          type="button"
          aria-label="Previous campaign"
          className="flex h-10 w-10 items-center justify-center border border-ivory/40 text-ivory"
          onClick={() =>
            setIndex((current) => (current - 1 + heroCampaigns.length) % heroCampaigns.length)
          }
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <button
          type="button"
          aria-label="Next campaign"
          className="flex h-10 w-10 items-center justify-center border border-ivory/40 text-ivory"
          onClick={() => setIndex((current) => (current + 1) % heroCampaigns.length)}
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </section>
  );
}
