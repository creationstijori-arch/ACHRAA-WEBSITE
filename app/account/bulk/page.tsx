"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { SiteShell } from "@/components/layout/SiteShell";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { BUDGET_TIERS, BULK_CATEGORIES, BULK_STATUS_LABELS, MEMBER_QUANTITY_TIERS } from "@/data/bulk-order";
import { formatINR } from "@/lib/utils";
import { useAuthStore } from "@/store/auth-store";
import type { BulkEnquiry, BulkOrder, BulkOrderPayment, BulkQuotation } from "@/types/bulk-order";

type Bundle = {
  enquiry: Omit<BulkEnquiry, "accessToken"> & { accessToken?: string };
  quotation: BulkQuotation | null;
  order: BulkOrder | null;
  payment: Pick<BulkOrderPayment, "id" | "amountINR" | "verified" | "method" | "verifiedAt"> | null;
};

const ACCESS_KEY = "achraa-bulk-access";

export default function MyBulkEnquiriesPage() {
  const isLoggedIn = useAuthStore((s) => s.isLoggedIn);
  const email = useAuthStore((s) => s.email);
  const [items, setItems] = useState<Bundle[]>([]);
  const [lookupId, setLookupId] = useState("");
  const [lookupToken, setLookupToken] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [revisionDrafts, setRevisionDrafts] = useState<Record<string, string>>({});
  const [busyId, setBusyId] = useState<string | null>(null);

  const loadStored = useCallback(async () => {
    setError(null);
    try {
      const stored = JSON.parse(localStorage.getItem(ACCESS_KEY) || "[]") as {
        enquiryId: string;
        accessToken: string;
        email?: string;
      }[];
      const filtered =
        isLoggedIn && email
          ? stored.filter((item) => !item.email || item.email.toLowerCase() === email.toLowerCase())
          : stored;

      const results: Bundle[] = [];
      for (const entry of filtered.slice(0, 12)) {
        const params = new URLSearchParams({
          enquiryId: entry.enquiryId,
          accessToken: entry.accessToken,
        });
        if (entry.email) params.set("email", entry.email);
        const res = await fetch(`/api/bulk/enquiries?${params.toString()}`);
        const data = await res.json();
        if (data.ok && data.items?.length) {
          results.push(
            ...data.items.map((item: Bundle) => ({
              ...item,
              enquiry: { ...item.enquiry, accessToken: entry.accessToken },
            })),
          );
        }
      }
      setItems(results);
    } catch {
      setError("Unable to load enquiries.");
    }
  }, [email, isLoggedIn]);

  useEffect(() => {
    void loadStored();
  }, [loadStored]);

  const lookup = async () => {
    setError(null);
    if (!lookupId || !lookupToken) {
      setError("Enter enquiry ID and access token.");
      return;
    }
    const params = new URLSearchParams({
      enquiryId: lookupId.trim(),
      accessToken: lookupToken.trim(),
    });
    const res = await fetch(`/api/bulk/enquiries?${params.toString()}`);
    const data = await res.json();
    if (!data.ok || !data.items?.length) {
      setError("Enquiry not found. Check your ID and access token.");
      return;
    }
    const bundle = {
      ...data.items[0],
      enquiry: { ...data.items[0].enquiry, accessToken: lookupToken.trim() },
    } as Bundle;
    setItems((prev) => {
      const next = [bundle, ...prev.filter((item) => item.enquiry.id !== bundle.enquiry.id)];
      return next;
    });
    try {
      const stored = JSON.parse(localStorage.getItem(ACCESS_KEY) || "[]") as unknown[];
      localStorage.setItem(
        ACCESS_KEY,
        JSON.stringify(
          [
            {
              enquiryId: bundle.enquiry.id,
              accessToken: lookupToken.trim(),
              email: bundle.enquiry.email,
            },
            ...stored,
          ].slice(0, 20),
        ),
      );
    } catch {
      /* ignore */
    }
  };

  const act = async (
    enquiryId: string,
    accessToken: string,
    action: "approve" | "request_revision",
  ) => {
    setBusyId(enquiryId);
    setError(null);
    try {
      const res = await fetch("/api/bulk/enquiries/action", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          enquiryId,
          accessToken,
          action,
          revisionComment: revisionDrafts[enquiryId],
        }),
      });
      const data = await res.json();
      if (!data.ok) {
        setError(data.error || "Action failed");
        return;
      }
      await loadStored();
    } finally {
      setBusyId(null);
    }
  };

  return (
    <SiteShell>
      <div className="container-luxury py-10 md:py-14">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Account", href: "/account" },
            { label: "My Bulk Enquiries" },
          ]}
        />
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="section-number">Account</p>
            <h1 className="mt-2 font-display text-4xl text-emerald md:text-5xl">
              My Bulk Enquiries
            </h1>
            <p className="mt-3 max-w-xl text-sm text-muted">
              Track quotations, approve details and follow production after payment verification.
            </p>
          </div>
          <Button href="/bulk-order" variant="secondary">
            New Bulk Enquiry
          </Button>
        </div>

        <div className="mt-10 grid gap-4 border border-gold/30 bg-rose-gold/25 p-5 md:grid-cols-[1fr_1fr_auto] md:items-end">
          <label className="text-sm text-espresso">
            Enquiry ID
            <input
              className="mt-2 w-full border border-espresso/15 bg-transparent px-3 py-3 text-sm outline-none focus:border-gold"
              value={lookupId}
              onChange={(e) => setLookupId(e.target.value)}
              placeholder="BE-…"
            />
          </label>
          <label className="text-sm text-espresso">
            Access Token
            <input
              className="mt-2 w-full border border-espresso/15 bg-transparent px-3 py-3 text-sm outline-none focus:border-gold"
              value={lookupToken}
              onChange={(e) => setLookupToken(e.target.value)}
              placeholder="Provided at submission"
            />
          </label>
          <Button type="button" onClick={() => void lookup()}>
            Retrieve
          </Button>
        </div>

        {error ? <p className="mt-4 text-sm text-burgundy">{error}</p> : null}

        <div className="mt-10 space-y-6">
          {items.length === 0 ? (
            <div className="border border-espresso/10 px-6 py-12 text-center text-sm text-muted">
              No bulk enquiries yet.{" "}
              <Link href="/bulk-order" className="text-gold underline-offset-4 hover:underline">
                Request a bulk order
              </Link>
              .
            </div>
          ) : (
            items.map(({ enquiry, quotation, order, payment }) => (
              <article key={enquiry.id} className="border border-gold/30 bg-ivory p-6 md:p-8">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="text-[11px] tracking-[0.2em] uppercase text-gold">{enquiry.id}</p>
                    <h2 className="mt-2 font-display text-3xl text-espresso">
                      {BULK_STATUS_LABELS[enquiry.status]}
                    </h2>
                    <p className="mt-2 text-sm text-muted">
                      {MEMBER_QUANTITY_TIERS.find((t) => t.value === enquiry.quantityTier)?.label} ·{" "}
                      {BUDGET_TIERS.find((t) => t.value === enquiry.budgetTier)?.label}
                    </p>
                    <p className="mt-1 text-sm text-muted">
                      {enquiry.categories
                        .map((c) => BULK_CATEGORIES.find((item) => item.value === c)?.label || c)
                        .join(", ")}
                    </p>
                    {enquiry.membershipVerified ? (
                      <p className="mt-2 text-xs uppercase tracking-[0.16em] text-emerald">
                        Member enquiry
                      </p>
                    ) : null}
                  </div>
                  <p className="text-xs text-muted">
                    Submitted {new Date(enquiry.createdAt).toLocaleString()}
                  </p>
                </div>

                {enquiry.message ? (
                  <p className="mt-5 text-sm leading-relaxed text-muted">{enquiry.message}</p>
                ) : null}

                {quotation ? (
                  <div className="mt-6 border border-gold/25 bg-rose-gold/20 p-5">
                    <p className="text-[11px] tracking-[0.2em] uppercase text-gold">
                      Quotation {quotation.id}
                    </p>
                    <ul className="mt-4 space-y-3">
                      {quotation.items.map((item) => (
                        <li
                          key={item.id}
                          className="flex flex-wrap items-baseline justify-between gap-2 text-sm"
                        >
                          <span>
                            {item.productName} · {item.quantity} pcs
                          </span>
                          <span>{formatINR(item.quantity * item.unitPriceINR)}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-4 space-y-1 border-t border-gold/20 pt-4 text-sm">
                      <p className="flex justify-between">
                        <span>Subtotal</span>
                        <span>{formatINR(quotation.subtotalINR)}</span>
                      </p>
                      <p className="flex justify-between text-muted">
                        <span>Customisation</span>
                        <span>{formatINR(quotation.customisationChargesINR)}</span>
                      </p>
                      <p className="flex justify-between text-muted">
                        <span>Packaging</span>
                        <span>{formatINR(quotation.packagingChargesINR)}</span>
                      </p>
                      <p className="flex justify-between text-muted">
                        <span>Shipping</span>
                        <span>{formatINR(quotation.shippingChargesINR)}</span>
                      </p>
                      <p className="flex justify-between text-muted">
                        <span>Tax</span>
                        <span>{formatINR(quotation.taxINR)}</span>
                      </p>
                      <p className="flex justify-between font-medium text-espresso">
                        <span>Total</span>
                        <span>{formatINR(quotation.totalINR)}</span>
                      </p>
                    </div>
                    {quotation.estimatedDeliveryTimeline ? (
                      <p className="mt-3 text-xs text-muted">
                        Delivery: {quotation.estimatedDeliveryTimeline}
                      </p>
                    ) : null}
                    {quotation.paymentTerms ? (
                      <p className="mt-1 text-xs text-muted">Payment terms: {quotation.paymentTerms}</p>
                    ) : null}
                    {quotation.conditions ? (
                      <p className="mt-1 text-xs text-muted">{quotation.conditions}</p>
                    ) : null}

                    {enquiry.status === "quotation_sent" ||
                    enquiry.status === "revision_requested" ? (
                      <div className="mt-5 space-y-3">
                        <textarea
                          className="min-h-24 w-full border border-espresso/15 bg-transparent px-3 py-3 text-sm outline-none focus:border-gold"
                          placeholder="Request revision notes (required for revision)"
                          value={revisionDrafts[enquiry.id] || ""}
                          onChange={(e) =>
                            setRevisionDrafts((prev) => ({
                              ...prev,
                              [enquiry.id]: e.target.value,
                            }))
                          }
                        />
                        <div className="flex flex-wrap gap-3">
                          <Button
                            type="button"
                            disabled={busyId === enquiry.id || !enquiry.accessToken}
                            onClick={() =>
                              enquiry.accessToken &&
                              void act(enquiry.id, enquiry.accessToken, "approve")
                            }
                          >
                            Approve Quotation
                          </Button>
                          <Button
                            type="button"
                            variant="secondary"
                            disabled={busyId === enquiry.id || !enquiry.accessToken}
                            onClick={() =>
                              enquiry.accessToken &&
                              void act(enquiry.id, enquiry.accessToken, "request_revision")
                            }
                          >
                            Request Revision
                          </Button>
                        </div>
                      </div>
                    ) : null}
                  </div>
                ) : (
                  <p className="mt-5 text-sm text-muted">
                    Quotation pending — our atelier team is reviewing your requirements.
                  </p>
                )}

                {payment ? (
                  <p className="mt-4 text-sm text-muted">
                    Payment: {formatINR(payment.amountINR)} ·{" "}
                    {payment.verified ? "Verified" : "Awaiting verification"}
                  </p>
                ) : null}

                {order ? (
                  <p className="mt-2 text-sm text-espresso">
                    Confirmed order {order.id} · {BULK_STATUS_LABELS[order.status]} ·{" "}
                    {formatINR(order.totalINR)}
                  </p>
                ) : null}
              </article>
            ))
          )}
        </div>
      </div>
    </SiteShell>
  );
}
