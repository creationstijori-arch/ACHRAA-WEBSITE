import Image from "next/image";
import Link from "next/link";
import { occasions } from "@/data/navigation";
import { Reveal } from "@/components/ui/Reveal";

const labels: Record<string, string> = {
  wedding: "Weddings",
  festive: "Festive Gatherings",
  "party-wear": "Celebrations",
  "special-occasion": "Evening Elegance",
  "everyday-elegance": "Everyday Heritage",
};

export function ShopByOccasion() {
  const items = [
    occasions.find((o) => o.slug === "wedding"),
    occasions.find((o) => o.slug === "festive"),
    occasions.find((o) => o.slug === "party-wear"),
    occasions.find((o) => o.slug === "special-occasion"),
    occasions.find((o) => o.slug === "everyday-elegance"),
  ].filter(Boolean);

  return (
    <section className="bg-burgundy py-20 text-ivory md:py-28">
      <div className="container-luxury">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <p className="section-number text-champagne">07 — Bridal & Occasion</p>
          <h2 className="mt-4 font-display text-4xl tracking-[0.05em] text-champagne md:text-5xl">
            OCCASIONS OF GRANDEUR
          </h2>
          <div className="ornament-rule mt-6">
            <span className="ornament-diamond" />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5 lg:grid-cols-5">
          {items.map((occasion, index) =>
            occasion ? (
              <Reveal key={occasion.slug} delay={index * 0.04}>
                <Link href={occasion.href} className="group block">
                  <div className="relative aspect-[3/4] overflow-hidden editorial-rounded image-zoom">
                    <Image
                      src={occasion.image}
                      alt={labels[occasion.slug] ?? occasion.name}
                      fill
                      className="object-cover"
                      sizes="(max-width:768px) 50vw, 20vw"
                    />
                    <div className="absolute inset-0 bg-espresso/35 transition group-hover:bg-espresso/15" />
                    <div className="absolute inset-x-0 bottom-0 p-4 md:p-5">
                      <h3 className="font-display text-xl text-champagne md:text-2xl">
                        {labels[occasion.slug] ?? occasion.name}
                      </h3>
                    </div>
                  </div>
                </Link>
              </Reveal>
            ) : null,
          )}
        </div>
      </div>
    </section>
  );
}
