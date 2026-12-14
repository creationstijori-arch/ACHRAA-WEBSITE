"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { Heart, Minus, Plus } from "lucide-react";
import type { Product } from "@/types";
import { Button } from "@/components/ui/Button";
import { ProductCard } from "@/components/product/ProductCard";
import { discountPercent } from "@/lib/utils";
import { useFormatPrice } from "@/hooks/useFormatPrice";
import { useCartStore } from "@/store/cart-store";
import { useWishlistStore } from "@/store/wishlist-store";
import { useActiveRegion } from "@/store/region-store";
import { products } from "@/data/products";

export function ProductDetails({ product }: { product: Product }) {
  const [activeImage, setActiveImage] = useState(0);
  const [color, setColor] = useState(product.colors[0]?.name ?? "");
  const [quantity, setQuantity] = useState(1);
  const [pincode, setPincode] = useState("");
  const [deliveryNote, setDeliveryNote] = useState("");
  const [zoomed, setZoomed] = useState(false);

  const addItem = useCartStore((s) => s.addItem);
  const toggleWishlist = useWishlistStore((s) => s.toggle);
  const wished = useWishlistStore((s) => s.has(product.id));
  const { formatPrice, isIndicative, rateLabel } = useFormatPrice();
  const region = useActiveRegion();
  const discount = discountPercent(product.price, product.originalPrice);

  const recommendations = useMemo(
    () =>
      products
        .filter((p) => p.id !== product.id && (p.collection === product.collection || p.fabric === product.fabric))
        .slice(0, 4),
    [product],
  );

  const recentlyViewed = useMemo(
    () => products.filter((p) => p.id !== product.id).slice(0, 4),
    [product.id],
  );

  const checkPincode = () => {
    if (!/^\d{6}$/.test(pincode)) {
      setDeliveryNote("Enter a valid 6-digit Indian PIN code.");
      return;
    }
    setDeliveryNote(`Estimated delivery to ${pincode}: 3–6 business days · COD available`);
  };

  return (
    <div>
      <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <div>
          <div
            className="relative aspect-[3/4] overflow-hidden bg-beige"
            onMouseEnter={() => setZoomed(true)}
            onMouseLeave={() => setZoomed(false)}
          >
            <Image
              src={product.images[activeImage]}
              alt={`${product.name} gallery image`}
              fill
              priority
              className={`object-cover transition duration-700 ${zoomed ? "scale-125" : "scale-100"}`}
              sizes="(max-width:1024px) 100vw, 55vw"
            />
          </div>
          <div className="mt-3 grid grid-cols-4 gap-3">
            {product.images.map((image, index) => (
              <button
                key={image}
                type="button"
                onClick={() => setActiveImage(index)}
                className={`relative aspect-square overflow-hidden border ${
                  activeImage === index ? "border-charcoal" : "border-transparent"
                }`}
              >
                <Image src={image} alt="" fill className="object-cover" sizes="120px" />
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="text-[11px] tracking-[0.22em] uppercase text-gold">{product.fabric}</p>
          <h1 className="mt-3 font-display text-4xl md:text-5xl">{product.name}</h1>
          <div className="mt-4 flex items-center gap-3">
            <p className="text-xl">{formatPrice(product.price)}</p>
            {product.originalPrice ? (
              <p className="text-muted line-through">{formatPrice(product.originalPrice)}</p>
            ) : null}
            {discount ? <p className="text-sm text-emerald">Save {discount}%</p> : null}
          </div>
          {isIndicative ? (
            <p className="mt-2 text-xs text-muted">
              {region.name} · {rateLabel}
            </p>
          ) : null}
          <p className="mt-5 text-sm leading-relaxed text-muted md:text-base">
            {product.description}
          </p>

          <div className="mt-8 space-y-6 border-y border-charcoal/10 py-6 text-sm">
            <div>
              <p className="text-[11px] tracking-[0.18em] uppercase text-muted">Colour — {color}</p>
              <div className="mt-3 flex gap-2">
                {product.colors.map((c) => (
                  <button
                    key={c.name}
                    type="button"
                    aria-label={c.name}
                    onClick={() => setColor(c.name)}
                    className={`h-8 w-8 rounded-full border-2 ${
                      color === c.name ? "border-charcoal" : "border-transparent"
                    }`}
                    style={{ backgroundColor: c.hex }}
                  />
                ))}
              </div>
            </div>

            <div>
              <p className="text-[11px] tracking-[0.18em] uppercase text-muted">Quantity</p>
              <div className="mt-3 inline-flex items-center border border-charcoal/15">
                <button
                  type="button"
                  className="px-3 py-2"
                  aria-label="Decrease quantity"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="min-w-10 text-center">{quantity}</span>
                <button
                  type="button"
                  className="px-3 py-2"
                  aria-label="Increase quantity"
                  onClick={() => setQuantity((q) => q + 1)}
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          <div className="mt-6 hidden gap-3 md:flex">
            <Button
              className="flex-1"
              onClick={() => addItem(product.id, color || product.colors[0].name, quantity)}
            >
              Add to Bag
            </Button>
            <Button
              variant="secondary"
              className="px-4"
              aria-label="Add to wishlist"
              onClick={() => toggleWishlist(product.id)}
            >
              <Heart className="h-4 w-4" fill={wished ? "currentColor" : "none"} />
            </Button>
          </div>

          <div className="mt-8">
            <p className="text-[11px] tracking-[0.18em] uppercase text-muted">
              Delivery PIN code
            </p>
            <div className="mt-3 flex gap-2">
              <input
                value={pincode}
                onChange={(e) => setPincode(e.target.value.replace(/\D/g, "").slice(0, 6))}
                placeholder="Enter 6-digit PIN"
                className="w-full border border-charcoal/15 bg-transparent px-3 py-3 text-sm outline-none"
              />
              <Button type="button" variant="secondary" onClick={checkPincode}>
                Check
              </Button>
            </div>
            {deliveryNote ? <p className="mt-2 text-sm text-muted">{deliveryNote}</p> : null}
          </div>

          <div className="mt-10 space-y-4 text-sm">
            <details open className="border-b border-charcoal/10 pb-4">
              <summary className="cursor-pointer text-[11px] tracking-[0.18em] uppercase">
                Product Details
              </summary>
              <ul className="mt-3 space-y-2 text-muted">
                <li>Length: {product.length}</li>
                <li>Blouse: {product.blouse}</li>
                <li>Fabric: {product.fabric}</li>
                <li>Occasions: {product.occasion.join(", ")}</li>
                <li>Care: {product.care}</li>
              </ul>
            </details>
            <details className="border-b border-charcoal/10 pb-4">
              <summary className="cursor-pointer text-[11px] tracking-[0.18em] uppercase">
                Craftsmanship
              </summary>
              <p className="mt-3 text-muted">{product.craftsmanship}</p>
            </details>
          </div>
        </div>
      </div>

      <section className="mt-20">
        <h2 className="font-display text-3xl">You May Also Like</h2>
        <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
          {recommendations.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </section>

      <section className="mt-16">
        <h2 className="font-display text-3xl">Recently Viewed</h2>
        <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
          {recentlyViewed.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </section>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-charcoal/10 bg-ivory/95 p-3 backdrop-blur md:hidden">
        <Button
          className="w-full"
          onClick={() => addItem(product.id, color || product.colors[0].name, quantity)}
        >
          Add to Bag · {formatPrice(product.price)}
        </Button>
      </div>
    </div>
  );
}
