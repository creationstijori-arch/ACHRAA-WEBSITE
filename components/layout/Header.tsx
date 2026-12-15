"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ChevronDown, Heart, Menu, Search, ShoppingBag, User } from "lucide-react";
import { announcement, navigation } from "@/data/navigation";
import { primaryNavLeft, primaryNavRight } from "@/data/primary-nav";
import { MegaMenu } from "@/components/layout/MegaMenu";
import { MobileNav } from "@/components/layout/MobileNav";
import { PrivilegeMegaMenu } from "@/components/membership/PrivilegeMegaMenu";
import { useCartStore } from "@/store/cart-store";
import { useUiStore } from "@/store/ui-store";
import { useWishlistStore } from "@/store/wishlist-store";
import { useActiveRegion } from "@/store/region-store";
import { cn } from "@/lib/utils";

export function Header({ transparent = false }: { transparent?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [privilegeOpen, setPrivilegeOpen] = useState(false);
  const openMenu = useUiStore((s) => s.openMenu);
  const openSearch = useUiStore((s) => s.openSearch);
  const openRegionSelector = useUiStore((s) => s.openRegionSelector);
  const openCart = useCartStore((s) => s.openCart);
  const activeRegion = useActiveRegion();
  const cartCount = useCartStore((s) => s.itemCount());
  const wishlistCount = useWishlistStore((s) => s.ids.length);

  useEffect(() => {
    if (!transparent) return;
    const update = () => setScrolled(window.scrollY > 36);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [transparent]);

  const closePrivilege = () => setPrivilegeOpen(false);
  const togglePrivilege = () => {
    setActiveMenu(null);
    setPrivilegeOpen((open) => !open);
  };

  const solid = !transparent || scrolled || Boolean(activeMenu) || privilegeOpen;
  const overlay = transparent && !solid;
  const lightChrome = solid && !transparent;
  const ink = lightChrome ? "text-emerald" : "text-champagne";
  const mutedInk = lightChrome ? "text-emerald/80" : "text-champagne/90";

  return (
    <>
      <div
        className={cn(
          "z-50 w-full",
          transparent ? "fixed inset-x-0 top-0" : "sticky top-0",
        )}
      >
        <div
          className={cn(
            "px-4 py-2 text-center text-[10px] tracking-[0.2em] uppercase md:text-[11px]",
            "bg-espresso text-champagne",
          )}
        >
          {announcement}
        </div>

        <header
          className={cn(
            "relative transition-[background-color,color,border-color,backdrop-filter] duration-300 ease-out",
            overlay && "border-b border-transparent bg-transparent text-champagne",
            solid &&
              !transparent &&
              "border-b border-gold/25 bg-ivory/95 text-emerald backdrop-blur-md",
            solid &&
              transparent &&
              "border-b border-gold/20 bg-espresso/95 text-champagne backdrop-blur-md",
          )}
        >
          {overlay ? (
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-gradient-to-b from-espresso/70 via-espresso/25 to-transparent"
            />
          ) : null}

          {/* Keep primary nav above Privilege backdrop so About ACHRAA stays clickable */}
          <div className="container-luxury relative z-[70]">
            {/* Mobile / tablet bar */}
            <div className={cn("grid h-16 grid-cols-[1fr_auto_1fr] items-center lg:hidden", ink)}>
              <div className="flex items-center gap-3">
                <button type="button" aria-label="Open menu" onClick={openMenu}>
                  <Menu className="h-5 w-5" strokeWidth={1.4} />
                </button>
                <button type="button" aria-label="Search" onClick={openSearch}>
                  <Search className="h-5 w-5" strokeWidth={1.4} />
                </button>
                <button
                  type="button"
                  className="text-[11px] tracking-[0.18em] uppercase"
                  aria-label={`Shopping region ${activeRegion.name} ${activeRegion.currency}`}
                  onClick={openRegionSelector}
                >
                  {activeRegion.currency}
                </button>
              </div>
              <Link
                href="/"
                aria-label="ACHRAA home"
                className={cn(
                  "font-display text-[1.55rem] tracking-[0.36em]",
                  lightChrome ? "text-emerald" : "text-champagne",
                )}
              >
                ACHRAA
              </Link>
              <div className="flex items-center justify-end gap-3">
                <Link href="/wishlist" aria-label="Wishlist" className="relative">
                  <Heart className="h-5 w-5" strokeWidth={1.4} />
                  {wishlistCount > 0 ? (
                    <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-gold px-1 text-[10px] text-espresso">
                      {wishlistCount}
                    </span>
                  ) : null}
                </Link>
                <button type="button" aria-label="Shopping bag" onClick={openCart} className="relative">
                  <ShoppingBag className="h-5 w-5" strokeWidth={1.4} />
                  {cartCount > 0 ? (
                    <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-gold px-1 text-[10px] text-espresso">
                      {cartCount}
                    </span>
                  ) : null}
                </button>
              </div>
            </div>

            {/* Desktop DIVANI-inspired bar */}
            <div className="hidden h-[4.75rem] items-center justify-between gap-4 lg:flex">
              <div className={cn("flex min-w-[140px] items-center gap-5", ink)}>
                <button
                  type="button"
                  className={cn("text-[11px] tracking-[0.18em] uppercase", mutedInk)}
                  aria-label={`Shopping region ${activeRegion.name} ${activeRegion.currency}`}
                  onClick={openRegionSelector}
                >
                  {activeRegion.currency}
                </button>
                <button type="button" aria-label="Search" onClick={openSearch}>
                  <Search className="h-4 w-4" strokeWidth={1.4} />
                </button>
                <button type="button" aria-label="Open menu" onClick={openMenu}>
                  <Menu className="h-4 w-4" strokeWidth={1.4} />
                </button>
              </div>

              <nav className="flex flex-1 items-center justify-end gap-6 pr-8">
                {primaryNavLeft.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "text-[11px] tracking-[0.18em] uppercase transition hover:text-gold",
                      mutedInk,
                    )}
                    onMouseEnter={() => {
                      closePrivilege();
                      const match = navigation.find((n) => n.href === item.href || n.label === item.label);
                      setActiveMenu(match?.label ?? null);
                    }}
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>

              <Link
                href="/"
                aria-label="ACHRAA home"
                className={cn(
                  "shrink-0 px-4 font-display text-[2rem] tracking-[0.38em]",
                  lightChrome ? "text-emerald" : "text-champagne",
                  overlay && "drop-shadow-[0_2px_16px_rgba(0,0,0,0.55)]",
                )}
                onClick={closePrivilege}
              >
                ACHRAA
              </Link>

              <nav className="flex flex-1 items-center justify-start gap-6 pl-8">
                {primaryNavRight.map((item) =>
                  item.label === "Privilege" ? (
                    <button
                      key={item.label}
                      type="button"
                      aria-expanded={privilegeOpen}
                      aria-haspopup="dialog"
                      className={cn(
                        "inline-flex items-center gap-1.5 text-[11px] tracking-[0.18em] uppercase transition hover:text-gold",
                        privilegeOpen ? "text-gold" : mutedInk,
                      )}
                      onClick={togglePrivilege}
                      onMouseEnter={() => setActiveMenu(null)}
                    >
                      Privilege
                      <ChevronDown
                        className={cn(
                          "h-3.5 w-3.5 transition-transform duration-300",
                          privilegeOpen && "rotate-180",
                        )}
                        strokeWidth={1.5}
                        aria-hidden
                      />
                    </button>
                  ) : (
                    <Link
                      key={item.href + item.label}
                      href={item.href}
                      className={cn(
                        "relative z-[70] text-[11px] tracking-[0.18em] uppercase transition hover:text-gold",
                        mutedInk,
                      )}
                      onMouseEnter={() => {
                        closePrivilege();
                        const match = navigation.find(
                          (n) => n.href === item.href || n.label === item.label,
                        );
                        setActiveMenu(match?.label ?? null);
                      }}
                      onClick={() => {
                        closePrivilege();
                        setActiveMenu(null);
                      }}
                    >
                      {item.label}
                    </Link>
                  ),
                )}
              </nav>

              <div className="flex min-w-[140px] items-center justify-end gap-5">
                <Link href="/wishlist" aria-label="Wishlist" className="relative">
                  <Heart className="h-4 w-4" strokeWidth={1.4} />
                  {wishlistCount > 0 ? (
                    <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-gold px-1 text-[10px] text-espresso">
                      {wishlistCount}
                    </span>
                  ) : null}
                </Link>
                <Link href="/account" aria-label="Account">
                  <User className="h-4 w-4" strokeWidth={1.4} />
                </Link>
                <button type="button" aria-label="Shopping bag" onClick={openCart} className="relative">
                  <ShoppingBag className="h-4 w-4" strokeWidth={1.4} />
                  {cartCount > 0 ? (
                    <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-gold px-1 text-[10px] text-espresso">
                      {cartCount}
                    </span>
                  ) : null}
                </button>
              </div>
            </div>

            <MegaMenu
              active={privilegeOpen ? null : activeMenu}
              onClose={() => setActiveMenu(null)}
            />
          </div>
          <PrivilegeMegaMenu open={privilegeOpen} onClose={closePrivilege} />
        </header>
      </div>

      {transparent ? <div className="pointer-events-none h-0 w-full" aria-hidden /> : null}
      <MobileNav />
    </>
  );
}
