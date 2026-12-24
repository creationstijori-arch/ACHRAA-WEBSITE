import Image from "next/image";
import Link from "next/link";
import { heritageCollections } from "@/data/campaigns";
import { ComingSoonBadge } from "@/components/ui/ComingSoonBadge";
import { isComingSoon } from "@/lib/availability";

export function ShopByHeritage() {
  return (
    <section className="bg-ivory section-y text-espresso">
      <div className="container-luxury">
        <div className="mx-auto mb-12 max-w-3xl text-center md:mb-16">
          <p className="section-number">03 — Collections</p>
          <h2 className="mt-4 font-display text-4xl tracking-[0.06em] text-emerald md:text-5xl">
            THE ROYAL COLLECTION
          </h2>
          <div className="ornament-rule mt-6">
            <span className="ornament-diamond" />
          </div>
          <p className="mt-5 text-sm text-muted md:text-base">
            Large editorial photographs. Minimal text. Heritage weaving as luxury art.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3 md:gap-6">
          {heritageCollections.slice(0, 3).map((collection) => (
            <Link key={collection.href} href={collection.href} className="group block">
              <div className="relative aspect-[3/4] overflow-hidden editorial-rounded image-zoom bg-beige">
                <Image
                  src={collection.image}
                  alt={collection.name}
                  fill
                  className="object-cover object-[center_18%]"
                  sizes="(max-width:768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-espresso/80 via-transparent to-transparent" />
                {isComingSoon(collection.href) ? (
                  <ComingSoonBadge className="absolute left-4 top-4 border-champagne/70 bg-espresso/70 text-champagne backdrop-blur-sm" />
                ) : null}
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <h3 className="font-display text-2xl text-champagne md:text-3xl">
                    {collection.name}
                  </h3>
                  <p className="mt-2 text-sm text-muted-on-dark">{collection.tagline}</p>
                  <span className="mt-4 inline-block text-[11px] tracking-[0.2em] uppercase text-gold transition-colors duration-200 group-hover:text-champagne">
                    {isComingSoon(collection.href) ? "Preview" : "Explore"}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-5 grid gap-5 md:grid-cols-3 md:gap-6">
          {heritageCollections.slice(3).map((collection) => (
            <Link key={collection.href} href={collection.href} className="group block">
              <div className="relative aspect-[3/4] overflow-hidden editorial-rounded image-zoom bg-beige">
                <Image
                  src={collection.image}
                  alt={collection.name}
                  fill
                  className="object-cover object-[center_18%]"
                  sizes="(max-width:768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-espresso/80 via-transparent to-transparent" />
                {isComingSoon(collection.href) ? (
                  <ComingSoonBadge className="absolute left-4 top-4 border-champagne/70 bg-espresso/70 text-champagne backdrop-blur-sm" />
                ) : null}
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <h3 className="font-display text-2xl text-champagne md:text-3xl">
                    {collection.name}
                  </h3>
                  <p className="mt-2 text-sm text-muted-on-dark">{collection.tagline}</p>
                  <span className="mt-4 inline-block text-[11px] tracking-[0.2em] uppercase text-gold transition-colors duration-200 group-hover:text-champagne">
                    {isComingSoon(collection.href) ? "Preview" : "Explore"}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
