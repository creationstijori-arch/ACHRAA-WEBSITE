"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { signatureCampaign } from "@/data/campaigns";
import { Button } from "@/components/ui/Button";

export function SignatureCampaign() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [-40, 40]);

  return (
    <section ref={ref} className="relative h-[75vh] min-h-[520px] overflow-hidden bg-charcoal">
      <motion.div style={{ y }} className="absolute inset-0 scale-110">
        <Image
          src={signatureCampaign.image}
          alt={signatureCampaign.title}
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-charcoal/55" />
      </motion.div>
      <div className="relative z-10 flex h-full items-center">
        <div className="container-luxury max-w-2xl text-ivory">
          <p className="text-[11px] tracking-[0.28em] uppercase text-gold">
            {signatureCampaign.eyebrow}
          </p>
          <h2 className="mt-4 font-display text-4xl md:text-6xl text-balance">
            {signatureCampaign.title}
          </h2>
          <p className="mt-5 text-sm leading-relaxed text-ivory/85 md:text-base">
            {signatureCampaign.subtitle}
          </p>
          <Button href={signatureCampaign.href} variant="light" className="mt-8">
            Enter Signature
          </Button>
        </div>
      </div>
    </section>
  );
}
