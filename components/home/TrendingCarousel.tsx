"use client";

import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { getTrendingProducts } from "@/data/products";
import { ProductCard } from "@/components/product/ProductCard";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function TrendingCarousel() {
  const products = getTrendingProducts();
  const scroller = useRef<HTMLDivElement>(null);

  const scrollBy = (direction: number) => {
    scroller.current?.scrollBy({
      left: direction * 320,
      behavior: "smooth",
    });
  };

  return (
    <section className="bg-ivory py-20 md:py-28">
      <div className="container-luxury">
        <div className="mb-8 flex items-end justify-between gap-4">
          <SectionHeading
            className="mb-0"
            align="left"
            eyebrow="Trending Now"
            title="Most Desired Drapes"
            subtitle="Pieces our clients are choosing for weddings, festive evenings and signature celebrations."
          />
          <div className="hidden shrink-0 gap-2 md:flex">
            <button
              type="button"
              aria-label="Scroll left"
              onClick={() => scrollBy(-1)}
              className="flex h-10 w-10 items-center justify-center border border-charcoal/20"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label="Scroll right"
              onClick={() => scrollBy(1)}
              className="flex h-10 w-10 items-center justify-center border border-charcoal/20"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div
          ref={scroller}
          className="scrollbar-hide flex gap-5 overflow-x-auto pb-2 snap-x snap-mandatory"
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
