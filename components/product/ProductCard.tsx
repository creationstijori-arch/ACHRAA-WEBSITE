"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, Eye } from "lucide-react";
import type { Product } from "@/types";
import { discountPercent, formatINR } from "@/lib/utils";
import { useWishlistStore } from "@/store/wishlist-store";
import { useUiStore } from "@/store/ui-store";

export function ProductCard({ product }: { product: Product }) {
  const toggleWishlist = useWishlistStore((s) => s.toggle);
  const hasWishlist = useWishlistStore((s) => s.has(product.id));
  const openQuickView = useUiStore((s) => s.openQuickView);
  const discount = discountPercent(product.price, product.originalPrice);

  return (
    <article className="group relative flex flex-col">
      <div className="relative aspect-[3/4] overflow-hidden bg-beige">
        <Link href={`/products/${product.slug}`} className="image-zoom block h-full">
          <Image
            src={product.images[0]}
            alt={`${product.name} — ${product.fabric} saree`}
            fill
            sizes="(max-width:768px) 50vw, 25vw"
            className="object-cover"
          />
        </Link>

        <div className="absolute left-3 top-3 flex flex-col gap-2">
          {product.isNew ? (
            <span className="bg-ivory/95 px-2 py-1 text-[10px] tracking-[0.18em] uppercase text-charcoal">
              New
            </span>
          ) : null}
          {discount ? (
            <span className="bg-burgundy px-2 py-1 text-[10px] tracking-[0.18em] uppercase text-ivory">
              -{discount}%
            </span>
          ) : null}
        </div>

        <div className="absolute right-3 top-3 flex flex-col gap-2">
          <button
            type="button"
            aria-label={hasWishlist ? "Remove from wishlist" : "Add to wishlist"}
            onClick={() => toggleWishlist(product.id)}
            className="flex h-10 w-10 items-center justify-center bg-ivory/95 text-charcoal transition hover:text-burgundy"
          >
            <Heart
              className="h-4 w-4"
              fill={hasWishlist ? "currentColor" : "none"}
            />
          </button>
          <button
            type="button"
            aria-label="Quick view"
            onClick={() => openQuickView(product)}
            className="hidden h-10 w-10 items-center justify-center bg-ivory/95 text-charcoal transition hover:text-burgundy md:flex"
          >
            <Eye className="h-4 w-4" />
          </button>
        </div>

        <Link
          href={`/products/${product.slug}`}
          className="absolute inset-x-0 bottom-0 translate-y-full bg-charcoal/90 py-3 text-center text-[11px] tracking-[0.2em] uppercase text-ivory transition duration-300 group-hover:translate-y-0"
        >
          View Product
        </Link>
      </div>

      <div className="mt-4 space-y-2">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-[10px] tracking-[0.2em] uppercase text-gold">
              {product.fabric}
            </p>
            <h3 className="mt-1 font-display text-xl leading-snug">
              <Link href={`/products/${product.slug}`} className="hover:text-burgundy">
                {product.name}
              </Link>
            </h3>
          </div>
        </div>

        <div className="flex items-center gap-2 text-sm">
          <span className="font-medium">{formatINR(product.price)}</span>
          {product.originalPrice ? (
            <span className="text-muted line-through">
              {formatINR(product.originalPrice)}
            </span>
          ) : null}
        </div>

        <div className="flex items-center gap-2 pt-1">
          {product.colors.map((color) => (
            <span
              key={color.name}
              title={color.name}
              className="h-3.5 w-3.5 rounded-full border border-charcoal/15"
              style={{ backgroundColor: color.hex }}
            />
          ))}
        </div>
      </div>
    </article>
  );
}
