import Image from "next/image";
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
      {category?.image ? (
        <section className="relative h-[40vh] min-h-[300px] overflow-hidden bg-espresso">
          <Image
            src={category.image}
            alt={occasion}
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 z-[1] bg-gradient-to-t from-espresso/55 via-espresso/15 to-transparent" />
          <div className="absolute inset-0 z-[2] flex items-end">
            <div className="container-luxury pb-10 text-center">
              <p className="section-number">Occasion</p>
              <h1 className="mt-3 font-display text-4xl tracking-[0.06em] text-champagne md:text-5xl">
                {occasion} Sarees
              </h1>
            </div>
          </div>
        </section>
      ) : null}
      <div className="bg-ivory">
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
      </div>
    </SiteShell>
  );
}
