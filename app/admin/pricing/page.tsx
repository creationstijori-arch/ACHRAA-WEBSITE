"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { products } from "@/data/products";
import {
  DEFAULT_INTERNATIONAL_PRICE_MULTIPLIER,
  MAX_INTERNATIONAL_PRICE_MULTIPLIER,
  MIN_INTERNATIONAL_PRICE_MULTIPLIER,
  type PricingSettings,
} from "@/data/pricing";
import { formatINR } from "@/lib/commerce/currency";
import { merchandisePriceINR } from "@/lib/commerce/merchandise-pricing";
import type { RetailOrder } from "@/types/retail-order";

export default function AdminPricingPage() {
  const [authenticated, setAuthenticated] = useState<boolean | null>(null);
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState<string | null>(null);
  const [multiplier, setMultiplier] = useState(DEFAULT_INTERNATIONAL_PRICE_MULTIPLIER);
  const [savedAt, setSavedAt] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [orders, setOrders] = useState<RetailOrder[]>([]);
  const [saving, setSaving] = useState(false);

  const checkSession = useCallback(async () => {
    const res = await fetch("/api/admin/bulk/session");
    const data = await res.json();
    setAuthenticated(Boolean(data.authenticated));
  }, []);

  const loadSettings = useCallback(async () => {
    const res = await fetch("/api/admin/pricing");
    if (res.status === 401) {
      setAuthenticated(false);
      return;
    }
    const data = (await res.json()) as { ok?: boolean; settings?: PricingSettings };
    if (data.ok && data.settings) {
      setMultiplier(data.settings.internationalMultiplier);
      setSavedAt(data.settings.updatedAt);
    }
  }, []);

  const loadOrders = useCallback(async () => {
    const res = await fetch("/api/admin/orders");
    if (res.status === 401) {
      setAuthenticated(false);
      return;
    }
    const data = (await res.json()) as { ok?: boolean; orders?: RetailOrder[] };
    if (data.ok) setOrders(data.orders ?? []);
  }, []);

  useEffect(() => {
    void checkSession();
  }, [checkSession]);

  useEffect(() => {
    if (!authenticated) return;
    void loadSettings();
    void loadOrders();
  }, [authenticated, loadSettings, loadOrders]);

  const previewRows = useMemo(
    () =>
      products.slice(0, 24).map((product) => {
        const internationalINR = merchandisePriceINR(product.price, {
          domestic: false,
          multiplier,
        });
        return {
          id: product.id,
          name: product.name,
          catalogueINR: product.price,
          internationalINR,
        };
      }),
    [multiplier],
  );

  const login = async () => {
    setLoginError(null);
    const res = await fetch("/api/admin/bulk/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    const data = await res.json();
    if (!res.ok || !data.ok) {
      setLoginError(data.error ?? "Login failed");
      return;
    }
    setAuthenticated(true);
    setPassword("");
  };

  const saveMultiplier = async () => {
    setSaving(true);
    setMessage(null);
    try {
      const res = await fetch("/api/admin/pricing", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ internationalMultiplier: Number(multiplier) }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        error?: string;
        settings?: PricingSettings;
      };
      if (!res.ok || !data.ok || !data.settings) {
        setMessage(data.error ?? "Unable to save multiplier");
        return;
      }
      setMultiplier(data.settings.internationalMultiplier);
      setSavedAt(data.settings.updatedAt);
      setMessage("International multiplier saved.");
    } finally {
      setSaving(false);
    }
  };

  if (authenticated === null) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-ivory text-sm text-muted">
        Checking admin session…
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-ivory px-6">
        <div className="w-full max-w-md border border-charcoal/10 bg-white p-8 shadow-sm">
          <p className="text-[11px] tracking-[0.22em] uppercase text-gold">ACHRAA Admin</p>
          <h1 className="mt-3 font-display text-3xl">International Pricing</h1>
          <p className="mt-3 text-sm text-muted">
            Sign in with the existing admin password to edit the merchandise multiplier.
          </p>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mt-6 w-full border border-charcoal/15 px-3 py-3 text-sm outline-none"
            placeholder="Admin password"
          />
          {loginError ? <p className="mt-2 text-xs text-burgundy">{loginError}</p> : null}
          <button
            type="button"
            onClick={() => void login()}
            className="mt-5 w-full bg-espresso px-4 py-3 text-[11px] tracking-[0.18em] uppercase text-champagne"
          >
            Sign In
          </button>
          <Link href="/admin/bulk-orders" className="mt-4 block text-center text-xs text-muted">
            Bulk orders admin
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-ivory text-espresso">
      <div className="border-b border-charcoal/10 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <div>
            <p className="text-[11px] tracking-[0.22em] uppercase text-gold">Admin</p>
            <h1 className="font-display text-3xl">International Pricing</h1>
          </div>
          <div className="flex gap-4 text-xs tracking-[0.14em] uppercase">
            <Link href="/admin/bulk-orders" className="text-muted hover:text-espresso">
              Bulk Orders
            </Link>
            <button
              type="button"
              className="text-muted hover:text-espresso"
              onClick={async () => {
                await fetch("/api/admin/bulk/logout", { method: "POST" });
                setAuthenticated(false);
              }}
            >
              Sign Out
            </button>
          </div>
        </div>
      </div>

      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-10 lg:grid-cols-[0.9fr_1.1fr]">
        <section className="border border-charcoal/10 bg-white p-6">
          <h2 className="font-display text-2xl">Merchandise multiplier</h2>
          <p className="mt-3 text-sm text-muted">
            India always uses catalogue INR (1×). Outside India, product prices use catalogue INR ×
            this multiplier, then currency conversion. Shipping and taxes are never multiplied.
          </p>
          <label className="mt-6 block text-[11px] tracking-[0.16em] uppercase text-muted">
            International multiplier
            <input
              type="number"
              min={MIN_INTERNATIONAL_PRICE_MULTIPLIER}
              max={MAX_INTERNATIONAL_PRICE_MULTIPLIER}
              step={0.1}
              value={multiplier}
              onChange={(e) => setMultiplier(Number(e.target.value))}
              className="mt-2 w-full border border-charcoal/15 px-3 py-3 text-sm outline-none"
            />
          </label>
          <p className="mt-2 text-xs text-muted">
            Allowed range {MIN_INTERNATIONAL_PRICE_MULTIPLIER}–{MAX_INTERNATIONAL_PRICE_MULTIPLIER}.
            Default {DEFAULT_INTERNATIONAL_PRICE_MULTIPLIER}×.
          </p>
          {savedAt ? (
            <p className="mt-2 text-xs text-muted">Last saved {new Date(savedAt).toLocaleString()}</p>
          ) : null}
          {message ? <p className="mt-3 text-xs text-emerald">{message}</p> : null}
          <button
            type="button"
            disabled={saving}
            onClick={() => void saveMultiplier()}
            className="mt-6 bg-espresso px-5 py-3 text-[11px] tracking-[0.18em] uppercase text-champagne disabled:opacity-60"
          >
            {saving ? "Saving…" : "Save multiplier"}
          </button>

          <div className="mt-10 border-t border-charcoal/10 pt-6">
            <h3 className="font-display text-xl">Recent validated orders</h3>
            <ul className="mt-4 space-y-3 text-sm">
              {orders.length === 0 ? (
                <li className="text-muted">No retail orders saved yet.</li>
              ) : (
                orders.slice(0, 8).map((order) => (
                  <li key={order.id} className="border border-charcoal/10 px-3 py-3">
                    <p className="font-medium">
                      {order.id} · {order.pricing.formattedGrandTotal}
                    </p>
                    <p className="mt-1 text-xs text-muted">
                      {order.pricing.regionName} · {order.pricing.internationalMultiplier}× ·{" "}
                      {new Date(order.createdAt).toLocaleString()}
                    </p>
                  </li>
                ))
              )}
            </ul>
          </div>
        </section>

        <section className="border border-charcoal/10 bg-white p-6">
          <h2 className="font-display text-2xl">Product price preview</h2>
          <p className="mt-3 text-sm text-muted">
            Catalogue INR remains unchanged in product records. International INR is calculated live
            from the multiplier above.
          </p>
          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[520px] text-left text-sm">
              <thead>
                <tr className="border-b border-charcoal/10 text-[11px] tracking-[0.14em] uppercase text-muted">
                  <th className="py-2 pr-3">Product</th>
                  <th className="py-2 pr-3">INR (India)</th>
                  <th className="py-2">International INR ({multiplier}×)</th>
                </tr>
              </thead>
              <tbody>
                {previewRows.map((row) => (
                  <tr key={row.id} className="border-b border-charcoal/5">
                    <td className="py-3 pr-3">
                      <p className="font-medium">{row.name}</p>
                      <p className="text-xs text-muted">{row.id}</p>
                    </td>
                    <td className="py-3 pr-3">{formatINR(row.catalogueINR)}</td>
                    <td className="py-3">{formatINR(row.internationalINR)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}
