"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Heart, Search, ShoppingBag, User } from "lucide-react";
import { announcement, navigation } from "@/data/navigation";
import { primaryNavLeft, primaryNavRight } from "@/data/primary-nav";
import { MegaMenu } from "@/components/layout/MegaMenu";
import { MobileNav } from "@/components/layout/MobileNav";
import { useCartStore } from "@/store/cart-store";
import { useUiStore } from "@/store/ui-store";
import { useWishlistStore } from "@/store/wishlist-store";
import { useActiveRegion } from "@/store/region-store";
import { cn } from "@/lib/utils";

function MenuToggleIcon({ open }: { open: boolean }) {
  return (
    <span className="relative block h-3.5 w-[18px]" aria-hidden>
      <span
        className={cn(
          "absolute left-0 block h-px w-full bg-current transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
          open ? "top-[7px] rotate-45" : "top-0 rotate-0",
        )}
      />
      <span
        className={cn(
          "absolute left-0 top-[7px] block h-px w-full bg-current transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
          open ? "scale-x-0 opacity-0" : "scale-x-100 opacity-100",
        )}
      />
      <span
        className={cn(
          "absolute left-0 block h-px w-full bg-current transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
          open ? "top-[7px] -rotate-45" : "top-[14px] rotate-0",
        )}
      />
    </span>
  );
}

export function Header({ transparent = false }: { transparent?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const isMenuOpen = useUiStore((s) => s.isMenuOpen);
  const openMenu = useUiStore((s) => s.openMenu);
  const closeMenu = useUiStore((s) => s.closeMenu);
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

  const solid = !transparent || scrolled || Boolean(activeMenu) || isMenuOpen;
  const overlay = transparent && !solid;
  const lightChrome = solid && !transparent;
  const ink = lightChrome ? "text-emerald" : "text-champagne";
  const mutedInk = lightChrome ? "text-emerald/80" : "text-champagne/90";

  const toggleMenu = () => {
    setActiveMenu(null);
    if (isMenuOpen) closeMenu();
    else openMenu();
  };

  const openMegaFor = (label: string, href: string) => {
    // Prefer exact label match so Bridal is not shadowed by Wedding Collection
    // (both historically shared related bridal-dreams destinations).
    const byLabel = navigation.find((n) => n.label === label);
    const byHref = navigation.find((n) => n.href === href);
    const match = byLabel?.featured ? byLabel : byHref?.featured ? byHref : null;
    setActiveMenu(match?.label ?? null);
  };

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

          <div className="container-luxury relative z-[70]">
            {/* Compact tablet / mobile */}
            <div className={cn("relative grid h-16 grid-cols-[1fr_auto_1fr] items-center lg:hidden", ink)}>
              <div className="flex items-center gap-3.5">
                <button
                  type="button"
                  aria-label={isMenuOpen ? "Close menu" : "Open menu"}
                  aria-expanded={isMenuOpen}
                  onClick={toggleMenu}
                  className="flex h-9 w-9 items-center justify-center"
                >
                  <MenuToggleIcon open={isMenuOpen} />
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
                  "absolute left-1/2 -translate-x-1/2 font-display text-[1.55rem] tracking-[0.36em]",
                  lightChrome ? "text-emerald" : "text-champagne",
                )}
              >
                ACHRAA
              </Link>
              <div className="flex items-center justify-end gap-3.5">
                <Link href="/wishlist" aria-label="Wishlist" className="relative">
                  <Heart className="h-5 w-5" strokeWidth={1.4} />
                  {wishlistCount > 0 ? (
                    <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-gold px-1 text-[10px] text-espresso">
                      {wishlistCount}
                    </span>
                  ) : null}
                </Link>
                <Link href="/account" aria-label="Account">
                  <User className="h-5 w-5" strokeWidth={1.4} />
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

            {/* Desktop — utilities | left nav | centered logo | right nav | icons */}
            <div className="relative hidden h-[4.75rem] items-center justify-between gap-3 lg:flex xl:gap-4">
              <div className={cn("flex shrink-0 items-center gap-4 xl:gap-5", ink)}>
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
                <button
                  type="button"
                  aria-label={isMenuOpen ? "Close menu" : "Open menu"}
                  aria-expanded={isMenuOpen}
                  onClick={toggleMenu}
                  className="flex h-8 w-8 items-center justify-center"
                >
                  <MenuToggleIcon open={isMenuOpen} />
                </button>
              </div>

              <nav className="flex flex-1 items-center justify-end gap-4 pr-3 xl:gap-5 xl:pr-5">
                {primaryNavLeft.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "whitespace-nowrap text-[10px] tracking-[0.16em] uppercase transition hover:text-gold xl:text-[11px] xl:tracking-[0.18em]",
                      mutedInk,
                    )}
                    onMouseEnter={() => openMegaFor(item.label, item.href)}
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>

              <Link
                href="/"
                aria-label="ACHRAA home"
                className={cn(
                  "shrink-0 px-2 font-display text-[1.75rem] tracking-[0.36em] xl:px-4 xl:text-[2rem] xl:tracking-[0.38em]",
                  lightChrome ? "text-emerald" : "text-champagne",
                  overlay && "drop-shadow-[0_2px_16px_rgba(0,0,0,0.55)]",
                )}
              >
                ACHRAA
              </Link>

              <nav className="flex flex-1 items-center justify-start gap-4 pl-3 xl:gap-5 xl:pl-5">
                {primaryNavRight.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "whitespace-nowrap text-[10px] tracking-[0.16em] uppercase transition hover:text-gold xl:text-[11px] xl:tracking-[0.18em]",
                      mutedInk,
                    )}
                    onMouseEnter={() => {
                      setActiveMenu(null);
                    }}
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>

              <div className={cn("ml-2 flex shrink-0 items-center gap-4 xl:ml-3 xl:gap-5", ink)}>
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
                <button
                  type="button"
                  aria-label="Shopping bag"
                  onClick={openCart}
                  className="relative"
                >
                  <ShoppingBag className="h-4 w-4" strokeWidth={1.4} />
                  {cartCount > 0 ? (
                    <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-gold px-1 text-[10px] text-espresso">
                      {cartCount}
                    </span>
                  ) : null}
                </button>
              </div>
            </div>

            <MegaMenu active={activeMenu} onClose={() => setActiveMenu(null)} />
          </div>
        </header>
      </div>

      {transparent ? <div className="pointer-events-none h-0 w-full" aria-hidden /> : null}
      <MobileNav />
    </>
  );
}
