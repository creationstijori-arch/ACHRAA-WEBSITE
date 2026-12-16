"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown, Search } from "lucide-react";
import { getCurrency, regions } from "@/data/regions";
import { convertAndFormatINR } from "@/lib/commerce/currency";
import { useAuthStore } from "@/store/auth-store";
import {
  suggestRegionFromLocale,
  useRegionStore,
} from "@/store/region-store";
import type { RegionCode } from "@/types/commerce";
import { cn } from "@/lib/utils";

function WelcomeBackdrop() {
  return (
    <>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(201,169,110,0.12),transparent_58%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.045]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(245,236,220,0.55) 1px, transparent 0)",
          backgroundSize: "22px 22px",
        }}
      />
    </>
  );
}

function WelcomeShell({ children }: { children?: React.ReactNode }) {
  return (
    <div
      className="fixed inset-0 z-[120] flex items-center justify-center overflow-y-auto bg-[#140e0c] px-5 py-10 text-champagne"
      role="presentation"
    >
      <WelcomeBackdrop />
      <div className="relative z-10 w-full max-w-md text-center">{children}</div>
    </div>
  );
}

/**
 * Global entry gate: the public site does not mount until a region is confirmed.
 * Mounted at Providers / SiteShell so every public route is covered.
 */
export function WelcomeRegionGate({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();
  const hasHydrated = useRegionStore((s) => s.hasHydrated);
  const hasConfirmedRegion = useRegionStore((s) => s.hasConfirmedRegion);
  const confirmRegion = useRegionStore((s) => s.confirmRegion);
  const isLoggedIn = useAuthStore((s) => s.isLoggedIn);
  const setPreferredRegion = useAuthStore((s) => s.setPreferredRegion);

  const [draftCode, setDraftCode] = useState<RegionCode | null>(null);
  const [suggestedCode, setSuggestedCode] = useState<RegionCode | null>(null);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [entering, setEntering] = useState(false);

  useEffect(() => {
    if (!hasHydrated || hasConfirmedRegion) return;
    setSuggestedCode(suggestRegionFromLocale());
  }, [hasHydrated, hasConfirmedRegion]);

  useEffect(() => {
    if (hasConfirmedRegion) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [hasConfirmedRegion]);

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

  const selected = draftCode ? regions.find((region) => region.code === draftCode) : null;
  const suggested = suggestedCode
    ? regions.find((region) => region.code === suggestedCode)
    : null;
  // Explicit pick required — locale suggestion alone does not unlock entry.
  const canEnter = Boolean(selected?.shippingSupported);

  const handleEnter = () => {
    if (!draftCode || !canEnter || entering) return;
    setEntering(true);
    const ok = confirmRegion(draftCode);
    if (!ok) {
      setEntering(false);
      return;
    }
    if (isLoggedIn) setPreferredRegion(draftCode);
  };

  // Resolving persisted preference — never paint the storefront underneath.
  if (!hasHydrated) {
    return (
      <WelcomeShell>
        <p className="font-display text-4xl tracking-[0.42em] text-champagne md:text-5xl">
          ACHRAA
        </p>
        <div className="mx-auto mt-6 h-px w-16 bg-gradient-to-r from-transparent via-gold to-transparent" />
        <p className="mt-10 text-[11px] tracking-[0.28em] uppercase text-champagne/45">
          Preparing your atelier experience
        </p>
      </WelcomeShell>
    );
  }

  // Returning visitor with a confirmed region — enter the existing site.
  if (hasConfirmedRegion) {
    return <>{children}</>;
  }

  return (
    <WelcomeShell>
      <motion.div
        key="welcome-gate"
        role="dialog"
        aria-modal="true"
        aria-labelledby="welcome-region-title"
        initial={reduce ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: entering ? 0 : 1, y: 0 }}
        transition={{ duration: reduce ? 0 : 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="font-display text-4xl tracking-[0.42em] text-champagne md:text-5xl">
          ACHRAA
        </p>
        <div className="mx-auto mt-6 h-px w-16 bg-gradient-to-r from-transparent via-gold to-transparent" />

        <h1
          id="welcome-region-title"
          className="mt-8 text-[11px] tracking-[0.32em] uppercase text-champagne/90 md:text-xs"
        >
          Welcome to ACHRAA
        </h1>
        <p className="mt-4 font-display text-xl italic text-gold/90 md:text-2xl">
          The Art of Indian Heritage.
        </p>

        <p className="mt-10 text-[11px] tracking-[0.22em] uppercase text-champagne/70">
          Select your country / region
        </p>

        <div className="relative mt-4 text-left">
          <button
            type="button"
            aria-expanded={open}
            aria-haspopup="listbox"
            onClick={() => setOpen((value) => !value)}
            className="flex w-full items-center justify-between border-b border-champagne/35 pb-3 text-left transition hover:border-gold"
          >
            <span className="flex min-w-0 items-center gap-3">
              {selected ? (
                <>
                  <span className="text-xl" aria-hidden>
                    {selected.flag}
                  </span>
                  <span className="truncate text-sm tracking-[0.08em] text-champagne">
                    {selected.name}
                    <span className="ml-2 text-champagne/55">
                      — {selected.currency} ({getCurrency(selected.currency).symbol})
                    </span>
                  </span>
                </>
              ) : (
                <span className="text-sm tracking-[0.08em] text-champagne/45">
                  Choose a shopping destination
                </span>
              )}
            </span>
            <ChevronDown
              className={cn(
                "h-4 w-4 shrink-0 text-gold transition-transform duration-300",
                open && "rotate-180",
              )}
              strokeWidth={1.4}
            />
          </button>

          <AnimatePresence>
            {open ? (
              <motion.div
                initial={reduce ? false : { opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -4 }}
                transition={{ duration: 0.22 }}
                className="absolute inset-x-0 top-[calc(100%+0.5rem)] z-20 max-h-72 overflow-hidden border border-gold/30 bg-[#1b1411] shadow-[0_24px_60px_rgba(0,0,0,0.45)]"
              >
                <div className="relative border-b border-gold/20 px-3 py-2">
                  <Search className="pointer-events-none absolute left-5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-champagne/45" />
                  <input
                    type="search"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder="Search country or currency"
                    className="w-full bg-transparent py-2 pl-8 pr-2 text-sm text-champagne outline-none placeholder:text-champagne/35"
                    autoFocus
                  />
                </div>
                <ul role="listbox" className="max-h-56 overflow-y-auto">
                  {filtered.length === 0 ? (
                    <li className="px-4 py-6 text-center text-sm text-champagne/50">
                      No matching destinations.
                    </li>
                  ) : (
                    filtered.map((region) => {
                      const currency = getCurrency(region.currency);
                      const active = region.code === draftCode;
                      const isSuggested = region.code === suggestedCode;
                      const sample = convertAndFormatINR(10000, region.currency, {
                        locale: region.locale,
                      });
                      return (
                        <li key={region.code}>
                          <button
                            type="button"
                            role="option"
                            aria-selected={active}
                            disabled={!region.shippingSupported}
                            onClick={() => {
                              if (!region.shippingSupported) return;
                              setDraftCode(region.code as RegionCode);
                              setOpen(false);
                              setQuery("");
                            }}
                            className={cn(
                              "flex w-full items-center gap-3 px-4 py-3 text-left transition",
                              active ? "bg-gold/15" : "hover:bg-champagne/5",
                              !region.shippingSupported && "cursor-not-allowed opacity-40",
                            )}
                          >
                            <span className="text-xl" aria-hidden>
                              {region.flag}
                            </span>
                            <span className="min-w-0 flex-1">
                              <span className="block text-sm text-champagne">
                                {region.name}
                                {isSuggested && !active ? (
                                  <span className="ml-2 text-[10px] tracking-[0.14em] uppercase text-gold/70">
                                    Suggested
                                  </span>
                                ) : null}
                              </span>
                              <span className="mt-0.5 block text-[10px] tracking-[0.16em] uppercase text-champagne/50">
                                {region.currency} ({currency.symbol})
                                {!region.shippingSupported
                                  ? " · Shipping unavailable"
                                  : ""}
                              </span>
                            </span>
                            {region.shippingSupported ? (
                              <span className="shrink-0 text-[11px] text-gold/80">
                                {sample.formatted}
                              </span>
                            ) : (
                              <span className="shrink-0 text-[10px] tracking-[0.12em] uppercase text-champagne/40">
                                Unsupported
                              </span>
                            )}
                          </button>
                        </li>
                      );
                    })
                  )}
                </ul>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>

        {selected && !selected.shippingSupported ? (
          <p className="mt-4 text-xs leading-relaxed text-champagne/55">
            Delivery to {selected.name} is not currently available. Please choose a supported
            shopping region.
          </p>
        ) : suggested && !selected ? (
          <p className="mt-4 text-[10px] tracking-[0.14em] uppercase text-champagne/40">
            Suggested: {suggested.flag} {suggested.name} — please select to continue
          </p>
        ) : (
          <p className="mt-4 text-[10px] tracking-[0.14em] uppercase text-champagne/40">
            Select a shopping destination to continue
          </p>
        )}

        <button
          type="button"
          disabled={!canEnter || entering}
          onClick={handleEnter}
          className={cn(
            "mt-10 w-full border px-8 py-3.5 text-[11px] tracking-[0.28em] uppercase transition",
            canEnter
              ? "border-gold/70 bg-transparent text-champagne hover:bg-gold hover:text-espresso"
              : "cursor-not-allowed border-champagne/20 text-champagne/30",
          )}
        >
          Enter ACHRAA
        </button>
      </motion.div>
    </WelcomeShell>
  );
}
