import Image from "next/image";
import Link from "next/link";
import { SiteShell } from "@/components/layout/SiteShell";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { collections } from "@/data/collections";
import { ComingSoonBadge } from "@/components/ui/ComingSoonBadge";
import { isComingSoon } from "@/lib/availability";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Luxury Saree Collections",
  description:
    "Explore ACHRAA collections—Bengal handloom Jamdani and Begumpuri sarees today, with Banarasi, Kanjivaram, bridal and contemporary edits coming soon.",
  path: "/collections",
});

export default function CollectionsPage() {
  return (
    <SiteShell>
      <div className="bg-rose-gold text-espresso">
        <div className="container-luxury py-10 md:py-14">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Collections" },
            ]}
          />
          <div className="mx-auto max-w-3xl text-center">
            <p className="section-number">03 — Collection Page</p>
            <h1 className="mt-4 font-display text-4xl tracking-[0.06em] text-emerald md:text-6xl">
              THE ROYAL COLLECTION
            </h1>
            <div className="ornament-rule mt-6">
              <span className="ornament-diamond" />
            </div>
            <p className="mt-5 text-warm-charcoal/80">
              Bengal handloom today—Jamdani and Begumpuri. Banarasi, Kanjivaram, bridal and
              contemporary edits are coming soon.
            </p>
          </div>

          <div className="mt-14 grid gap-5 md:grid-cols-3 md:gap-6">
            {collections.map((collection) => (
              <Link key={collection.slug} href={`/collections/${collection.slug}`} className="group">
                <div className="relative aspect-[3/4] overflow-hidden editorial-rounded image-zoom bg-beige">
                  <Image
                    src={collection.image}
                    alt={collection.name}
                    fill
                    className="object-cover"
                    sizes="(max-width:768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-espresso/80 via-transparent to-transparent" />
                  {isComingSoon(`/collections/${collection.slug}`) ? (
                    <ComingSoonBadge className="absolute left-4 top-4 border-champagne/70 bg-espresso/70 text-champagne backdrop-blur-sm" />
                  ) : null}
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <h2 className="font-display text-2xl text-champagne md:text-3xl">
                      {collection.name}
                    </h2>
                    <p className="mt-2 text-sm text-muted-on-dark">{collection.tagline}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </SiteShell>
  );
}
