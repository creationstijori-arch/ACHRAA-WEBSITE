import { SiteShell } from "@/components/layout/SiteShell";
import { ProductFilters } from "@/components/product/ProductFilters";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { products } from "@/data/products";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Buy Designer Sarees Online in India",
  description:
    "Browse premium designer sarees for women—Banarasi silk, Kanjivaram, bridal and contemporary luxury sarees with editorial presentation.",
  path: "/sarees",
});

export default function SareesPage() {
  return (
    <SiteShell>
      <div className="bg-ivory">
        <div className="container-luxury py-10 md:py-14">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Sarees" },
            ]}
          />
          <ProductFilters
            products={products}
            title="All Sarees"
            subtitle="A complete edit of luxury Indian sarees—filter by fabric, occasion, colour and price."
          />
        </div>
      </div>
    </SiteShell>
  );
}
