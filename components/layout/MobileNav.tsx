"use client";

import Link from "next/link";
import { X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { primaryNav } from "@/data/primary-nav";
import { useUiStore } from "@/store/ui-store";

export function MobileNav() {
  const open = useUiStore((s) => s.isMenuOpen);
  const close = useUiStore((s) => s.closeMenu);

  return (
    <AnimatePresence>
      {open ? (
        <>
          <motion.button
            type="button"
            aria-label="Close menu"
            className="fixed inset-0 z-[70] bg-espresso/60"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
          />
          <motion.aside
            className="fixed inset-y-0 left-0 z-[75] w-[88%] max-w-sm overflow-y-auto bg-espresso px-6 py-6 text-ivory"
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "tween", duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="mb-8 flex items-center justify-between">
              <p className="font-display text-2xl tracking-[0.28em] text-champagne">ACHRAA</p>
              <button type="button" onClick={close} aria-label="Close navigation">
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="space-y-1">
              {primaryNav.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={close}
                  className="block border-b border-gold/15 py-4 text-sm tracking-[0.16em] uppercase text-champagne"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <div className="mt-8 space-y-3 text-sm text-muted-on-dark">
              <Link href="/account" onClick={close} className="block hover:text-gold">
                Account
              </Link>
              <Link href="/wishlist" onClick={close} className="block hover:text-gold">
                Wishlist
              </Link>
              <Link href="/contact" onClick={close} className="block hover:text-gold">
                Contact
              </Link>
            </div>
          </motion.aside>
        </>
      ) : null}
    </AnimatePresence>
  );
}
