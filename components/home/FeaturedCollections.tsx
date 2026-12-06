import Image from "next/image";
import Link from "next/link";
import { collections } from "@/data/collections";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function FeaturedCollections() {
  const featured = collections.filter((c) => c.featured).slice(0, 6);

  return (
    <section className="bg-ivory py-20 md:py-28">
      <div className="container-luxury">
        <SectionHeading
          eyebrow="Featured Collections"
          title="Editorial Worlds of Silk"
          subtitle="Large campaign blocks inspired by heritage weaving, bridal ceremony and contemporary Indian fashion."
        />
        <div className="grid gap-4 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
          {featured.map((collection, index) => (
            <Reveal key={collection.slug} delay={index * 0.05}>
              <Link href={`/collections/${collection.slug}`} className="group block">
                <div className="relative aspect-[4/5] overflow-hidden bg-beige image-zoom">
                  <Image
                    src={collection.image}
                    alt={collection.name}
                    fill
                    className="object-cover"
                    sizes="(max-width:768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-transparent to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6 text-ivory">
                    <p className="text-[11px] tracking-[0.22em] uppercase text-gold">
                      Collection
                    </p>
                    <h3 className="mt-2 font-display text-3xl">{collection.name}</h3>
                    <p className="mt-2 text-sm text-ivory/80">{collection.tagline}</p>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
