"use client";

import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { getCurrency, regions } from "@/data/regions";
import { convertAndFormatINR } from "@/lib/commerce/currency";
import { useAuthStore } from "@/store/auth-store";
import { useCartStore } from "@/store/cart-store";
import { useRegionStore } from "@/store/region-store";
import { useUiStore } from "@/store/ui-store";
import type { RegionCode } from "@/types/commerce";
import { cn } from "@/lib/utils";

export function RegionSelector() {
  const reduce = useReducedMotion();
  const isOpen = useUiStore((s) => s.isRegionSelectorOpen);
  const closeSelector = useUiStore((s) => s.closeRegionSelector);
  const regionCode = useRegionStore((s) => s.regionCode);
  const setRegion = useRegionStore((s) => s.setRegion);
  const isLoggedIn = useAuthStore((s) => s.isLoggedIn);
  const setPreferredRegion = useAuthStore((s) => s.setPreferredRegion);
  const cartCount = useCartStore((s) => s.itemCount());
  const [query, setQuery] = useState("");
  const [pendingCode, setPendingCode] = useState<RegionCode | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return regions;
    return regions.filter(
      (region) =>
        region.name.toLowerCase().includes(q) ||
        region.currency.toLowerCase().includes(q) ||
        region.code.toLowerCase().includes(q),
    );
  }, [query]);

  const pendingRegion = pendingCode ? regions.find((region) => region.code === pendingCode) : null;
  const currentRegion = regions.find((region) => region.code === regionCode);

  const applyRegion = (code: RegionCode) => {
    const ok = setRegion(code);
    if (!ok) return;
    if (isLoggedIn) setPreferredRegion(code);
    setPendingCode(null);
    setQuery("");
    closeSelector();
  };

  const requestRegionChange = (code: RegionCode) => {
    const region = regions.find((item) => item.code === code);
    if (!region?.shippingSupported) return;

    const currencyChanges = region.currency !== currentRegion?.currency;
    const needsConfirm = cartCount > 0 && code !== regionCode && currencyChanges;

    if (needsConfirm) {
      setPendingCode(code);
      return;
    }

    applyRegion(code);
  };

  const handleClose = () => {
    setPendingCode(null);
    setQuery("");
    closeSelector();
  };

  return (
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          key="region-selector"
          className="fixed inset-0 z-[80] flex items-end justify-center bg-espresso/55 p-4 md:items-center"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <button
            type="button"
            aria-label="Close region selector"
            className="absolute inset-0 cursor-default"
            onClick={handleClose}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="region-selector-title"
            initial={reduce ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: 12 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden border border-gold/30 bg-ivory text-espresso shadow-2xl"
          >
            <div className="border-b border-gold/20 px-6 py-5 md:px-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[11px] tracking-[0.28em] uppercase text-gold">
                    International Atelier
                  </p>
                  <h2
                    id="region-selector-title"
                    className="mt-2 font-display text-3xl tracking-[0.06em] text-emerald md:text-4xl"
                  >
                    SELECT YOUR SHOPPING REGION
                  </h2>
                  <p className="mt-2 text-sm text-muted">
                    Current: {currentRegion?.flag} {currentRegion?.name} · {currentRegion?.currency}
                  </p>
                </div>
                <button
                  type="button"
                  aria-label="Close"
                  onClick={handleClose}
                  className="mt-1 text-espresso/70 transition hover:text-gold"
                >
                  <X className="h-5 w-5" strokeWidth={1.4} />
                </button>
              </div>

              <div className="relative mt-5">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
                <input
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search country or currency"
                  className="w-full border border-gold/30 bg-white/60 py-3 pl-10 pr-3 text-sm outline-none placeholder:text-muted focus:border-gold"
                  autoFocus
                />
              </div>
              <p className="mt-3 text-[11px] tracking-[0.08em] text-muted">
                Prices use INR as the base currency. International amounts use labelled mock
                exchange rates until a live FX feed is connected.
              </p>
            </div>

            {pendingRegion ? (
              <div className="border-b border-gold/20 bg-rose-gold/35 px-6 py-5 md:px-8">
                <p className="font-display text-2xl text-emerald">Confirm region change</p>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  Switching to {pendingRegion.flag} {pendingRegion.name} ({pendingRegion.currency})
                  will update displayed prices and shipping eligibility. Your cart (
                  {cartCount} {cartCount === 1 ? "item" : "items"}) will be preserved — base product
                  prices remain in INR.
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => applyRegion(pendingRegion.code as RegionCode)}
                    className="border border-emerald bg-emerald px-5 py-2.5 text-[11px] tracking-[0.2em] uppercase text-ivory transition hover:bg-forest"
                  >
                    Confirm change
                  </button>
                  <button
                    type="button"
                    onClick={() => setPendingCode(null)}
                    className="border border-espresso/25 px-5 py-2.5 text-[11px] tracking-[0.2em] uppercase text-espresso transition hover:border-gold hover:text-gold"
                  >
                    Keep current region
                  </button>
                </div>
              </div>
            ) : null}

            <div className="overflow-y-auto px-2 py-2 md:px-4">
              {filtered.length === 0 ? (
                <p className="px-4 py-10 text-center text-sm text-muted">
                  No supported shopping region matches your search.
                </p>
              ) : (
                <ul className="divide-y divide-gold/15">
                  {filtered.map((region) => {
                    const selected = region.code === regionCode;
                    const currency = getCurrency(region.currency);
                    const sample = convertAndFormatINR(10000, region.currency, {
                      locale: region.locale,
                    });
                    return (
                      <li key={region.code}>
                        <button
                          type="button"
                          disabled={!region.shippingSupported}
                          onClick={() => requestRegionChange(region.code as RegionCode)}
                          className={cn(
                            "flex w-full items-center gap-4 px-4 py-4 text-left transition",
                            selected ? "bg-rose-gold/45" : "hover:bg-rose-gold/25",
                            !region.shippingSupported && "cursor-not-allowed opacity-45",
                          )}
                        >
                          <span className="text-2xl" aria-hidden>
                            {region.flag}
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block font-display text-xl text-espresso">
                              {region.name}
                            </span>
                            <span className="mt-1 block text-xs tracking-[0.14em] uppercase text-muted">
                              {region.currency} ({currency.symbol})
                              {region.domestic ? " · Domestic" : " · International"}
                              {!region.shippingSupported ? " · Unavailable" : ""}
                            </span>
                            {!region.shippingSupported ? (
                              <span className="mt-1 block text-xs text-muted">
                                Shipping to this destination is not currently supported.
                              </span>
                            ) : region.customsNotice ? (
                              <span className="mt-1 block text-xs text-muted">
                                Customs/duties may apply
                              </span>
                            ) : null}
                          </span>
                          <span className="shrink-0 text-right">
                            {region.shippingSupported ? (
                              <>
                                <span className="block text-sm text-espresso">
                                  {sample.formatted}
                                </span>
                                <span className="mt-1 block text-[10px] tracking-[0.12em] uppercase text-gold">
                                  sample ₹10,000
                                </span>
                              </>
                            ) : (
                              <span className="text-[10px] tracking-[0.14em] uppercase text-muted">
                                Unsupported
                              </span>
                            )}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
