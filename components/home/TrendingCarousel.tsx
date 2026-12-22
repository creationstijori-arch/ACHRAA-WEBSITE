"use client";

import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { getTrendingProducts } from "@/data/products";
import { ProductCard } from "@/components/product/ProductCard";

export function TrendingCarousel() {
  const products = getTrendingProducts();
  const scroller = useRef<HTMLDivElement>(null);

  const scrollBy = (direction: number) => {
    scroller.current?.scrollBy({
      left: direction * 320,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    });
  };

  return (
    <section className="bg-ivory section-y text-espresso">
      <div className="container-luxury">
        <div className="mb-10 flex items-end justify-between gap-4">
          <div>
            <p className="section-number">08 — Heritage Gallery</p>
            <h2 className="mt-3 font-display text-4xl tracking-[0.05em] text-emerald md:text-5xl">
              Most Desired Drapes
            </h2>
          </div>
          <div className="hidden shrink-0 gap-2 md:flex">
            <button
              type="button"
              aria-label="Scroll left"
              onClick={() => scrollBy(-1)}
              className="flex h-10 w-10 items-center justify-center border border-gold/45 text-espresso transition-colors duration-200 hover:border-gold hover:text-gold"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label="Scroll right"
              onClick={() => scrollBy(1)}
              className="flex h-10 w-10 items-center justify-center border border-gold/45 text-espresso transition-colors duration-200 hover:border-gold hover:text-gold"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div
          ref={scroller}
          className="scrollbar-hide flex snap-x snap-mandatory gap-5 overflow-x-auto overscroll-x-contain pb-2"
        >
          {products.map((product) => (
            <div key={product.id} className="w-[260px] shrink-0 snap-start md:w-[300px]">
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
