import { notFound } from "next/navigation";
import { SiteShell } from "@/components/layout/SiteShell";
import { ProductFilters } from "@/components/product/ProductFilters";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { fabricPages as fabrics, getFabricPageProducts } from "@/lib/availability";
import { createMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return Object.keys(fabrics).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const fabric = fabrics[slug];
  if (!fabric) return {};
  return createMetadata({
    title: `${fabric} Sarees Online`,
    description: `Shop premium ${fabric.toLowerCase()} sarees online in India. Discover luxury weaves curated by ACHRAA.`,
    path: `/shop/fabric/${slug}`,
  });
}

export default async function FabricPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const fabric = fabrics[slug];
  if (!fabric) notFound();

  const list = getFabricPageProducts(slug);

  return (
    <SiteShell>
      <div className="bg-ivory">
        <div className="container-luxury py-10 md:py-14">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Fabrics" },
              { label: fabric },
            ]}
          />
          <ProductFilters
            products={list}
            title={`${fabric} Sarees`}
            subtitle={`Premium ${fabric.toLowerCase()} sarees selected for Indian weddings, festive evenings and contemporary wardrobes.`}
          />
        </div>
      </div>
    </SiteShell>
  );
}
