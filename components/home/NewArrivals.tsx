"use client";

import { getNewArrivals } from "@/data/products";
import { ProductCard } from "@/components/product/ProductCard";
import { Button } from "@/components/ui/Button";
import { EditorialScene } from "@/components/cinematic/EditorialScene";

export function NewArrivals() {
  const products = getNewArrivals().slice(0, 6);

  return (
    <EditorialScene intensity="soft">
      <section className="bg-rose-gold/55 py-20 md:py-28">
        <div className="container-luxury">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <p data-cinematic="eyebrow" className="section-number">
              05 — Product Experience
            </p>
            <h2
              data-cinematic="title"
              className="mt-4 font-display text-4xl tracking-[0.05em] text-emerald md:text-5xl"
            >
              A TREASURE TO CHERISH
            </h2>
            <div className="ornament-rule mt-6">
              <span className="ornament-diamond" />
            </div>
            <p data-cinematic="body" className="mt-5 text-sm text-muted md:text-base">
              Warm champagne ivory, beautiful photography and refined product information.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 md:gap-x-6">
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
    </EditorialScene>
  );
}
