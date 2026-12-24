"use client";

import Image from "next/image";
import Link from "next/link";
import { X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useUiStore } from "@/store/ui-store";
import { useCartStore } from "@/store/cart-store";
import { useFormatPrice } from "@/hooks/useFormatPrice";
import { Button } from "@/components/ui/Button";
import { imagesForColor, purchasableColors, textileLabel } from "@/lib/utils";
import { useEffect, useState } from "react";

export function QuickViewModal() {
  const product = useUiStore((s) => s.quickViewProduct);
  const close = useUiStore((s) => s.closeQuickView);
  const addItem = useCartStore((s) => s.addItem);
  const { formatMerchandisePrice } = useFormatPrice();
  const reduce = useReducedMotion();
  const [colorOverride, setColorOverride] = useState<string | null>(null);
  const colorOptions = product ? purchasableColors(product) : [];
  const color = colorOverride ?? colorOptions[0]?.name ?? "";

  useEffect(() => {
    if (!product) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [product, close]);

  return (
    <AnimatePresence>
      {product ? (
        <motion.div
          className="fixed inset-0 z-[80] flex items-center justify-center p-4"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduce ? undefined : { opacity: 0 }}
          transition={{ duration: reduce ? 0 : 0.26, ease: [0.22, 1, 0.36, 1] }}
        >
          <button
            type="button"
            aria-label="Close quick view"
            className="absolute inset-0 bg-charcoal/55"
            onClick={() => {
              setColorOverride(null);
              close();
            }}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`Quick view ${product.name}`}
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: 6 }}
            transition={{ duration: reduce ? 0 : 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative grid max-h-[90vh] w-full max-w-4xl overflow-hidden bg-ivory md:grid-cols-2"
          >
            <button
              type="button"
              onClick={() => {
                setColorOverride(null);
                close();
              }}
              className="absolute right-4 top-4 z-10 text-charcoal"
              aria-label="Close"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="relative min-h-[320px] bg-beige">
              <Image
                src={imagesForColor(product, color)[0]}
                alt={product.name}
                fill
                className="object-cover"
                sizes="(max-width:768px) 100vw, 50vw"
              />
            </div>
            <div className="overflow-y-auto p-6 md:p-10">
              <p className="text-[11px] tracking-[0.22em] uppercase text-gold">
                {textileLabel(product)}
              </p>
              <h2 className="mt-2 text-2xl leading-tight font-normal tracking-[0.01em]">
                {product.name}
              </h2>
              <p className="mt-3 text-lg">{formatMerchandisePrice(product.price)}</p>
              <p className="mt-4 text-sm leading-relaxed text-muted">
                {product.shortDescription}
              </p>

              <div className="mt-6">
                <p className="text-[11px] tracking-[0.18em] uppercase text-muted">
                  Colour — {color}
                </p>
                {colorOptions.length > 1 ? (
                  <div className="mt-3 flex gap-2" role="radiogroup" aria-label="Colour">
                    {colorOptions.map((c) => (
                      <button
                        key={c.name}
                        type="button"
                        role="radio"
                        aria-checked={color === c.name}
                        aria-label={c.name}
                        onClick={() => setColorOverride(c.name)}
                        className={`h-7 w-7 rounded-full border-2 ${
                          color === c.name ? "border-charcoal" : "border-transparent"
                        }`}
                        style={{ backgroundColor: c.hex }}
                      />
                    ))}
                  </div>
                ) : null}
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button
                  onClick={() => {
                    addItem(product.id, color || colorOptions[0]?.name || "Default");
                    setColorOverride(null);
                    close();
                  }}
                >
                  Add to Bag
                </Button>
                <Button
                  href={`/products/${product.slug}`}
                  variant="secondary"
                  onClick={() => {
                    setColorOverride(null);
                    close();
                  }}
                >
                  Full Details
                </Button>
              </div>

              <Link
                href={`/products/${product.slug}`}
                onClick={() => {
                  setColorOverride(null);
                  close();
                }}
                className="mt-6 inline-block text-[11px] tracking-[0.18em] uppercase text-emerald"
              >
                View product page
              </Link>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
