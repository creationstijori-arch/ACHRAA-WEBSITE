"use client";

import { Button } from "@/components/ui/Button";
import { privilegeProgramme } from "@/data/membership";
import { EditorialScene } from "@/components/cinematic/EditorialScene";

export function PrivilegePromo() {
  return (
    <EditorialScene intensity="soft">
      <section className="relative overflow-hidden bg-emerald py-20 text-ivory md:py-28">
        <div className="jaali-pattern absolute inset-0 opacity-20" aria-hidden />
        <div className="container-narrow relative text-center">
          <p data-cinematic="eyebrow" className="section-number text-champagne">
            ACHRAA Privilege
          </p>
          <h2
            data-cinematic="title"
            className="mt-4 font-display text-4xl tracking-[0.06em] text-champagne md:text-5xl"
          >
            {privilegeProgramme.name}
          </h2>
          <p
            data-cinematic="body"
            className="mx-auto mt-4 max-w-xl font-display text-lg italic text-gold md:text-xl"
          >
            An expression of elegance. A world of privileges.
          </p>
          <div className="ornament-rule mt-6">
            <span className="ornament-diamond" />
          </div>
          <p
            data-cinematic="body"
            className="mx-auto mt-6 max-w-2xl text-sm leading-relaxed text-muted-on-dark md:text-base"
          >
            Join a community that celebrates the beauty of Indian heritage with exclusive rewards
            and thoughtful privileges.
          </p>
          <div data-cinematic="cta" className="mt-9">
            <Button href={privilegeProgramme.route} variant="gold">
              Discover Your Privilege
            </Button>
          </div>
        </div>
      </section>
    </EditorialScene>
  );
}
