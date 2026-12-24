"use client";

import Image from "next/image";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type TouchEvent,
} from "react";
import { Expand, Heart, Minus, Plus, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { Product } from "@/types";
import { Button } from "@/components/ui/Button";
import { ProductCard } from "@/components/product/ProductCard";
import { discountPercent, imagesForColor, purchasableColors, textileLabel } from "@/lib/utils";
import { galleryCaption, getProductStory } from "@/lib/product-story";
import { formatShippingEstimate, getShippingQuoteINR } from "@/lib/commerce/shipping";
import { merchandisePriceINR } from "@/lib/commerce/merchandise-pricing";
import { useFormatPrice } from "@/hooks/useFormatPrice";
import { useHydrated } from "@/hooks/useHydrated";
import { useRecentlyViewed } from "@/hooks/useRecentlyViewed";
import { useCartStore } from "@/store/cart-store";
import { useWishlistStore } from "@/store/wishlist-store";
import { useInternationalMultiplier } from "@/store/pricing-settings-store";
import { useActiveRegion } from "@/store/region-store";
import { products } from "@/data/products";
import type { RegionCode } from "@/types/commerce";
import { cn } from "@/lib/utils";

export function ProductDetails({ product }: { product: Product }) {
  const [activeImage, setActiveImage] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const colorOptions = useMemo(() => purchasableColors(product), [product]);
  const [color, setColor] = useState(colorOptions[0]?.name ?? "");
  const gallery = useMemo(() => imagesForColor(product, color), [product, color]);
  const [quantity, setQuantity] = useState(1);
  const [postalCode, setPostalCode] = useState("");
  const [deliveryNote, setDeliveryNote] = useState("");
  const hydrated = useHydrated();
  const reduce = useReducedMotion();
  const touchStartX = useRef<number | null>(null);

  const addItem = useCartStore((s) => s.addItem);
  const toggleWishlist = useWishlistStore((s) => s.toggle);
  const rawWished = useWishlistStore((s) => s.has(product.id));
  const wished = hydrated && rawWished;
  const { formatMerchandisePrice, isIndicative, rateLabel } = useFormatPrice();
  const region = useActiveRegion();
  const multiplier = useInternationalMultiplier();
  const discount = discountPercent(product.price, product.originalPrice);
  const story = useMemo(() => getProductStory(product), [product]);
  const recentlyViewed = useRecentlyViewed(product.id);

  const recommendations = useMemo(
    () =>
      products
        .filter(
          (item) =>
            item.id !== product.id &&
            (item.collection === product.collection || item.fabric === product.fabric),
        )
        .slice(0, 4),
    [product],
  );

  const merchandiseUnitINR = useMemo(
    () =>
      merchandisePriceINR(product.price, {
        domestic: Boolean(region.domestic),
        multiplier,
      }),
    [product.price, region.domestic, multiplier],
  );

  const shippingPreview = useMemo(
    () => getShippingQuoteINR(region.code as RegionCode, merchandiseUnitINR),
    [region.code, merchandiseUnitINR],
  );

  useEffect(() => {
    setActiveImage(0);
    setColor(colorOptions[0]?.name ?? "");
    setQuantity(1);
    setPostalCode("");
    setDeliveryNote("");
    setLightboxOpen(false);
  }, [product.id, colorOptions]);

  useEffect(() => {
    if (!lightboxOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setLightboxOpen(false);
      if (event.key === "ArrowRight") {
        setActiveImage((index) => (index + 1) % gallery.length);
      }
      if (event.key === "ArrowLeft") {
        setActiveImage((index) => (index - 1 + gallery.length) % gallery.length);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [lightboxOpen, gallery.length]);

  const checkDelivery = useCallback(() => {
    if (!shippingPreview.supported) {
      setDeliveryNote(
        shippingPreview.reason ?? "ACHRAA does not currently ship to this destination.",
      );
      return;
    }

    if (region.domestic) {
      if (!/^\d{6}$/.test(postalCode)) {
        setDeliveryNote("Enter a valid 6-digit Indian PIN code.");
        return;
      }
      const estimate =
        formatShippingEstimate(shippingPreview.estimate) ?? "3–6 business days";
      const methods = shippingPreview.paymentMethods?.join(", ") ?? "Configured payment methods";
      setDeliveryNote(
        `Estimated delivery to ${postalCode} (${region.name}): ${estimate}. Payment options: ${methods}.`,
      );
      return;
    }

    if (postalCode.trim().length < 3) {
      setDeliveryNote(`Enter a valid postal / ZIP code for ${region.name}.`);
      return;
    }

    const estimate =
      formatShippingEstimate(shippingPreview.estimate) ??
      "See international shipping guidance at checkout";
    const customs = shippingPreview.customsNotice
      ? ` ${shippingPreview.customsNotice}`
      : "";
    setDeliveryNote(
      `Estimated delivery to ${postalCode} (${region.name}): ${estimate}.${customs}`,
    );
  }, [postalCode, region.domestic, region.name, shippingPreview]);

  const addToBag = () => addItem(product.id, color || colorOptions[0]?.name || "Default", quantity);

  const selectColor = (name: string) => {
    setColor(name);
    setActiveImage(0);
  };

  const onGalleryTouchStart = (event: TouchEvent) => {
    touchStartX.current = event.touches[0]?.clientX ?? null;
  };

  const onGalleryTouchEnd = (event: TouchEvent) => {
    const start = touchStartX.current;
    touchStartX.current = null;
    if (start == null || gallery.length < 2) return;
    const delta = (event.changedTouches[0]?.clientX ?? start) - start;
    if (Math.abs(delta) < 48) return;
    setActiveImage((index) =>
      delta < 0
        ? (index + 1) % gallery.length
        : (index - 1 + gallery.length) % gallery.length,
    );
  };

  return (
    <div>
      <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <div>
          <button
            type="button"
            className="group relative block aspect-[3/4] w-full overflow-hidden bg-beige text-left touch-pan-y"
            onClick={() => setLightboxOpen(true)}
            onTouchStart={onGalleryTouchStart}
            onTouchEnd={onGalleryTouchEnd}
            aria-label="Open full-screen gallery"
          >
            {gallery.map((image, index) => (
              <Image
                key={image}
                src={image}
                alt={
                  index === activeImage
                    ? `${product.name} — ${galleryCaption(index, gallery.length)}`
                    : ""
                }
                aria-hidden={index !== activeImage}
                fill
                preload={index === 0}
                loading={index === 0 ? undefined : "lazy"}
                className={cn(
                  "object-cover transition-[opacity,transform] duration-[400ms,600ms] ease-out md:group-hover:scale-[1.02]",
                  index === activeImage ? "opacity-100" : "opacity-0",
                )}
                sizes="(max-width:1024px) 100vw, 55vw"
              />
            ))}
            <span className="absolute bottom-4 left-4 rounded-sm bg-espresso/70 px-3 py-1.5 text-[10px] tracking-[0.18em] uppercase text-champagne opacity-0 transition-opacity duration-200 group-hover:opacity-100">
              {galleryCaption(activeImage, gallery.length)}
            </span>
            <span className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center bg-ivory/90 text-espresso opacity-0 transition-opacity duration-200 group-hover:opacity-100">
              <Expand className="h-4 w-4" strokeWidth={1.5} />
            </span>
          </button>

          <div className="mt-3 grid grid-cols-4 gap-3">
            {gallery.map((image, index) => (
              <button
                key={image}
                type="button"
                onClick={() => setActiveImage(index)}
                aria-label={galleryCaption(index, gallery.length)}
                aria-current={activeImage === index}
                className={cn(
                  "relative aspect-square overflow-hidden border transition",
                  activeImage === index ? "border-charcoal" : "border-transparent hover:border-gold/50",
                )}
              >
                <Image
                  src={image}
                  alt=""
                  fill
                  className="object-cover"
                  sizes="120px"
                  loading="lazy"
                />
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="text-[11px] tracking-[0.22em] uppercase text-gold">{textileLabel(product)}</p>
          <h1 className="mt-3 text-[1.625rem] leading-tight font-normal tracking-[0.01em] md:text-[2rem]">
            {product.name}
          </h1>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <p className="text-xl">{formatMerchandisePrice(product.price)}</p>
            {product.originalPrice ? (
              <p className="text-muted line-through">
                {formatMerchandisePrice(product.originalPrice)}
              </p>
            ) : null}
            {discount ? <p className="text-sm text-emerald">Save {discount}%</p> : null}
          </div>
          {isIndicative ? (
            <p className="mt-2 text-xs text-muted">
              {region.name} · {rateLabel}
            </p>
          ) : null}
          <p className="mt-2 text-[11px] tracking-[0.16em] uppercase text-muted">
            {shippingPreview.supported ? "Available for your region" : "Shipping unavailable"}
          </p>
          <p className="mt-5 text-sm leading-relaxed text-muted md:text-base">
            {product.description}
          </p>

          <div className="mt-8 space-y-6 border-y border-charcoal/10 py-6 text-sm">
            <div>
              <p className="text-[11px] tracking-[0.18em] uppercase text-muted">Colour — {color}</p>
              {colorOptions.length > 1 ? (
                <div className="mt-3 flex gap-2" role="radiogroup" aria-label="Colour">
                  {colorOptions.map((swatch) => (
                    <button
                      key={swatch.name}
                      type="button"
                      role="radio"
                      aria-checked={color === swatch.name}
                      aria-label={swatch.name}
                      onClick={() => selectColor(swatch.name)}
                      className={cn(
                        "h-8 w-8 rounded-full border-2",
                        color === swatch.name ? "border-charcoal" : "border-transparent",
                      )}
                      style={{ backgroundColor: swatch.hex }}
                    />
                  ))}
                </div>
              ) : null}
            </div>

            <div>
              <p className="text-[11px] tracking-[0.18em] uppercase text-muted">Quantity</p>
              <div className="mt-3 inline-flex items-center border border-charcoal/15">
                <button
                  type="button"
                  className="px-3 py-2"
                  aria-label="Decrease quantity"
                  onClick={() => setQuantity((value) => Math.max(1, value - 1))}
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="min-w-10 text-center">{quantity}</span>
                <button
                  type="button"
                  className="px-3 py-2"
                  aria-label="Increase quantity"
                  onClick={() => setQuantity((value) => value + 1)}
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          <div className="mt-6 hidden gap-3 md:flex">
            <Button className="flex-1" onClick={addToBag}>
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
              {region.domestic ? "Delivery PIN code" : `Postal / ZIP code · ${region.name}`}
            </p>
            <div className="mt-3 flex gap-2">
              <input
                value={postalCode}
                onChange={(event) =>
                  setPostalCode(
                    region.domestic
                      ? event.target.value.replace(/\D/g, "").slice(0, 6)
                      : event.target.value.slice(0, 12).toUpperCase(),
                  )
                }
                placeholder={region.domestic ? "Enter 6-digit PIN" : "Enter postal code"}
                className="w-full border border-charcoal/15 bg-transparent px-3 py-3 text-sm outline-none"
                aria-label={region.domestic ? "Indian PIN code" : "Postal code"}
              />
              <Button type="button" variant="secondary" onClick={checkDelivery}>
                Check
              </Button>
            </div>
            {deliveryNote ? <p className="mt-2 text-sm text-muted">{deliveryNote}</p> : null}
            {!deliveryNote && shippingPreview.customsNotice ? (
              <p className="mt-2 text-xs leading-relaxed text-muted">{shippingPreview.customsNotice}</p>
            ) : null}
          </div>

          <div className="mt-10 space-y-4 text-sm">
            <details open className="border-b border-charcoal/10 pb-4">
              <summary className="cursor-pointer text-[11px] tracking-[0.18em] uppercase">
                Product Details
              </summary>
              <ul className="mt-3 space-y-2 text-muted">
                <li>Length: {product.length}</li>
                <li>Blouse: {product.blouse}</li>
                <li>Weave: {product.fabric}</li>
                {product.material ? <li>Fabric: {product.material}</li> : null}
                <li>Category: {product.collection.replace(/-/g, " ")}</li>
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
            <details className="border-b border-charcoal/10 pb-4">
              <summary className="cursor-pointer text-[11px] tracking-[0.18em] uppercase">
                Delivery information
              </summary>
              <p className="mt-3 text-muted">
                {shippingPreview.supported
                  ? `Shipping to ${region.name}: ${formatShippingEstimate(shippingPreview.estimate) ?? "Estimate confirmed at checkout"}.`
                  : shippingPreview.reason}
              </p>
            </details>
          </div>
        </div>
      </div>

      <section className="mt-20 border-t border-gold/20 bg-beige/30 px-0 py-14 md:mt-24 md:py-20">
        <div className="mx-auto max-w-3xl px-1 md:px-0">
          <p className="text-[11px] tracking-[0.24em] uppercase text-gold">Atelier Note</p>
          <h2 className="mt-3 font-display text-3xl text-emerald md:text-4xl">{story.heading}</h2>
          <p className="mt-4 font-display text-xl italic text-burgundy md:text-2xl">{story.lead}</p>
          <div className="ornament-rule mt-6 justify-start">
            <span className="ornament-diamond" />
          </div>
          <div className="mt-6 space-y-4 text-sm leading-relaxed text-muted md:text-base">
            {story.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 40)}>{paragraph}</p>
            ))}
          </div>
          <dl className="mt-10 grid gap-5 sm:grid-cols-2">
            {story.facts.map((fact) => (
              <div key={fact.label} className="border-t border-gold/25 pt-4">
                <dt className="text-[10px] tracking-[0.2em] uppercase text-gold">{fact.label}</dt>
                <dd className="mt-2 text-sm leading-relaxed text-espresso">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="mt-20">
        <h2 className="type-heading">You May Also Like</h2>
        <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
          {recommendations.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </section>

      {recentlyViewed.length > 0 ? (
        <section className="mt-16 pb-24 md:pb-0">
          <h2 className="type-heading">Recently Viewed</h2>
          <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
            {recentlyViewed.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      ) : null}

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-charcoal/10 bg-ivory/[0.98] p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:hidden">
        <div className="flex gap-2">
          <Button className="flex-1" onClick={addToBag}>
            Add to Bag · {formatMerchandisePrice(product.price)}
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
      </div>

      <AnimatePresence>
        {lightboxOpen ? (
          <motion.div
            className="fixed inset-0 z-[90] flex flex-col bg-espresso/95 text-champagne"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.28 }}
            role="dialog"
            aria-modal="true"
            aria-label="Product gallery"
          >
            <div className="flex items-center justify-between px-5 py-4 md:px-8">
              <p className="text-[11px] tracking-[0.2em] uppercase">
                {galleryCaption(activeImage, gallery.length)} · {activeImage + 1} /{" "}
                {gallery.length}
              </p>
              <button
                type="button"
                aria-label="Close gallery"
                onClick={() => setLightboxOpen(false)}
                className="flex h-10 w-10 items-center justify-center border border-gold/40"
              >
                <X className="h-5 w-5" strokeWidth={1.4} />
              </button>
            </div>
            <div
              className="relative mx-auto flex min-h-0 w-full max-w-5xl flex-1 items-center px-4 pb-6 touch-pan-y"
              onTouchStart={onGalleryTouchStart}
              onTouchEnd={onGalleryTouchEnd}
            >
              <motion.div
                key={gallery[activeImage]}
                className="relative mx-auto aspect-[3/4] w-full max-h-[78vh]"
                initial={reduce ? false : { opacity: 0.6 }}
                animate={{ opacity: 1 }}
                transition={{ duration: reduce ? 0 : 0.32, ease: [0.22, 1, 0.36, 1] }}
              >
                <Image
                  src={gallery[activeImage]}
                  alt={`${product.name} fullscreen`}
                  fill
                  className="object-contain"
                  sizes="100vw"
                  loading="eager"
                />
              </motion.div>
            </div>
            <div className="mx-auto flex max-w-5xl gap-2 overflow-x-auto px-4 pb-6">
              {gallery.map((image, index) => (
                <button
                  key={image}
                  type="button"
                  onClick={() => setActiveImage(index)}
                  className={cn(
                    "relative h-16 w-14 shrink-0 overflow-hidden border",
                    activeImage === index ? "border-gold" : "border-transparent opacity-70",
                  )}
                >
                  <Image src={image} alt="" fill className="object-cover" sizes="56px" />
                </button>
              ))}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
