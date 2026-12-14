"use client";

import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { SiteShell } from "@/components/layout/SiteShell";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { useCartStore } from "@/store/cart-store";
import { getProductById } from "@/data/products";
import { INDIAN_STATES } from "@/lib/utils";
import { useFormatPrice } from "@/hooks/useFormatPrice";
import { useActiveRegion } from "@/store/region-store";
import { getShippingQuoteINR } from "@/lib/commerce/shipping";
import type { RegionCode } from "@/types/commerce";

const schema = z.object({
  fullName: z.string().min(2, "Enter your full name"),
  email: z.string().email("Enter a valid email"),
  mobile: z
    .string()
    .regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit Indian mobile number"),
  address: z.string().min(8, "Enter delivery address"),
  city: z.string().min(2, "Enter city"),
  state: z.string().min(2, "Select state"),
  pincode: z.string().regex(/^\d{6}$/, "Enter a valid 6-digit PIN code"),
  payment: z.enum(["upi", "card", "cod", "netbanking"]),
});

type FormValues = z.infer<typeof schema>;

export default function CheckoutPage() {
  const items = useCartStore((s) => s.items);
  const subtotal = useCartStore((s) => s.subtotal());
  const clearCart = useCartStore((s) => s.clearCart);
  const [placed, setPlaced] = useState(false);
  const { formatPrice, isIndicative, rateLabel } = useFormatPrice();
  const region = useActiveRegion();
  const shipping = getShippingQuoteINR(region.code as RegionCode, subtotal);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { payment: "upi", state: "Maharashtra" },
  });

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

  if (placed) {
    return (
      <SiteShell>
        <div className="container-narrow py-20 text-center">
          <p className="text-[11px] tracking-[0.24em] uppercase text-gold">Order received</p>
          <h1 className="mt-4 font-display text-4xl md:text-5xl">Thank you for choosing ACHRAA</h1>
          <p className="mx-auto mt-4 max-w-lg text-muted">
            This is a frontend demo checkout. No payment was processed. Your bag has been cleared
            locally.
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

        {items.length === 0 ? (
          <div className="mt-12">
            <p className="text-muted">Your bag is empty.</p>
            <Button href="/sarees" className="mt-6">
              Shop Sarees
            </Button>
          </div>
        ) : (
          <form
            className="mt-10 grid gap-12 lg:grid-cols-[1.2fr_0.8fr]"
            onSubmit={handleSubmit(() => {
              clearCart();
              setPlaced(true);
            })}
          >
            <div className="space-y-8">
              <section>
                <h2 className="font-display text-2xl">Customer Information</h2>
                <div className="mt-5 grid gap-4 md:grid-cols-2">
                  <Field label="Full name" error={errors.fullName?.message}>
                    <input className="w-full border border-charcoal/15 bg-transparent px-3 py-3 text-sm outline-none" {...register("fullName")} />
                  </Field>
                  <Field label="Email" error={errors.email?.message}>
                    <input className="w-full border border-charcoal/15 bg-transparent px-3 py-3 text-sm outline-none" type="email" {...register("email")} />
                  </Field>
                  <Field label="Mobile" error={errors.mobile?.message}>
                    <input
                      className="w-full border border-charcoal/15 bg-transparent px-3 py-3 text-sm outline-none"
                      placeholder="10-digit mobile"
                      {...register("mobile")}
                    />
                  </Field>
                </div>
              </section>

              <section>
                <h2 className="font-display text-2xl">Delivery Address</h2>
                <div className="mt-5 grid gap-4 md:grid-cols-2">
                  <Field label="Address" error={errors.address?.message} className="md:col-span-2">
                    <textarea className="min-h-24 w-full border border-charcoal/15 bg-transparent px-3 py-3 text-sm outline-none" {...register("address")} />
                  </Field>
                  <Field label="City" error={errors.city?.message}>
                    <input className="w-full border border-charcoal/15 bg-transparent px-3 py-3 text-sm outline-none" {...register("city")} />
                  </Field>
                  <Field label="State" error={errors.state?.message}>
                    <select className="w-full border border-charcoal/15 bg-transparent px-3 py-3 text-sm outline-none" {...register("state")}>
                      {INDIAN_STATES.map((state) => (
                        <option key={state} value={state}>
                          {state}
                        </option>
                      ))}
                    </select>
                  </Field>
                  <Field label="PIN code" error={errors.pincode?.message}>
                    <input className="w-full border border-charcoal/15 bg-transparent px-3 py-3 text-sm outline-none" {...register("pincode")} />
                  </Field>
                </div>
              </section>

              <section>
                <h2 className="font-display text-2xl">Payment Method</h2>
                <p className="mt-2 text-sm text-muted">
                  Mock UI only — no payment gateway is connected in Phase 1.
                </p>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {[
                    ["upi", "UPI"],
                    ["card", "Credit / Debit Card"],
                    ["cod", "Cash on Delivery"],
                    ["netbanking", "Net Banking"],
                  ].map(([value, label]) => (
                    <label
                      key={value}
                      className="flex items-center gap-3 border border-charcoal/15 px-4 py-3 text-sm"
                    >
                      <input type="radio" value={value} {...register("payment")} />
                      {label}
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
              <ul className="mt-5 space-y-4 text-sm">
                {lines.map((line) =>
                  line ? (
                    <li key={`${line.productId}-${line.color}`} className="flex justify-between gap-4">
                      <span>
                        {line.product.name} × {line.quantity}
                      </span>
                      <span>{formatPrice(line.product.price * line.quantity)}</span>
                    </li>
                  ) : null,
                )}
              </ul>
              <div className="mt-4 flex justify-between text-sm text-muted">
                <span>Shipping</span>
                <span>
                  {!shipping.supported
                    ? "Unavailable"
                    : shipping.chargeINR === 0
                      ? "Complimentary"
                      : formatPrice(shipping.chargeINR ?? 0)}
                </span>
              </div>
              {shipping.customsNotice ? (
                <p className="mt-3 text-xs leading-relaxed text-muted">{shipping.customsNotice}</p>
              ) : null}
              {isIndicative ? (
                <p className="mt-3 text-xs text-burgundy">{rateLabel}</p>
              ) : null}
              <div className="mt-6 flex justify-between border-t border-charcoal/10 pt-4">
                <span>Grand total</span>
                <span className="font-medium">
                  {formatPrice(subtotal + (shipping.supported ? shipping.chargeINR ?? 0 : 0))}
                </span>
              </div>
              <Button
                type="submit"
                className="mt-6 w-full"
                disabled={!shipping.supported}
              >
                {shipping.supported ? "Place Order" : "Shipping Unavailable"}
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
