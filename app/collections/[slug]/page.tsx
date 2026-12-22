import Image from "next/image";
import { notFound } from "next/navigation";
import { SiteShell } from "@/components/layout/SiteShell";
import { ProductFilters } from "@/components/product/ProductFilters";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { collections, getCollection } from "@/data/collections";
import { getProductsByCollection, products } from "@/data/products";
import { breadcrumbJsonLd, collectionMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return collections.map((collection) => ({ slug: collection.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const collection = getCollection(slug);
  if (!collection) return {};
  return collectionMetadata(collection);
}

export default async function CollectionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const collection = getCollection(slug);
  if (!collection) notFound();

  const list =
    slug === "new-arrivals"
      ? products.filter((p) => p.isNew)
      : slug === "signature"
        ? products.filter((p) => p.isFeatured)
        : getProductsByCollection(slug);

  return (
    <SiteShell>
      <section className="relative h-[48vh] min-h-[360px] overflow-hidden bg-espresso">
        <Image
          src={collection.image}
          alt={collection.name}
          fill
          preload
          className="z-0 object-cover"
          style={collection.imagePosition ? { objectPosition: collection.imagePosition } : undefined}
          sizes="100vw"
        />
        <div className="absolute inset-0 z-[1] bg-gradient-to-t from-espresso/55 via-espresso/15 to-transparent" />
        <div className="absolute inset-0 z-[2] flex items-end">
          <div className="container-luxury pb-12 text-center md:pb-16">
            <p className="section-number">Collection</p>
            <h1 className="mt-3 font-display text-4xl uppercase tracking-[0.06em] text-champagne md:text-6xl">
              {collection.name}
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-sm text-ivory/85 md:text-base">
              {collection.tagline}
            </p>
          </div>
        </div>
      </section>

      <div className="bg-ivory">
        <div className="container-luxury py-10 md:py-14">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Collections", href: "/collections" },
              { label: collection.name },
            ]}
          />
          <JsonLd
            data={breadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Collections", path: "/collections" },
              { name: collection.name, path: `/collections/${collection.slug}` },
            ])}
          />
          <ProductFilters
            products={list}
            title={collection.name}
            subtitle={collection.description}
          />
        </div>
      </div>
    </SiteShell>
  );
}
