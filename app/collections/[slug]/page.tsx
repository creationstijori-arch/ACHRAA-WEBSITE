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
    </SiteShell>
  );
}
