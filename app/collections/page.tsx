import Image from "next/image";
import Link from "next/link";
import { SiteShell } from "@/components/layout/SiteShell";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { collections } from "@/data/collections";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Luxury Saree Collections",
  description:
    "Explore ACHRAA collections—Banarasi Heritage, Bridal Dreams, Royal Kanjivaram, Contemporary Elegance and festive designer edits.",
  path: "/collections",
});

export default function CollectionsPage() {
  return (
    <SiteShell>
      <div className="container-luxury py-10 md:py-14">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Collections" },
          ]}
        />
        <h1 className="font-display text-4xl md:text-5xl">Collections</h1>
        <p className="mt-4 max-w-2xl text-muted">
          Editorial worlds of Indian silk—heritage weaves, bridal couture and contemporary
          luxury for modern celebrations.
        </p>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {collections.map((collection) => (
            <Link key={collection.slug} href={`/collections/${collection.slug}`} className="group">
              <div className="relative aspect-[16/10] overflow-hidden bg-beige image-zoom">
                <Image
                  src={collection.image}
                  alt={collection.name}
                  fill
                  className="object-cover"
                  sizes="(max-width:768px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-transparent to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 text-ivory">
                  <h2 className="font-display text-3xl">{collection.name}</h2>
                  <p className="mt-2 text-sm text-ivory/80">{collection.tagline}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </SiteShell>
  );
}
