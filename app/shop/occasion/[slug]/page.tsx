import { notFound } from "next/navigation";
import { SiteShell } from "@/components/layout/SiteShell";
import { ProductFilters } from "@/components/product/ProductFilters";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { occasions } from "@/data/navigation";
import { products } from "@/data/products";
import { createMetadata } from "@/lib/seo";
import type { Occasion } from "@/types";

const map: Record<string, Occasion> = {
  wedding: "Wedding",
  bridal: "Bridal",
  festive: "Festive",
  "party-wear": "Party Wear",
  "office-wear": "Office Wear",
  "everyday-elegance": "Everyday Elegance",
  "special-occasion": "Special Occasion",
};

export function generateStaticParams() {
  return Object.keys(map).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const occasion = map[slug];
  const category = occasions.find((item) => item.slug === slug);
  if (!occasion) return {};
  return createMetadata({
    title: `${occasion} Sarees`,
    description:
      category?.description ??
      `Shop ${occasion.toLowerCase()} sarees online in India at ACHRAA.`,
    path: `/shop/occasion/${slug}`,
  });
}

export default async function OccasionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const occasion = map[slug];
  const category = occasions.find((item) => item.slug === slug);
  if (!occasion) notFound();

  const list = products.filter((product) => product.occasion.includes(occasion));

  return (
    <SiteShell>
      <div className="container-luxury py-10 md:py-14">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Occasions" },
            { label: occasion },
          ]}
        />
        <ProductFilters
          products={list}
          title={`${occasion} Sarees`}
          subtitle={category?.description}
        />
      </div>
    </SiteShell>
  );
}
