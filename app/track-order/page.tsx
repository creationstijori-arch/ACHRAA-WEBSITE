"use client";

import { useState } from "react";
import { SiteShell } from "@/components/layout/SiteShell";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";

export default function TrackOrderPage() {
  const [orderId, setOrderId] = useState("");
  const [message, setMessage] = useState("");

  return (
    <SiteShell>
      <div className="container-narrow py-10 md:py-14">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Track Order" }]} />
        <h1 className="font-display text-4xl md:text-5xl">Track Order</h1>
        <p className="mt-4 text-muted">
          Enter your order reference to view a mock delivery status for this frontend phase.
        </p>
        <form
          className="mt-8 flex flex-col gap-3 sm:flex-row"
          onSubmit={(e) => {
            e.preventDefault();
            if (!orderId.trim()) {
              setMessage("Please enter an order reference.");
              return;
            }
            setMessage(
              `Order ${orderId.toUpperCase()} is in transit. Estimated delivery in 3–6 business days.`,
            );
          }}
        >
          <input
            value={orderId}
            onChange={(e) => setOrderId(e.target.value)}
            placeholder="Order reference"
            className="w-full border border-charcoal/15 bg-transparent px-3 py-3 text-sm outline-none"
          />
          <Button type="submit">Track</Button>
        </form>
        {message ? <p className="mt-4 text-sm text-gold">{message}</p> : null}
      </div>
    </SiteShell>
  );
}
