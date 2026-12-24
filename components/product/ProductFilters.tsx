"use client";

import { useMemo, useState } from "react";
import type { Product } from "@/types";
import { ProductCard } from "@/components/product/ProductCard";
import { Button } from "@/components/ui/Button";
import { cn, purchasableColors } from "@/lib/utils";
import { useFormatPrice } from "@/hooks/useFormatPrice";
import { SlidersHorizontal, X } from "lucide-react";

type SortKey = "popularity" | "newest" | "price-asc" | "price-desc";

const fabrics = [
  "Banarasi Silk",
  "Kanjivaram Silk",
  "Begumpuri",
  "Jamdani",
  "Handloom",
  "Chanderi",
  "Tussar Silk",
  "Organza",
  "Georgette",
  "Linen",
  "Cotton Silk",
  "Tissue Silk",
  "Raw Silk",
];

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
  tone = "light",
}: {
  products: Product[];
  title: string;
  subtitle?: string;
  tone?: "light" | "dark";
}) {
  const [sort, setSort] = useState<SortKey>("popularity");
  const [fabric, setFabric] = useState<string[]>([]);
  const [material, setMaterial] = useState<string[]>([]);
  const [occasion, setOccasion] = useState<string[]>([]);
  const [color, setColor] = useState<string[]>([]);
  const [maxPrice, setMaxPrice] = useState(60000);
  const [open, setOpen] = useState(false);
  const dark = tone === "dark";
  const curating = products.length === 0;
  const { formatMerchandisePrice } = useFormatPrice();

  const colors = useMemo(() => {
    const map = new Map<string, string>();
    products.forEach((p) => purchasableColors(p).forEach((c) => map.set(c.name, c.hex)));
    return Array.from(map.entries());
  }, [products]);

  const materials = useMemo(
    () => Array.from(new Set(products.flatMap((p) => (p.material ? [p.material] : [])))),
    [products],
  );

  const filtered = useMemo(() => {
    let list = products.filter((p) => p.price <= maxPrice);
    if (fabric.length) list = list.filter((p) => fabric.includes(p.fabric));
    if (material.length)
      list = list.filter((p) => p.material !== undefined && material.includes(p.material));
    if (occasion.length)
      list = list.filter((p) => p.occasion.some((o) => occasion.includes(o)));
    if (color.length)
      list = list.filter((p) => purchasableColors(p).some((c) => color.includes(c.name)));

    return [...list].sort((a, b) => {
      if (sort === "newest") return b.createdAt.localeCompare(a.createdAt);
      if (sort === "price-asc") return a.price - b.price;
      if (sort === "price-desc") return b.price - a.price;
      return b.popularity - a.popularity;
    });
  }, [products, fabric, material, occasion, color, maxPrice, sort]);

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
        <h3 className="text-[11px] tracking-[0.22em] uppercase text-gold">Price</h3>
        <input
          type="range"
          min={5000}
          max={60000}
          step={1000}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="mt-4 w-full accent-gold"
        />
        <p className={cn("mt-2 text-sm", dark ? "text-muted-on-dark" : "text-muted")}>
          Up to {formatMerchandisePrice(maxPrice)}
        </p>
      </div>

      <div>
        <h3 className="text-[11px] tracking-[0.22em] uppercase text-gold">Weave</h3>
        <div className="mt-3 space-y-2">
          {fabrics.map((item) => (
            <label
              key={item}
              className={cn("flex items-center gap-3 text-sm", dark ? "text-champagne" : "")}
            >
              <input
                type="checkbox"
                checked={fabric.includes(item)}
                onChange={() => toggle(item, fabric, setFabric)}
                className="accent-gold"
              />
              {item}
            </label>
          ))}
        </div>
      </div>

      {materials.length ? (
        <div>
          <h3 className="text-[11px] tracking-[0.22em] uppercase text-gold">Fabric</h3>
          <div className="mt-3 space-y-2">
            {materials.map((item) => (
              <label
                key={item}
                className={cn("flex items-center gap-3 text-sm", dark ? "text-champagne" : "")}
              >
                <input
                  type="checkbox"
                  checked={material.includes(item)}
                  onChange={() => toggle(item, material, setMaterial)}
                  className="accent-gold"
                />
                {item}
              </label>
            ))}
          </div>
        </div>
      ) : null}

      <div>
        <h3 className="text-[11px] tracking-[0.22em] uppercase text-gold">Occasion</h3>
        <div className="mt-3 space-y-2">
          {occasions.map((item) => (
            <label
              key={item}
              className={cn("flex items-center gap-3 text-sm", dark ? "text-champagne" : "")}
            >
              <input
                type="checkbox"
                checked={occasion.includes(item)}
                onChange={() => toggle(item, occasion, setOccasion)}
                className="accent-gold"
              />
              {item}
            </label>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-[11px] tracking-[0.22em] uppercase text-gold">Colour</h3>
        <div className="mt-3 flex flex-wrap gap-2">
          {colors.map(([name, hex]) => (
            <button
              key={name}
              type="button"
              title={name}
              onClick={() => toggle(name, color, setColor)}
              className={`h-7 w-7 rounded-full border-2 ${
                color.includes(name) ? "border-gold" : "border-transparent"
              }`}
              style={{ backgroundColor: hex }}
            />
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className={cn(dark && "text-ivory")}>
      <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="section-number">Collection</p>
          <h1
            className={cn(
              "mt-3 font-display text-4xl tracking-[0.04em] md:text-5xl",
              dark ? "text-champagne" : "text-espresso",
            )}
          >
            {title}
          </h1>
          {subtitle ? (
            <p className={cn("mt-3 max-w-2xl", dark ? "text-muted-on-dark" : "text-muted")}>
              {subtitle}
            </p>
          ) : null}
          {curating ? null : (
            <p className="mt-3 text-[11px] tracking-[0.18em] uppercase text-gold">
              {filtered.length} pieces
            </p>
          )}
        </div>
        <div className={cn("flex flex-wrap items-center gap-3", curating && "hidden")}>
          <button
            type="button"
            onClick={() => setOpen(true)}
            className={cn(
              "inline-flex items-center gap-2 border px-4 py-2 text-[11px] tracking-[0.18em] uppercase md:hidden",
              dark ? "border-gold/30 text-champagne" : "border-espresso/20",
            )}
          >
            <SlidersHorizontal className="h-4 w-4" /> Filters
          </button>
          <label
            className={cn(
              "text-[11px] tracking-[0.18em] uppercase",
              dark ? "text-muted-on-dark" : "text-muted",
            )}
          >
            Sort
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortKey)}
              className={cn(
                "ml-3 border px-3 py-2",
                dark
                  ? "border-gold/25 bg-transparent text-champagne"
                  : "border-espresso/15 bg-transparent text-espresso",
              )}
            >
              <option value="popularity">Popularity</option>
              <option value="newest">Newest</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </label>
        </div>
      </div>

      <div className={cn("grid gap-10", !curating && "lg:grid-cols-[220px_1fr]")}>
        {curating ? null : <aside className="hidden lg:block">{FilterPanel}</aside>}
        {curating ? (
          <div
            className={cn(
              "flex min-h-[280px] flex-col items-center justify-center border px-6 py-16 text-center md:py-20",
              dark ? "border-gold/25" : "border-gold/30",
            )}
          >
            <p className="section-number">Coming Soon</p>
            <p className={cn("mt-4 type-heading", dark ? "text-champagne" : "text-espresso")}>
              This collection is being curated
            </p>
            <p className={cn("mt-3 max-w-md text-sm", dark ? "text-muted-on-dark" : "text-muted")}>
              New pieces are being selected for this edit. In the meantime, explore ACHRAA&apos;s
              handloom sarees.
            </p>
            <Button href="/sarees" variant="secondary" className="mt-8">
              Explore All Sarees
            </Button>
          </div>
        ) : filtered.length === 0 ? (
          <div
            className={cn(
              "flex min-h-[240px] flex-col items-center justify-center border border-dashed px-6 py-16 text-center",
              dark ? "border-gold/25" : "border-espresso/15",
            )}
          >
            <p
              className={cn(
                "type-heading",
                dark ? "text-champagne" : "text-espresso",
              )}
            >
              No sarees to display
            </p>
            <p className={cn("mt-3 max-w-md text-sm", dark ? "text-muted-on-dark" : "text-muted")}>
              No pieces match the selected filters. Adjust colour, price, weave or fabric to
              continue browsing.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 md:gap-x-6">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} tone={tone} />
            ))}
          </div>
        )}
      </div>

      {open ? (
        <div className="fixed inset-0 z-[70] md:hidden">
          <button
            type="button"
            className="absolute inset-0 bg-espresso/60"
            aria-label="Close filters"
            onClick={() => setOpen(false)}
          />
          <div className="absolute inset-y-0 left-0 w-[86%] max-w-sm overflow-y-auto bg-espresso p-6 text-ivory">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="type-heading text-champagne">Filters</h2>
              <button type="button" onClick={() => setOpen(false)} aria-label="Close">
                <X className="h-5 w-5" />
              </button>
            </div>
            {FilterPanel}
            <Button className="mt-8 w-full" variant="gold" onClick={() => setOpen(false)}>
              Show {filtered.length} results
            </Button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
