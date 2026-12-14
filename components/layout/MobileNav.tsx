"use client";

import Link from "next/link";
import { useState } from "react";
import { ChevronDown, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { primaryNav } from "@/data/primary-nav";
import { PrivilegeMobilePanel } from "@/components/membership/PrivilegeMegaMenu";
import { useUiStore } from "@/store/ui-store";
import { cn } from "@/lib/utils";

export function MobileNav() {
  const open = useUiStore((s) => s.isMenuOpen);
  const close = useUiStore((s) => s.closeMenu);
  const [privilegeOpen, setPrivilegeOpen] = useState(false);

  const closeAll = () => {
    setPrivilegeOpen(false);
    close();
  };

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
            onClick={closeAll}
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
              <button type="button" onClick={closeAll} aria-label="Close navigation">
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="space-y-1">
              {primaryNav.map((item) =>
                item.label === "Privilege" ? (
                  <div key={item.label} className="border-b border-gold/15">
                    <button
                      type="button"
                      aria-expanded={privilegeOpen}
                      className="flex w-full items-center justify-between py-4 text-left text-sm tracking-[0.16em] uppercase text-champagne"
                      onClick={() => setPrivilegeOpen((value) => !value)}
                    >
                      Privilege
                      <ChevronDown
                        className={cn(
                          "h-4 w-4 transition-transform duration-300",
                          privilegeOpen && "rotate-180",
                        )}
                        strokeWidth={1.5}
                        aria-hidden
                      />
                    </button>
                    <PrivilegeMobilePanel
                      open={privilegeOpen}
                      onClose={closeAll}
                    />
                  </div>
                ) : (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={closeAll}
                    className="block border-b border-gold/15 py-4 text-sm tracking-[0.16em] uppercase text-champagne"
                  >
                    {item.label}
                  </Link>
                ),
              )}
            </nav>
            <div className="mt-8 space-y-3 text-sm text-muted-on-dark">
              <Link href="/account" onClick={closeAll} className="block hover:text-gold">
                Account
              </Link>
              <Link href="/wishlist" onClick={closeAll} className="block hover:text-gold">
                Wishlist
              </Link>
              <Link href="/contact" onClick={closeAll} className="block hover:text-gold">
                Contact
              </Link>
            </div>
          </motion.aside>
        </>
      ) : null}
    </AnimatePresence>
  );
}
