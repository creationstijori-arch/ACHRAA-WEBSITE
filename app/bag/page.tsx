"use client";

import Image from "next/image";
import Link from "next/link";
import { SiteShell } from "@/components/layout/SiteShell";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { useCartStore } from "@/store/cart-store";
import { getProductById } from "@/data/products";
import { useCartMerchandiseTotals } from "@/hooks/useCartMerchandiseTotals";
import { useFormatPrice } from "@/hooks/useFormatPrice";
import { useActiveRegion } from "@/store/region-store";
import { formatShippingEstimate, getShippingQuoteINR } from "@/lib/commerce/shipping";
import { getMembershipTierById } from "@/data/membership";
import { useMembershipStore } from "@/store/membership-store";
import type { RegionCode } from "@/types/commerce";
import { Minus, Plus } from "lucide-react";
import { textileLabel } from "@/lib/utils";

export default function BagPage() {
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeItem = useCartStore((s) => s.removeItem);
  const { items, merchandiseSubtotalINR, catalogueDiscountINR } = useCartMerchandiseTotals();
  const { formatPrice, formatMerchandisePrice, isIndicative, rateLabel } = useFormatPrice();
  const region = useActiveRegion();
  const membershipTier = useMembershipStore((s) => s.tier);
  const membershipStatus = useMembershipStore((s) => s.status);
  const vipFree =
    membershipStatus === "active" &&
    Boolean(membershipTier && getMembershipTierById(membershipTier)?.freeDeliveryEligible);

  const shipping = getShippingQuoteINR(region.code as RegionCode, merchandiseSubtotalINR, {
    vipFreeDeliveryEligible: vipFree,
  });
  const shippingLabel = !shipping.supported
    ? "Unavailable"
    : shipping.chargeINR === 0
      ? "Complimentary"
      : formatPrice(shipping.chargeINR ?? 0);
  const deliveryLabel =
    formatShippingEstimate(shipping.estimate) ?? (region.domestic ? "3–6 days" : "See checkout");
  // Shipping is never multiplied — only merchandise uses the international rule.
  const grandTotal =
    merchandiseSubtotalINR + (shipping.supported ? (shipping.chargeINR ?? 0) : 0);

  return (
    <SiteShell>
      <div className="container-luxury py-10 md:py-14">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Shopping Bag" }]} />
        <h1 className="type-title">Shopping Bag</h1>
        <p className="mt-2 text-xs tracking-[0.14em] uppercase text-gold">
          {region.flag} {region.name} · {region.currency}
          {!region.domestic ? " · International merchandise pricing" : ""}
        </p>

        {items.length === 0 ? (
          <div className="mt-16 max-w-lg">
            <p className="type-heading">Your bag awaits its first drape.</p>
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
                            className="type-product text-base transition-colors hover:text-emerald"
                          >
                            {product.name}
                          </Link>
                          <p className="mt-1 text-sm text-muted">
                            {textileLabel(product)} · {item.color}
                          </p>
                        </div>
                        <p>{formatMerchandisePrice(product.price * item.quantity)}</p>
                      </div>
                      <div className="mt-4 flex items-center gap-4">
                        <div className="inline-flex items-center border border-charcoal/15">
                          <button
                            type="button"
                            className="px-3 py-2"
                            aria-label="Decrease quantity"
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
                            aria-label="Increase quantity"
                            onClick={() =>
                              updateQuantity(item.productId, item.color, item.quantity + 1)
                            }
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <button
                          type="button"
                          className="text-xs uppercase tracking-[0.16em] text-muted hover:text-emerald"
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
              <h2 className="type-heading">Order Summary</h2>
              <div className="mt-6 space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted">Subtotal</span>
                  <span>{formatPrice(merchandiseSubtotalINR)}</span>
                </div>
                {catalogueDiscountINR > 0 ? (
                  <div className="flex justify-between text-emerald">
                    <span>Catalogue savings</span>
                    <span>-{formatPrice(catalogueDiscountINR)}</span>
                  </div>
                ) : null}
                <div className="flex justify-between text-muted">
                  <span>Shipping</span>
                  <span>{shippingLabel}</span>
                </div>
                <div className="flex justify-between text-muted">
                  <span>Estimated delivery</span>
                  <span className="max-w-[55%] text-right">{deliveryLabel}</span>
                </div>
                {shipping.customsNotice ? (
                  <p className="text-xs leading-relaxed text-muted">{shipping.customsNotice}</p>
                ) : null}
                {isIndicative ? (
                  <p className="text-xs text-burgundy">{rateLabel}</p>
                ) : null}
                <div className="flex justify-between border-t border-charcoal/10 pt-3 text-base">
                  <span>Grand total</span>
                  <span className="font-medium">{formatPrice(grandTotal)}</span>
                </div>
              </div>
              <Button
                href={shipping.supported ? "/checkout" : "/international-shopping"}
                className="mt-6 w-full"
              >
                {shipping.supported ? "Proceed to Checkout" : "Shipping Unavailable"}
              </Button>
            </aside>
          </div>
        )}
      </div>
    </SiteShell>
  );
}
