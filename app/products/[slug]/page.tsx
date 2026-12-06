import { notFound } from "next/navigation";
import { SiteShell } from "@/components/layout/SiteShell";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ProductDetails } from "@/components/product/ProductDetails";
import { JsonLd } from "@/components/seo/JsonLd";
import { getProductBySlug, products } from "@/data/products";
import { breadcrumbJsonLd, productJsonLd, productMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return {};
  return productMetadata(product);
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  return (
    <SiteShell>
      <div className="container-luxury py-10 md:py-14">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Sarees", href: "/sarees" },
            { label: product.name },
          ]}
        />
        <JsonLd
          data={[
            productJsonLd(product),
            breadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Sarees", path: "/sarees" },
              { name: product.name, path: `/products/${product.slug}` },
            ]),
          ]}
        />
        <ProductDetails product={product} />
      </div>
    </SiteShell>
  );
}
