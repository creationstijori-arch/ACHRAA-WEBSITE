import Image from "next/image";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export function AboutHero({
  eyebrow,
  title,
  subtitle,
  image,
  imageAlt,
  imagePosition = "center",
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
}) {
  return (
    <section className="relative min-h-[72svh] overflow-hidden bg-espresso text-ivory md:min-h-[86vh]">
      <Image
        src={image}
        alt={imageAlt}
        fill
        preload
        className="object-cover"
        style={{ objectPosition: imagePosition }}
        sizes="100vw"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-espresso/75 via-espresso/35 to-transparent" aria-hidden />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-espresso/80 via-espresso/10 to-espresso/30" aria-hidden />
      <div className="container-luxury relative flex min-h-[72svh] flex-col justify-between pb-14 pt-8 md:min-h-[86vh] md:pb-24 md:pt-10">
        <Breadcrumbs
          tone="dark"
          items={[
            { label: "Home", href: "/" },
            { label: "About ACHRAA", href: "/about" },
            { label: eyebrow },
          ]}
        />
        <div className="max-w-4xl">
          <p className="section-number">{eyebrow}</p>
          <h1 className="mt-5 font-display text-[clamp(2.75rem,1.6rem+4.6vw,6.25rem)] leading-[1.02] text-ivory">
            {title}
          </h1>
          <div className="mt-7 h-px w-20 bg-gold/80" aria-hidden />
          <p className="mt-7 max-w-xl font-display text-xl italic leading-snug text-champagne md:text-2xl">
            {subtitle}
          </p>
        </div>
      </div>
    </section>
  );
}
