"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  BUDGET_TIERS,
  BULK_CATEGORIES,
  BULK_STATUS_LABELS,
  MEMBER_QUANTITY_TIERS,
} from "@/data/bulk-order";
import { formatINR } from "@/lib/utils";
import type {
  BulkEnquiry,
  BulkEnquiryNote,
  BulkEnquiryStatus,
  BulkOrder,
  BulkOrderPayment,
  BulkQuotation,
  BulkQuotationItem,
} from "@/types/bulk-order";

type AdminBundle = {
  enquiry: BulkEnquiry;
  quotation: BulkQuotation | null;
  notes: BulkEnquiryNote[];
  payment: BulkOrderPayment | null;
  order: BulkOrder | null;
};

const emptyItem = (): BulkQuotationItem => ({
  id: `tmp_${Math.random().toString(36).slice(2, 8)}`,
  productName: "",
  category: "Banarasi Sarees",
  quantity: 1,
  unitPriceINR: 0,
});

export default function AdminBulkOrdersPage() {
  const [authenticated, setAuthenticated] = useState<boolean | null>(null);
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState<string | null>(null);
  const [items, setItems] = useState<AdminBundle[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [q, setQ] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [membershipFilter, setMembershipFilter] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [noteBody, setNoteBody] = useState("");
  const [quoteItems, setQuoteItems] = useState<BulkQuotationItem[]>([emptyItem()]);
  const [charges, setCharges] = useState({
    customisationChargesINR: 0,
    packagingChargesINR: 0,
    shippingChargesINR: 0,
    taxINR: 0,
    estimatedDispatchDate: "",
    estimatedDeliveryTimeline: "",
    paymentTerms: "50% advance · balance before dispatch",
    conditions: "",
    validityDays: 14,
  });
  const [paymentAmount, setPaymentAmount] = useState(0);
  const [paymentRef, setPaymentRef] = useState("");

  const selected = items.find((item) => item.enquiry.id === selectedId) || null;

  const totals = useMemo(() => {
    const subtotal = quoteItems.reduce(
      (sum, item) => sum + item.quantity * item.unitPriceINR,
      0,
    );
    const total =
      subtotal +
      charges.customisationChargesINR +
      charges.packagingChargesINR +
      charges.shippingChargesINR +
      charges.taxINR;
    return { subtotal, total };
  }, [quoteItems, charges]);

  const checkSession = useCallback(async () => {
    const res = await fetch("/api/admin/bulk/session");
    const data = await res.json();
    setAuthenticated(Boolean(data.authenticated));
  }, []);

  const load = useCallback(async () => {
    const params = new URLSearchParams();
    if (q) params.set("q", q);
    if (statusFilter) params.set("status", statusFilter);
    if (membershipFilter) params.set("membership", membershipFilter);
    const res = await fetch(`/api/admin/bulk/enquiries?${params.toString()}`);
    if (res.status === 401) {
      setAuthenticated(false);
      return;
    }
    const data = await res.json();
    if (data.ok) {
      setItems(data.items);
      if (!selectedId && data.items[0]) setSelectedId(data.items[0].enquiry.id);
    }
  }, [q, statusFilter, membershipFilter, selectedId]);

  useEffect(() => {
    void checkSession();
  }, [checkSession]);

  useEffect(() => {
    if (authenticated) void load();
  }, [authenticated, load]);

  useEffect(() => {
    if (!selected) return;
    if (selected.quotation) {
      setQuoteItems(selected.quotation.items);
      setCharges({
        customisationChargesINR: selected.quotation.customisationChargesINR,
        packagingChargesINR: selected.quotation.packagingChargesINR,
        shippingChargesINR: selected.quotation.shippingChargesINR,
        taxINR: selected.quotation.taxINR,
        estimatedDispatchDate: selected.quotation.estimatedDispatchDate || "",
        estimatedDeliveryTimeline: selected.quotation.estimatedDeliveryTimeline || "",
        paymentTerms: selected.quotation.paymentTerms || "",
        conditions: selected.quotation.conditions || "",
        validityDays: selected.quotation.validityDays,
      });
      setPaymentAmount(selected.quotation.totalINR);
    } else {
      setQuoteItems([emptyItem()]);
      setPaymentAmount(0);
    }
  }, [selected]);

  const login = async () => {
    setLoginError(null);
    const res = await fetch("/api/admin/bulk/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    const data = await res.json();
    if (!data.ok) {
      setLoginError(data.error || "Login failed");
      return;
    }
    setAuthenticated(true);
  };

  const logout = async () => {
    await fetch("/api/admin/bulk/logout", { method: "POST" });
    setAuthenticated(false);
  };

  const saveQuotation = async (send: boolean) => {
    if (!selected) return;
    setMessage(null);
    const res = await fetch("/api/admin/bulk/quotations", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        enquiryId: selected.enquiry.id,
        draft: !send,
        send,
        items: quoteItems,
        ...charges,
      }),
    });
    const data = await res.json();
    if (!data.ok) {
      setMessage(data.error || "Quotation save failed");
      return;
    }
    setMessage(send ? "Quotation sent to customer." : "Draft quotation saved.");
    await load();
  };

  const addNote = async () => {
    if (!selected || !noteBody.trim()) return;
    await fetch(`/api/admin/bulk/enquiries/${selected.enquiry.id}/notes`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ body: noteBody }),
    });
    setNoteBody("");
    await load();
  };

  const updateStatus = async (status: BulkEnquiryStatus) => {
    if (!selected) return;
    await fetch(`/api/admin/bulk/enquiries/${selected.enquiry.id}/status`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    await load();
  };

  const recordPayment = async (verify: boolean) => {
    if (!selected) return;
    setMessage(null);
    const res = await fetch("/api/admin/bulk/payments", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        enquiryId: selected.enquiry.id,
        amountINR: paymentAmount || totals.total,
        reference: paymentRef,
        verify,
      }),
    });
    const data = await res.json();
    if (!data.ok) {
      setMessage(data.error || "Payment update failed");
      return;
    }
    setMessage(
      verify
        ? "Payment verified and bulk order confirmed."
        : "Awaiting payment recorded.",
    );
    await load();
  };

  if (authenticated === null) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-espresso text-champagne">
        Checking atelier access…
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-espresso px-5 text-champagne">
        <div className="w-full max-w-md border border-gold/30 bg-[#1b1411] p-8">
          <p className="text-[11px] tracking-[0.28em] uppercase text-gold">ACHRAA Atelier</p>
          <h1 className="mt-3 font-display text-4xl">Bulk Orders Admin</h1>
          <p className="mt-3 text-sm text-champagne/65">
            Protected workspace for enquiry review and quotations. Default prototype password:
            achraa-admin
          </p>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mt-6 w-full border border-gold/30 bg-transparent px-3 py-3 text-sm outline-none"
            placeholder="Admin password"
          />
          {loginError ? <p className="mt-2 text-sm text-burgundy">{loginError}</p> : null}
          <button
            type="button"
            onClick={() => void login()}
            className="mt-6 w-full border border-gold/70 px-5 py-3 text-[11px] tracking-[0.24em] uppercase text-champagne hover:bg-gold hover:text-espresso"
          >
            Enter
          </button>
          <Link href="/bulk-order" className="mt-4 block text-center text-xs text-champagne/50">
            Back to Bulk Order
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-ivory text-espresso">
      <header className="border-b border-gold/30 bg-espresso px-5 py-4 text-champagne md:px-8">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-[11px] tracking-[0.24em] uppercase text-gold">Admin</p>
            <h1 className="font-display text-3xl">Bulk Orders</h1>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/admin/pricing" className="text-xs tracking-[0.16em] uppercase text-champagne/70">
              International Pricing
            </Link>
            <Link href="/bulk-order" className="text-xs tracking-[0.16em] uppercase text-champagne/70">
              Public Page
            </Link>
            <button
              type="button"
              onClick={() => void logout()}
              className="text-xs tracking-[0.16em] uppercase text-gold"
            >
              Sign Out
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl gap-6 px-5 py-8 lg:grid-cols-[340px_1fr] md:px-8">
        <aside className="space-y-4">
          <div className="space-y-2 border border-gold/30 bg-white/50 p-4">
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search name / ID / email"
              className="w-full border border-espresso/15 px-3 py-2 text-sm outline-none focus:border-gold"
            />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full border border-espresso/15 px-3 py-2 text-sm outline-none"
            >
              <option value="">All statuses</option>
              {Object.entries(BULK_STATUS_LABELS).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
            <select
              value={membershipFilter}
              onChange={(e) => setMembershipFilter(e.target.value)}
              className="w-full border border-espresso/15 px-3 py-2 text-sm outline-none"
            >
              <option value="">All customers</option>
              <option value="member">Members</option>
              <option value="non_member">Non-members</option>
            </select>
            <button
              type="button"
              onClick={() => void load()}
              className="w-full border border-emerald bg-emerald px-3 py-2 text-[11px] tracking-[0.18em] uppercase text-ivory"
            >
              Refresh
            </button>
          </div>

          <div className="max-h-[70vh] space-y-2 overflow-y-auto">
            {items.map(({ enquiry }) => (
              <button
                key={enquiry.id}
                type="button"
                onClick={() => setSelectedId(enquiry.id)}
                className={`w-full border px-3 py-3 text-left transition ${
                  selectedId === enquiry.id
                    ? "border-gold bg-rose-gold/40"
                    : "border-espresso/10 bg-white/40 hover:border-gold/50"
                }`}
              >
                <p className="text-[10px] tracking-[0.16em] uppercase text-gold">{enquiry.id}</p>
                <p className="mt-1 text-sm font-medium">{enquiry.fullName}</p>
                <p className="text-xs text-muted">{BULK_STATUS_LABELS[enquiry.status]}</p>
              </button>
            ))}
          </div>
        </aside>

        <main className="space-y-6">
          {message ? (
            <p className="border border-gold/30 bg-rose-gold/30 px-4 py-3 text-sm">{message}</p>
          ) : null}

          {!selected ? (
            <p className="text-sm text-muted">Select an enquiry to review.</p>
          ) : (
            <>
              <section className="border border-gold/30 bg-white/60 p-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="text-[11px] tracking-[0.2em] uppercase text-gold">
                      {selected.enquiry.id}
                    </p>
                    <h2 className="mt-2 font-display text-3xl">{selected.enquiry.fullName}</h2>
                    <p className="mt-1 text-sm text-muted">
                      {selected.enquiry.email} · {selected.enquiry.phone}
                    </p>
                    <p className="mt-2 text-sm">
                      {MEMBER_QUANTITY_TIERS.find((t) => t.value === selected.enquiry.quantityTier)
                        ?.label}{" "}
                      ·{" "}
                      {
                        BUDGET_TIERS.find((t) => t.value === selected.enquiry.budgetTier)
                          ?.label
                      }
                    </p>
                    <p className="mt-1 text-sm text-muted">
                      {selected.enquiry.categories
                        .map(
                          (c) => BULK_CATEGORIES.find((item) => item.value === c)?.label || c,
                        )
                        .join(", ")}
                    </p>
                    <p className="mt-2 text-xs uppercase tracking-[0.14em] text-emerald">
                      {selected.enquiry.membershipVerified
                        ? `Verified member (${selected.enquiry.membershipTier})`
                        : "Non-member (server verified)"}
                    </p>
                  </div>
                  <select
                    value={selected.enquiry.status}
                    onChange={(e) => void updateStatus(e.target.value as BulkEnquiryStatus)}
                    className="border border-espresso/15 px-3 py-2 text-sm outline-none"
                  >
                    {Object.entries(BULK_STATUS_LABELS).map(([value, label]) => (
                      <option key={value} value={value}>
                        {label}
                      </option>
                    ))}
                  </select>
                </div>
                {selected.enquiry.message ? (
                  <p className="mt-4 text-sm leading-relaxed text-muted">
                    {selected.enquiry.message}
                  </p>
                ) : null}
                {selected.enquiry.revisionComment ? (
                  <p className="mt-3 border border-burgundy/20 bg-burgundy/5 p-3 text-sm text-burgundy">
                    Revision request: {selected.enquiry.revisionComment}
                  </p>
                ) : null}
              </section>

              <section className="border border-gold/30 bg-white/60 p-6">
                <h3 className="font-display text-2xl">Internal Notes</h3>
                <div className="mt-3 space-y-2">
                  {selected.notes.map((note) => (
                    <p key={note.id} className="border border-espresso/10 px-3 py-2 text-sm">
                      <span className="text-xs text-gold">
                        {note.author} · {new Date(note.createdAt).toLocaleString()}
                      </span>
                      <br />
                      {note.body}
                    </p>
                  ))}
                </div>
                <textarea
                  value={noteBody}
                  onChange={(e) => setNoteBody(e.target.value)}
                  className="mt-3 min-h-20 w-full border border-espresso/15 px-3 py-2 text-sm outline-none"
                  placeholder="Stock, weaving lead time, packaging…"
                />
                <button
                  type="button"
                  onClick={() => void addNote()}
                  className="mt-3 border border-espresso/25 px-4 py-2 text-[11px] tracking-[0.16em] uppercase"
                >
                  Add Note
                </button>
              </section>

              <section className="border border-gold/30 bg-white/60 p-6">
                <h3 className="font-display text-2xl">Quotation Builder</h3>
                <div className="mt-4 space-y-4">
                  {quoteItems.map((item, index) => (
                    <div key={item.id} className="grid gap-2 border border-espresso/10 p-3 md:grid-cols-4">
                      <input
                        value={item.productName}
                        onChange={(e) =>
                          setQuoteItems((prev) =>
                            prev.map((row, i) =>
                              i === index ? { ...row, productName: e.target.value } : row,
                            ),
                          )
                        }
                        placeholder="Product / design"
                        className="border border-espresso/15 px-2 py-2 text-sm md:col-span-2"
                      />
                      <input
                        value={item.category}
                        onChange={(e) =>
                          setQuoteItems((prev) =>
                            prev.map((row, i) =>
                              i === index ? { ...row, category: e.target.value } : row,
                            ),
                          )
                        }
                        placeholder="Category"
                        className="border border-espresso/15 px-2 py-2 text-sm"
                      />
                      <div className="grid grid-cols-2 gap-2">
                        <input
                          type="number"
                          value={item.quantity}
                          onChange={(e) =>
                            setQuoteItems((prev) =>
                              prev.map((row, i) =>
                                i === index
                                  ? { ...row, quantity: Number(e.target.value) || 0 }
                                  : row,
                              ),
                            )
                          }
                          placeholder="Qty"
                          className="border border-espresso/15 px-2 py-2 text-sm"
                        />
                        <input
                          type="number"
                          value={item.unitPriceINR}
                          onChange={(e) =>
                            setQuoteItems((prev) =>
                              prev.map((row, i) =>
                                i === index
                                  ? { ...row, unitPriceINR: Number(e.target.value) || 0 }
                                  : row,
                              ),
                            )
                          }
                          placeholder="Unit ₹"
                          className="border border-espresso/15 px-2 py-2 text-sm"
                        />
                      </div>
                    </div>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => setQuoteItems((prev) => [...prev, emptyItem()])}
                  className="mt-3 text-xs tracking-[0.16em] uppercase text-gold"
                >
                  + Add Line
                </button>

                <div className="mt-4 grid gap-3 md:grid-cols-2">
                  {(
                    [
                      ["customisationChargesINR", "Customisation ₹"],
                      ["packagingChargesINR", "Packaging ₹"],
                      ["shippingChargesINR", "Shipping ₹"],
                      ["taxINR", "Tax ₹"],
                    ] as const
                  ).map(([key, label]) => (
                    <label key={key} className="text-sm">
                      {label}
                      <input
                        type="number"
                        value={charges[key]}
                        onChange={(e) =>
                          setCharges((prev) => ({
                            ...prev,
                            [key]: Number(e.target.value) || 0,
                          }))
                        }
                        className="mt-1 w-full border border-espresso/15 px-2 py-2"
                      />
                    </label>
                  ))}
                  <label className="text-sm">
                    Estimated dispatch date
                    <input
                      type="date"
                      value={charges.estimatedDispatchDate}
                      onChange={(e) =>
                        setCharges((prev) => ({
                          ...prev,
                          estimatedDispatchDate: e.target.value,
                        }))
                      }
                      className="mt-1 w-full border border-espresso/15 px-2 py-2"
                    />
                  </label>
                  <label className="text-sm">
                    Delivery timeline
                    <input
                      value={charges.estimatedDeliveryTimeline}
                      onChange={(e) =>
                        setCharges((prev) => ({
                          ...prev,
                          estimatedDeliveryTimeline: e.target.value,
                        }))
                      }
                      className="mt-1 w-full border border-espresso/15 px-2 py-2"
                    />
                  </label>
                  <label className="text-sm md:col-span-2">
                    Payment terms
                    <input
                      value={charges.paymentTerms}
                      onChange={(e) =>
                        setCharges((prev) => ({ ...prev, paymentTerms: e.target.value }))
                      }
                      className="mt-1 w-full border border-espresso/15 px-2 py-2"
                    />
                  </label>
                  <label className="text-sm md:col-span-2">
                    Conditions
                    <textarea
                      value={charges.conditions}
                      onChange={(e) =>
                        setCharges((prev) => ({ ...prev, conditions: e.target.value }))
                      }
                      className="mt-1 min-h-20 w-full border border-espresso/15 px-2 py-2"
                    />
                  </label>
                </div>

                <p className="mt-4 text-sm">
                  Subtotal {formatINR(totals.subtotal)} · Total{" "}
                  <strong>{formatINR(totals.total)}</strong>
                </p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => void saveQuotation(false)}
                    className="border border-espresso/25 px-4 py-2 text-[11px] tracking-[0.16em] uppercase"
                  >
                    Save Draft
                  </button>
                  <button
                    type="button"
                    onClick={() => void saveQuotation(true)}
                    className="border border-emerald bg-emerald px-4 py-2 text-[11px] tracking-[0.16em] uppercase text-ivory"
                  >
                    Send Quotation
                  </button>
                </div>
              </section>

              <section className="border border-gold/30 bg-white/60 p-6">
                <h3 className="font-display text-2xl">Payment & Order Conversion</h3>
                <p className="mt-2 text-sm text-muted">
                  Payment is requested only after customer approval. No automatic charging.
                </p>
                <div className="mt-4 grid gap-3 md:grid-cols-2">
                  <label className="text-sm">
                    Amount ₹
                    <input
                      type="number"
                      value={paymentAmount}
                      onChange={(e) => setPaymentAmount(Number(e.target.value) || 0)}
                      className="mt-1 w-full border border-espresso/15 px-2 py-2"
                    />
                  </label>
                  <label className="text-sm">
                    Offline reference
                    <input
                      value={paymentRef}
                      onChange={(e) => setPaymentRef(e.target.value)}
                      className="mt-1 w-full border border-espresso/15 px-2 py-2"
                    />
                  </label>
                </div>
                <div className="mt-4 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => void recordPayment(false)}
                    className="border border-espresso/25 px-4 py-2 text-[11px] tracking-[0.16em] uppercase"
                  >
                    Mark Awaiting Payment
                  </button>
                  <button
                    type="button"
                    onClick={() => void recordPayment(true)}
                    className="border border-emerald bg-emerald px-4 py-2 text-[11px] tracking-[0.16em] uppercase text-ivory"
                  >
                    Verify Offline Payment & Confirm Order
                  </button>
                </div>
                {selected.payment ? (
                  <p className="mt-3 text-sm text-muted">
                    Payment {formatINR(selected.payment.amountINR)} ·{" "}
                    {selected.payment.verified ? "Verified" : "Pending"}
                  </p>
                ) : null}
                {selected.order ? (
                  <p className="mt-2 text-sm text-espresso">
                    Order {selected.order.id} · {BULK_STATUS_LABELS[selected.order.status]}
                  </p>
                ) : null}
              </section>
            </>
          )}
        </main>
      </div>
    </div>
  );
}
