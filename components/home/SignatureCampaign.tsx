import Image from "next/image";
import { signatureCampaign } from "@/data/campaigns";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

export function SignatureCampaign() {
  return (
    <section className="relative flex min-h-[85svh] items-center overflow-hidden bg-burgundy py-24 text-ivory md:py-32">
      <div className="absolute inset-0">
        <Image
          src={signatureCampaign.image}
          alt=""
          fill
          className="object-cover object-[center_20%] opacity-75"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-burgundy/85 via-burgundy/70 to-espresso/55" />
      </div>
      <Reveal className="container-narrow relative text-center">
        <p className="section-number text-champagne">04 — Signature Campaign</p>
        <h2 className="mt-5 font-display text-4xl tracking-[0.06em] text-champagne md:text-6xl text-balance">
          {signatureCampaign.title}
        </h2>
        <div className="ornament-rule mt-6">
          <span className="ornament-diamond" />
        </div>
        <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-ivory/80 md:text-base">
          {signatureCampaign.subtitle}
        </p>
        <div className="mt-8">
          <Button href={signatureCampaign.href} variant="gold">
            Enter Signature
          </Button>
        </div>
      </Reveal>
    </section>
  );
}
