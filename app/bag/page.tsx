"use client";

import Image from "next/image";
import Link from "next/link";
import { SiteShell } from "@/components/layout/SiteShell";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { useCartStore } from "@/store/cart-store";
import { getProductById } from "@/data/products";
import { formatINR } from "@/lib/utils";
import { Minus, Plus } from "lucide-react";

export default function BagPage() {
  const items = useCartStore((s) => s.items);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeItem = useCartStore((s) => s.removeItem);
  const subtotal = useCartStore((s) => s.subtotal());
  const discount = useCartStore((s) => s.discount());

  return (
    <SiteShell>
      <div className="container-luxury py-10 md:py-14">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Shopping Bag" }]} />
        <h1 className="font-display text-4xl md:text-5xl">Shopping Bag</h1>

        {items.length === 0 ? (
          <div className="mt-16 max-w-lg">
            <p className="font-display text-3xl">Your bag awaits its first drape.</p>
            <p className="mt-4 text-muted">
              Explore Banarasi heritage, bridal silks and contemporary elegance.
            </p>
            <Button href="/sarees" className="mt-8">
              Continue Shopping
            </Button>
          </div>
        ) : (
          <div className="mt-10 grid gap-12 lg:grid-cols-[1.3fr_0.7fr]">
            <ul className="space-y-8">
              {items.map((item) => {
                const product = getProductById(item.productId);
                if (!product) return null;
                return (
                  <li
                    key={`${item.productId}-${item.color}`}
                    className="flex gap-5 border-b border-charcoal/10 pb-8"
                  >
                    <div className="relative h-36 w-28 shrink-0 overflow-hidden bg-beige">
                      <Image
                        src={product.images[0]}
                        alt={product.name}
                        fill
                        className="object-cover"
                        sizes="112px"
                      />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <Link
                            href={`/products/${product.slug}`}
                            className="font-display text-2xl hover:text-burgundy"
                          >
                            {product.name}
                          </Link>
                          <p className="mt-1 text-sm text-muted">
                            {product.fabric} · {item.color}
                          </p>
                        </div>
                        <p>{formatINR(product.price * item.quantity)}</p>
                      </div>
                      <div className="mt-4 flex items-center gap-4">
                        <div className="inline-flex items-center border border-charcoal/15">
                          <button
                            type="button"
                            className="px-3 py-2"
                            onClick={() =>
                              updateQuantity(item.productId, item.color, item.quantity - 1)
                            }
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="min-w-8 text-center text-sm">{item.quantity}</span>
                          <button
                            type="button"
                            className="px-3 py-2"
                            onClick={() =>
                              updateQuantity(item.productId, item.color, item.quantity + 1)
                            }
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <button
                          type="button"
                          className="text-xs uppercase tracking-[0.16em] text-muted hover:text-burgundy"
                          onClick={() => removeItem(item.productId, item.color)}
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>

            <aside className="h-fit border border-charcoal/10 bg-beige/30 p-6">
              <h2 className="font-display text-2xl">Order Summary</h2>
              <div className="mt-6 space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted">Subtotal</span>
                  <span>{formatINR(subtotal)}</span>
                </div>
                {discount > 0 ? (
                  <div className="flex justify-between text-burgundy">
                    <span>Discount</span>
                    <span>-{formatINR(discount)}</span>
                  </div>
                ) : null}
                <div className="flex justify-between text-muted">
                  <span>Estimated delivery</span>
                  <span>3–6 days</span>
                </div>
                <div className="flex justify-between border-t border-charcoal/10 pt-3 text-base">
                  <span>Grand total</span>
                  <span className="font-medium">{formatINR(subtotal)}</span>
                </div>
              </div>
              <Button href="/checkout" className="mt-6 w-full">
                Proceed to Checkout
              </Button>
            </aside>
          </div>
        )}
      </div>
    </SiteShell>
  );
}
