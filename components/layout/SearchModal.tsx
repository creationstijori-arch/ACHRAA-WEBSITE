"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Search, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useUiStore } from "@/store/ui-store";
import { searchProducts } from "@/data/products";
import { useFormatPrice } from "@/hooks/useFormatPrice";
import { textileLabel } from "@/lib/utils";

export function SearchModal() {
  const open = useUiStore((s) => s.isSearchOpen);
  const close = useUiStore((s) => s.closeSearch);
  const { formatMerchandisePrice } = useFormatPrice();
  const reduce = useReducedMotion();
  const [query, setQuery] = useState("");
  const activeQuery = open ? query : "";

  const results = useMemo(() => searchProducts(activeQuery).slice(0, 8), [activeQuery]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, close]);

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-[75] overflow-y-auto bg-ivory"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduce ? undefined : { opacity: 0 }}
          transition={{ duration: reduce ? 0 : 0.26, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="container-luxury py-8">
            <div className="flex items-center justify-between gap-4">
              <p className="text-[11px] tracking-[0.22em] uppercase text-gold">
                Search ACHRAA
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  close();
                }}
                aria-label="Close search"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-8 flex items-center gap-3 border-b border-charcoal/15 pb-4">
              <Search className="h-5 w-5 text-muted" />
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search Jamdani, Begumpuri, colours..."
                className="w-full bg-transparent text-2xl outline-none placeholder:text-muted/60 md:text-3xl"
              />
            </div>

            <div className="mt-8 grid gap-4 md:grid-cols-2">
              {results.map((product) => (
                <Link
                  key={product.id}
                  href={`/products/${product.slug}`}
                  onClick={() => {
                    setQuery("");
                    close();
                  }}
                  className="flex items-center justify-between border-b border-charcoal/10 py-4 transition hover:text-emerald"
                >
                  <div>
                    <p className="type-product text-base">{product.name}</p>
                    <p className="mt-1 text-sm text-muted">{textileLabel(product)}</p>
                  </div>
                  <p className="text-sm">{formatMerchandisePrice(product.price)}</p>
                </Link>
              ))}
            </div>

            {query ? (
              <Link
                href={`/search?q=${encodeURIComponent(query)}`}
                onClick={() => {
                  setQuery("");
                  close();
                }}
                className="mt-8 inline-flex text-[11px] tracking-[0.2em] uppercase text-emerald"
              >
                View all results
              </Link>
            ) : null}
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
