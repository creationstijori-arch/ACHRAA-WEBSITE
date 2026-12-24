"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, Eye } from "lucide-react";
import type { Product } from "@/types";
import { discountPercent, cn, purchasableColors } from "@/lib/utils";
import { useFormatPrice } from "@/hooks/useFormatPrice";
import { useHydrated } from "@/hooks/useHydrated";
import { useWishlistStore } from "@/store/wishlist-store";
import { useUiStore } from "@/store/ui-store";

export function ProductCard({
  product,
  tone = "light",
}: {
  product: Product;
  tone?: "light" | "dark";
}) {
  const hydrated = useHydrated();
  const toggleWishlist = useWishlistStore((s) => s.toggle);
  const rawWishlist = useWishlistStore((s) => s.has(product.id));
  const hasWishlist = hydrated && rawWishlist;
  const openQuickView = useUiStore((s) => s.openQuickView);
  const { formatMerchandisePrice } = useFormatPrice();
  const discount = discountPercent(product.price, product.originalPrice);
  const dark = tone === "dark";
  const colorOptions = purchasableColors(product);

  return (
    <article className="group relative flex flex-col">
      <div
        className={cn(
          "relative aspect-[3/4] overflow-hidden",
          dark ? "editorial-rounded bg-warm-charcoal" : "bg-beige",
        )}
      >
        <Link href={`/products/${product.slug}`} className="image-zoom relative block h-full">
          <Image
            src={product.images[0]}
            alt={`${product.name} — ${product.fabric} saree`}
            fill
            sizes="(max-width:768px) 50vw, (max-width:1440px) 33vw, 480px"
            className="object-cover"
          />
        </Link>

        <div className="absolute left-3 top-3 flex flex-col gap-2">
          {product.isNew ? (
            <span className="bg-ivory/95 px-2 py-1 text-[10px] tracking-[0.18em] uppercase text-espresso">
              New
            </span>
          ) : null}
          {discount ? (
            <span className="bg-emerald px-2 py-1 text-[10px] tracking-[0.18em] uppercase text-ivory">
              -{discount}%
            </span>
          ) : null}
        </div>

        <div className="absolute right-3 top-3 flex flex-col gap-2">
          <button
            type="button"
            aria-label={hasWishlist ? "Remove from wishlist" : "Add to wishlist"}
            onClick={() => toggleWishlist(product.id)}
            className="flex h-10 w-10 items-center justify-center bg-ivory/95 text-espresso transition hover:text-gold"
          >
            <Heart className="h-4 w-4" fill={hasWishlist ? "currentColor" : "none"} />
          </button>
          <button
            type="button"
            aria-label="Quick view"
            onClick={() => openQuickView(product)}
            className="hidden h-10 w-10 items-center justify-center bg-ivory/95 text-espresso transition hover:text-gold md:flex"
          >
            <Eye className="h-4 w-4" />
          </button>
        </div>

        <Link
          href={`/products/${product.slug}`}
          className="absolute inset-x-0 bottom-0 hidden translate-y-full bg-espresso/95 py-3 text-center text-[11px] font-medium tracking-[0.2em] uppercase text-champagne transition-transform duration-300 ease-out group-hover:translate-y-0 group-focus-within:translate-y-0 [@media(hover:hover)]:block"
        >
          View Product
        </Link>
      </div>

      <div className="mt-5 space-y-2">
        <p className="text-[10px] font-medium tracking-[0.22em] uppercase text-gold">
          <span className="whitespace-nowrap">
            {product.fabric}
            {product.material ? " ·" : null}
          </span>
          {product.material ? (
            <>
              {" "}
              <span className="whitespace-nowrap">{product.material}</span>
            </>
          ) : null}
        </p>
        <h3
          className={cn(
            "type-product text-[0.95rem] md:text-base",
            dark ? "text-champagne" : "text-espresso",
          )}
        >
          <Link
            href={`/products/${product.slug}`}
            className="transition-colors duration-200 hover:text-gold"
          >
            {product.name}
          </Link>
        </h3>
        <div
          className={cn(
            "flex items-center gap-2 text-sm tabular-nums",
            dark ? "text-ivory/85" : "",
          )}
        >
          <span className="font-medium">{formatMerchandisePrice(product.price)}</span>
          {product.originalPrice ? (
            <span className={cn("line-through", dark ? "text-muted-on-dark" : "text-muted")}>
              {formatMerchandisePrice(product.originalPrice)}
            </span>
          ) : null}
        </div>
        {colorOptions.length > 1 ? (
          <div className="flex items-center gap-2 pt-1">
            {colorOptions.map((color) => (
              <span
                key={color.name}
                title={color.name}
                className="h-3.5 w-3.5 rounded-full border border-white/20"
                style={{ backgroundColor: color.hex }}
              />
            ))}
          </div>
        ) : null}
      </div>
    </article>
  );
}
