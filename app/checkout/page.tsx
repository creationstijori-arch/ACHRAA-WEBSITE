"use client";

import { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { SiteShell } from "@/components/layout/SiteShell";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { useCartStore } from "@/store/cart-store";
import { getProductById } from "@/data/products";
import { INDIAN_STATES } from "@/lib/utils";
import { useCartMerchandiseTotals } from "@/hooks/useCartMerchandiseTotals";
import { useFormatPrice } from "@/hooks/useFormatPrice";
import { useActiveRegion } from "@/store/region-store";
import { formatShippingEstimate, getShippingQuoteINR } from "@/lib/commerce/shipping";
import { getMembershipTierById } from "@/data/membership";
import { useMembershipStore } from "@/store/membership-store";
import type { RegionCode } from "@/types/commerce";
import type { RetailOrder } from "@/types/retail-order";

type FormValues = {
  fullName: string;
  email: string;
  mobile: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  payment: string;
};

function buildSchema(domestic: boolean, paymentMethods: string[]) {
  return z.object({
    fullName: z.string().min(2, "Enter your full name"),
    email: z.string().email("Enter a valid email"),
    mobile: domestic
      ? z.string().regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit Indian mobile number")
      : z.string().min(7, "Enter a valid phone number").max(20),
    address: z.string().min(8, "Enter delivery address"),
    city: z.string().min(2, "Enter city"),
    state: z.string().min(2, domestic ? "Select state" : "Enter state / province / region"),
    pincode: domestic
      ? z.string().regex(/^\d{6}$/, "Enter a valid 6-digit PIN code")
      : z.string().min(3, "Enter a valid postal / ZIP code").max(12),
    payment: z
      .string()
      .refine((value) => paymentMethods.includes(value), "Select an available payment method"),
  });
}

export default function CheckoutPage() {
  const clearCart = useCartStore((s) => s.clearCart);
  const { items, merchandiseSubtotalINR } = useCartMerchandiseTotals();
  const [placedOrder, setPlacedOrder] = useState<RetailOrder | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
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
  const paymentMethods = shipping.paymentMethods?.length
    ? shipping.paymentMethods
    : ["Card"];
  const grandTotalINR =
    merchandiseSubtotalINR + (shipping.supported ? (shipping.chargeINR ?? 0) : 0);

  const schema = useMemo(
    () => buildSchema(Boolean(region.domestic), paymentMethods),
    [region.domestic, paymentMethods],
  );

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      payment: paymentMethods[0] ?? "Card",
      state: region.domestic ? "Maharashtra" : "",
    },
  });

  useEffect(() => {
    reset({
      fullName: "",
      email: "",
      mobile: "",
      address: "",
      city: "",
      state: region.domestic ? "Maharashtra" : "",
      pincode: "",
      payment: paymentMethods[0] ?? "Card",
    });
  }, [region.code, region.domestic, paymentMethods, reset]);

  const lines = useMemo(
    () =>
      items
        .map((item) => {
          const product = getProductById(item.productId);
          if (!product) return null;
          return { ...item, product };
        })
        .filter(Boolean),
    [items],
  );

  const onPlaceOrder = handleSubmit(async (values) => {
    setSubmitting(true);
    setSubmitError(null);
    try {
      const res = await fetch("/api/checkout/place-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          regionCode: region.code,
          paymentMethod: values.payment,
          vipFreeDeliveryEligible: vipFree,
          clientMerchandiseSubtotalINR: merchandiseSubtotalINR,
          clientGrandTotalINR: grandTotalINR,
          customer: {
            fullName: values.fullName,
            email: values.email,
            mobile: values.mobile,
            address: values.address,
            city: values.city,
            state: values.state,
            pincode: values.pincode,
          },
          lines: items.map((item) => ({
            productId: item.productId,
            color: item.color,
            quantity: item.quantity,
          })),
        }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        error?: string;
        order?: RetailOrder;
      };
      if (!res.ok || !data.ok || !data.order) {
        setSubmitError(data.error ?? "Unable to place order. Please try again.");
        return;
      }
      clearCart();
      setPlacedOrder(data.order);
    } catch {
      setSubmitError("Unable to place order. Please try again.");
    } finally {
      setSubmitting(false);
    }
  });

  if (placedOrder) {
    return (
      <SiteShell>
        <div className="container-narrow py-20 text-center">
          <p className="text-[11px] tracking-[0.24em] uppercase text-gold">Order received</p>
          <h1 className="mt-4 font-display text-4xl md:text-5xl">Thank you for choosing ACHRAA</h1>
          <p className="mx-auto mt-4 max-w-lg text-muted">
            Order {placedOrder.id} was validated server-side and saved with a locked pricing
            snapshot ({placedOrder.pricing.formattedGrandTotal}). No live payment gateway charge
            was processed.
          </p>
          <p className="mx-auto mt-3 max-w-lg text-xs text-muted">
            {placedOrder.pricing.regionName} · multiplier{" "}
            {placedOrder.pricing.internationalMultiplier}× · rate{" "}
            {placedOrder.pricing.exchangeRate} {placedOrder.pricing.currency}/INR
          </p>
          <Button href="/sarees" className="mt-8">
            Continue Shopping
          </Button>
        </div>
      </SiteShell>
    );
  }

  return (
    <SiteShell>
      <div className="container-luxury py-10 md:py-14">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Bag", href: "/bag" },
            { label: "Checkout" },
          ]}
        />
        <h1 className="font-display text-4xl md:text-5xl">Checkout</h1>
        <p className="mt-3 text-sm text-muted">
          Shipping destination: {region.flag} {region.name} · Display currency {region.currency}
          {isIndicative ? ` · ${rateLabel}` : ""}
          {!region.domestic ? " · International merchandise pricing applied" : ""}
        </p>

        {items.length === 0 ? (
          <div className="mt-12">
            <p className="text-muted">Your bag is empty.</p>
            <Button href="/sarees" className="mt-6">
              Shop Sarees
            </Button>
          </div>
        ) : (
          <form className="mt-10 grid gap-12 lg:grid-cols-[1.2fr_0.8fr]" onSubmit={onPlaceOrder}>
            <div className="space-y-8">
              <section>
                <h2 className="font-display text-2xl">Customer Information</h2>
                <div className="mt-5 grid gap-4 md:grid-cols-2">
                  <Field label="Full name" error={errors.fullName?.message}>
                    <input
                      className="w-full border border-charcoal/15 bg-transparent px-3 py-3 text-sm outline-none"
                      {...register("fullName")}
                    />
                  </Field>
                  <Field label="Email" error={errors.email?.message}>
                    <input
                      className="w-full border border-charcoal/15 bg-transparent px-3 py-3 text-sm outline-none"
                      type="email"
                      {...register("email")}
                    />
                  </Field>
                  <Field
                    label={region.domestic ? "Mobile" : "Phone"}
                    error={errors.mobile?.message}
                  >
                    <input
                      className="w-full border border-charcoal/15 bg-transparent px-3 py-3 text-sm outline-none"
                      placeholder={region.domestic ? "10-digit mobile" : "International phone"}
                      {...register("mobile")}
                    />
                  </Field>
                </div>
              </section>

              <section>
                <h2 className="font-display text-2xl">Delivery Address</h2>
                <div className="mt-5 grid gap-4 md:grid-cols-2">
                  <Field label="Address" error={errors.address?.message} className="md:col-span-2">
                    <textarea
                      className="min-h-24 w-full border border-charcoal/15 bg-transparent px-3 py-3 text-sm outline-none"
                      {...register("address")}
                    />
                  </Field>
                  <Field label="City" error={errors.city?.message}>
                    <input
                      className="w-full border border-charcoal/15 bg-transparent px-3 py-3 text-sm outline-none"
                      {...register("city")}
                    />
                  </Field>
                  <Field
                    label={region.domestic ? "State" : "State / Province / Region"}
                    error={errors.state?.message}
                  >
                    {region.domestic ? (
                      <select
                        className="w-full border border-charcoal/15 bg-transparent px-3 py-3 text-sm outline-none"
                        {...register("state")}
                      >
                        {INDIAN_STATES.map((state) => (
                          <option key={state} value={state}>
                            {state}
                          </option>
                        ))}
                      </select>
                    ) : (
                      <input
                        className="w-full border border-charcoal/15 bg-transparent px-3 py-3 text-sm outline-none"
                        {...register("state")}
                      />
                    )}
                  </Field>
                  <Field
                    label={region.domestic ? "PIN code" : "Postal / ZIP code"}
                    error={errors.pincode?.message}
                  >
                    <input
                      className="w-full border border-charcoal/15 bg-transparent px-3 py-3 text-sm outline-none"
                      {...register("pincode")}
                    />
                  </Field>
                </div>
              </section>

              <section>
                <h2 className="font-display text-2xl">Payment Method</h2>
                <p className="mt-2 text-sm text-muted">
                  Methods shown are configured for {region.name}. Totals are recalculated on the
                  server before the order is accepted. No live payment gateway is connected.
                </p>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {paymentMethods.map((method) => (
                    <label
                      key={method}
                      className="flex items-center gap-3 border border-charcoal/15 px-4 py-3 text-sm"
                    >
                      <input type="radio" value={method} {...register("payment")} />
                      {method}
                    </label>
                  ))}
                </div>
              </section>
            </div>

            <aside className="h-fit border border-charcoal/10 bg-beige/30 p-6">
              <h2 className="font-display text-2xl">Order Summary</h2>
              <p className="mt-2 text-xs tracking-[0.14em] uppercase text-gold">
                {region.flag} {region.name} · {region.currency}
              </p>
              {formatShippingEstimate(shipping.estimate) ? (
                <p className="mt-2 text-xs text-muted">
                  Delivery estimate: {formatShippingEstimate(shipping.estimate)}
                </p>
              ) : null}
              <ul className="mt-5 space-y-4 text-sm">
                {lines.map((line) =>
                  line ? (
                    <li key={`${line.productId}-${line.color}`} className="flex justify-between gap-4">
                      <span>
                        {line.product.name} × {line.quantity}
                      </span>
                      <span>{formatMerchandisePrice(line.product.price * line.quantity)}</span>
                    </li>
                  ) : null,
                )}
              </ul>
              <div className="mt-4 flex justify-between text-sm text-muted">
                <span>Subtotal</span>
                <span>{formatPrice(merchandiseSubtotalINR)}</span>
              </div>
              <div className="mt-2 flex justify-between text-sm text-muted">
                <span>Shipping</span>
                <span>
                  {!shipping.supported
                    ? "Unavailable"
                    : shipping.chargeINR === 0
                      ? shipping.freeApplied && vipFree && !region.domestic
                        ? "VIP complimentary"
                        : "Complimentary"
                      : formatPrice(shipping.chargeINR ?? 0)}
                </span>
              </div>
              {shipping.freeApplied && vipFree && !region.domestic ? (
                <p className="mt-2 text-xs text-emerald">
                  VIP free international delivery applied to shipping only — customs excluded.
                </p>
              ) : null}
              {shipping.customsNotice ? (
                <p className="mt-3 text-xs leading-relaxed text-muted">{shipping.customsNotice}</p>
              ) : null}
              {isIndicative ? (
                <p className="mt-3 text-xs text-burgundy">
                  Displayed totals use indicative FX. Final settlement currency depends on the
                  connected payment gateway when live payments are enabled.
                </p>
              ) : null}
              {submitError ? (
                <p className="mt-3 text-xs text-burgundy">{submitError}</p>
              ) : null}
              <div className="mt-6 flex justify-between border-t border-charcoal/10 pt-4">
                <span>Grand total</span>
                <span className="font-medium">{formatPrice(grandTotalINR)}</span>
              </div>
              <Button
                type="submit"
                className="mt-6 w-full"
                disabled={!shipping.supported || submitting}
              >
                {!shipping.supported
                  ? "Shipping Unavailable"
                  : submitting
                    ? "Validating…"
                    : "Place Order (Demo)"}
              </Button>
            </aside>
          </form>
        )}
      </div>
    </SiteShell>
  );
}

function Field({
  label,
  error,
  children,
  className,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <label className={`block text-sm ${className ?? ""}`}>
      <span className="mb-2 block text-[11px] tracking-[0.16em] uppercase text-muted">
        {label}
      </span>
      {children}
      {error ? <span className="mt-1 block text-xs text-emerald">{error}</span> : null}
    </label>
  );
}
