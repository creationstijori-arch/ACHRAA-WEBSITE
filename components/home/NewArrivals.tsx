import { getNewArrivals } from "@/data/products";
import { ProductCard } from "@/components/product/ProductCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

export function NewArrivals() {
  const products = getNewArrivals().slice(0, 8);

  return (
    <section className="bg-beige/40 py-20 md:py-28">
      <div className="container-luxury">
        <SectionHeading
          eyebrow="New Arrivals"
          title="Fresh Weaves of the Season"
          subtitle="Premium silk sarees newly curated for weddings, festive evenings and modern everyday elegance."
        />
        <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4 md:gap-x-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        <div className="mt-12 text-center">
          <Button href="/collections/new-arrivals" variant="secondary">
            View All New Arrivals
          </Button>
        </div>
      </div>
    </section>
  );
}
