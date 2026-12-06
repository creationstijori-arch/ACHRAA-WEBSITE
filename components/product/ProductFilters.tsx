"use client";

import { useMemo, useState } from "react";
import type { Product } from "@/types";
import { ProductCard } from "@/components/product/ProductCard";
import { Button } from "@/components/ui/Button";
import { SlidersHorizontal, X } from "lucide-react";

type SortKey = "popularity" | "newest" | "price-asc" | "price-desc";

const fabrics = Array.from(
  new Set([
    "Banarasi Silk",
    "Kanjivaram Silk",
    "Chanderi",
    "Tussar Silk",
    "Organza",
    "Georgette",
    "Linen",
    "Cotton Silk",
    "Tissue Silk",
    "Raw Silk",
  ]),
);

const occasions = [
  "Wedding",
  "Bridal",
  "Festive",
  "Party Wear",
  "Office Wear",
  "Everyday Elegance",
  "Special Occasion",
];

export function ProductFilters({
  products,
  title,
  subtitle,
}: {
  products: Product[];
  title: string;
  subtitle?: string;
}) {
  const [sort, setSort] = useState<SortKey>("popularity");
  const [fabric, setFabric] = useState<string[]>([]);
  const [occasion, setOccasion] = useState<string[]>([]);
  const [color, setColor] = useState<string[]>([]);
  const [maxPrice, setMaxPrice] = useState(60000);
  const [open, setOpen] = useState(false);

  const colors = useMemo(() => {
    const map = new Map<string, string>();
    products.forEach((p) => p.colors.forEach((c) => map.set(c.name, c.hex)));
    return Array.from(map.entries());
  }, [products]);

  const filtered = useMemo(() => {
    let list = products.filter((p) => p.price <= maxPrice);
    if (fabric.length) list = list.filter((p) => fabric.includes(p.fabric));
    if (occasion.length)
      list = list.filter((p) => p.occasion.some((o) => occasion.includes(o)));
    if (color.length)
      list = list.filter((p) => p.colors.some((c) => color.includes(c.name)));

    return [...list].sort((a, b) => {
      if (sort === "newest") return b.createdAt.localeCompare(a.createdAt);
      if (sort === "price-asc") return a.price - b.price;
      if (sort === "price-desc") return b.price - a.price;
      return b.popularity - a.popularity;
    });
  }, [products, fabric, occasion, color, maxPrice, sort]);

  const toggle = (
    value: string,
    list: string[],
    setter: (next: string[]) => void,
  ) => {
    setter(list.includes(value) ? list.filter((v) => v !== value) : [...list, value]);
  };

  const FilterPanel = (
    <div className="space-y-8">
      <div>
        <h3 className="text-[11px] tracking-[0.22em] uppercase">Price</h3>
        <input
          type="range"
          min={5000}
          max={60000}
          step={1000}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="mt-4 w-full accent-burgundy"
        />
        <p className="mt-2 text-sm text-muted">Up to ₹{maxPrice.toLocaleString("en-IN")}</p>
      </div>

      <div>
        <h3 className="text-[11px] tracking-[0.22em] uppercase">Fabric</h3>
        <div className="mt-3 space-y-2">
          {fabrics.map((item) => (
            <label key={item} className="flex items-center gap-3 text-sm">
              <input
                type="checkbox"
                checked={fabric.includes(item)}
                onChange={() => toggle(item, fabric, setFabric)}
                className="accent-burgundy"
              />
              {item}
            </label>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-[11px] tracking-[0.22em] uppercase">Occasion</h3>
        <div className="mt-3 space-y-2">
          {occasions.map((item) => (
            <label key={item} className="flex items-center gap-3 text-sm">
              <input
                type="checkbox"
                checked={occasion.includes(item)}
                onChange={() => toggle(item, occasion, setOccasion)}
                className="accent-burgundy"
              />
              {item}
            </label>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-[11px] tracking-[0.22em] uppercase">Colour</h3>
        <div className="mt-3 flex flex-wrap gap-2">
          {colors.map(([name, hex]) => (
            <button
              key={name}
              type="button"
              title={name}
              onClick={() => toggle(name, color, setColor)}
              className={`h-7 w-7 rounded-full border-2 ${
                color.includes(name) ? "border-charcoal" : "border-transparent"
              }`}
              style={{ backgroundColor: hex }}
            />
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div>
      <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="font-display text-4xl md:text-5xl">{title}</h1>
          {subtitle ? <p className="mt-3 max-w-2xl text-muted">{subtitle}</p> : null}
          <p className="mt-3 text-[11px] tracking-[0.18em] uppercase text-gold">
            {filtered.length} pieces
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="inline-flex items-center gap-2 border border-charcoal/20 px-4 py-2 text-[11px] tracking-[0.18em] uppercase md:hidden"
          >
            <SlidersHorizontal className="h-4 w-4" /> Filters
          </button>
          <label className="text-[11px] tracking-[0.18em] uppercase text-muted">
            Sort
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortKey)}
              className="ml-3 border border-charcoal/15 bg-transparent px-3 py-2 text-charcoal"
            >
              <option value="popularity">Popularity</option>
              <option value="newest">Newest</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </label>
        </div>
      </div>

      <div className="grid gap-10 lg:grid-cols-[240px_1fr]">
        <aside className="hidden lg:block">{FilterPanel}</aside>
        <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 md:gap-x-6">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>

      {open ? (
        <div className="fixed inset-0 z-[70] md:hidden">
          <button
            type="button"
            className="absolute inset-0 bg-charcoal/50"
            aria-label="Close filters"
            onClick={() => setOpen(false)}
          />
          <div className="absolute inset-y-0 left-0 w-[86%] max-w-sm overflow-y-auto bg-ivory p-6">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="font-display text-2xl">Filters</h2>
              <button type="button" onClick={() => setOpen(false)} aria-label="Close">
                <X className="h-5 w-5" />
              </button>
            </div>
            {FilterPanel}
            <Button className="mt-8 w-full" onClick={() => setOpen(false)}>
              Show {filtered.length} results
            </Button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
