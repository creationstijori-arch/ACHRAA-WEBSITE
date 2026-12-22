"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useCartStore } from "@/store/cart-store";
import { getProductById } from "@/data/products";
import { useCartMerchandiseTotals } from "@/hooks/useCartMerchandiseTotals";
import { useFormatPrice } from "@/hooks/useFormatPrice";
import { Button } from "@/components/ui/Button";

export function CartDrawer() {
  const isOpen = useCartStore((s) => s.isOpen);
  const close = useCartStore((s) => s.closeCart);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeItem = useCartStore((s) => s.removeItem);
  const { items, merchandiseSubtotalINR, catalogueDiscountINR } = useCartMerchandiseTotals();
  const { formatPrice, formatMerchandisePrice } = useFormatPrice();
  const reduce = useReducedMotion();

  return (
    <AnimatePresence>
      {isOpen ? (
        <>
          <motion.button
            type="button"
            aria-label="Close bag"
            className="fixed inset-0 z-[80] bg-charcoal/45"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduce ? undefined : { opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={close}
          />
          <motion.aside
            className="fixed inset-y-0 right-0 z-[85] flex w-full max-w-md flex-col bg-ivory shadow-2xl"
            initial={reduce ? false : { x: "100%" }}
            animate={{ x: 0 }}
            exit={reduce ? undefined : { x: "100%" }}
            transition={{ type: "tween", duration: reduce ? 0 : 0.34, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center justify-between border-b border-charcoal/10 px-6 py-5">
              <h2 className="font-display text-2xl">Shopping Bag</h2>
              <button type="button" onClick={close} aria-label="Close">
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-6">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <p className="font-display text-3xl">Your bag is empty</p>
                  <p className="mt-3 max-w-xs text-sm text-muted">
                    Discover Banarasi, bridal and contemporary silks crafted for Indian elegance.
                  </p>
                  <Button href="/sarees" className="mt-8" onClick={close}>
                    Explore Sarees
                  </Button>
                </div>
              ) : (
                <ul className="space-y-6">
                  {items.map((item) => {
                    const product = getProductById(item.productId);
                    if (!product) return null;
                    return (
                      <li key={`${item.productId}-${item.color}`} className="flex gap-4">
                        <div className="relative h-28 w-20 shrink-0 overflow-hidden bg-beige">
                          <Image
                            src={product.images[0]}
                            alt={product.name}
                            fill
                            className="object-cover"
                            sizes="80px"
                          />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <Link
                                href={`/products/${product.slug}`}
                                onClick={close}
                                className="font-display text-lg leading-tight hover:text-emerald"
                              >
                                {product.name}
                              </Link>
                              <p className="mt-1 text-xs text-muted">{item.color}</p>
                            </div>
                            <button
                              type="button"
                              className="text-xs text-muted hover:text-emerald"
                              onClick={() => removeItem(item.productId, item.color)}
                            >
                              Remove
                            </button>
                          </div>
                          <div className="mt-3 flex items-center justify-between">
                            <div className="inline-flex items-center border border-charcoal/15">
                              <button
                                type="button"
                                className="px-2 py-1"
                                aria-label="Decrease quantity"
                                onClick={() =>
                                  updateQuantity(
                                    item.productId,
                                    item.color,
                                    item.quantity - 1,
                                  )
                                }
                              >
                                <Minus className="h-3 w-3" />
                              </button>
                              <span className="min-w-8 text-center text-sm">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                className="px-2 py-1"
                                aria-label="Increase quantity"
                                onClick={() =>
                                  updateQuantity(
                                    item.productId,
                                    item.color,
                                    item.quantity + 1,
                                  )
                                }
                              >
                                <Plus className="h-3 w-3" />
                              </button>
                            </div>
                            <p className="text-sm">
                              {formatMerchandisePrice(product.price * item.quantity)}
                            </p>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            {items.length > 0 ? (
              <div className="border-t border-charcoal/10 px-6 py-6">
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted">Subtotal</span>
                    <span>{formatPrice(merchandiseSubtotalINR)}</span>
                  </div>
                  {catalogueDiscountINR > 0 ? (
                    <div className="flex justify-between text-emerald">
                      <span>Savings</span>
                      <span>-{formatPrice(catalogueDiscountINR)}</span>
                    </div>
                  ) : null}
                  <div className="flex justify-between text-xs text-muted">
                    <span>Estimated delivery</span>
                    <span>3–6 business days</span>
                  </div>
                  <div className="flex justify-between border-t border-charcoal/10 pt-3 text-base">
                    <span>Grand total</span>
                    <span className="font-medium">{formatPrice(merchandiseSubtotalINR)}</span>
                  </div>
                </div>
                <div className="mt-5 grid gap-3">
                  <Button href="/checkout" onClick={close}>
                    Checkout
                  </Button>
                  <Button href="/bag" variant="secondary" onClick={close}>
                    View Bag
                  </Button>
                </div>
              </div>
            ) : null}
          </motion.aside>
        </>
      ) : null}
    </AnimatePresence>
  );
}
