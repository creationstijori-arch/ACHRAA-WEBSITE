import { SiteShell } from "@/components/layout/SiteShell";
import { ProductFilters } from "@/components/product/ProductFilters";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { searchProducts } from "@/data/products";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Search Sarees",
  description: "Search ACHRAA for Jamdani and Begumpuri handloom sarees by colour, occasion and weave.",
  path: "/search",
});

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q = "" } = await searchParams;
  const results = searchProducts(q);

  return (
    <SiteShell>
      <div className="bg-espresso">
        <div className="container-luxury py-10 md:py-14">
          <Breadcrumbs
            tone="dark"
            items={[{ label: "Home", href: "/" }, { label: "Search" }]}
          />
          <ProductFilters
            tone="dark"
            products={results}
            title={q ? `Results for “${q}”` : "Search"}
            subtitle="Find premium silk sarees by fabric, occasion, colour story or collection."
          />
        </div>
      </div>
    </SiteShell>
  );
}
