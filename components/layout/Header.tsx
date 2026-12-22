"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { Heart, Search, ShoppingBag, User } from "lucide-react";
import { announcement, navigation } from "@/data/navigation";
import { primaryNavLeft, primaryNavRight } from "@/data/primary-nav";
import { MegaMenu } from "@/components/layout/MegaMenu";
import { MobileNav } from "@/components/layout/MobileNav";
import { useCartStore } from "@/store/cart-store";
import { useUiStore } from "@/store/ui-store";
import { useWishlistStore } from "@/store/wishlist-store";
import { useActiveRegion } from "@/store/region-store";
import { useHydrated } from "@/hooks/useHydrated";
import { cn } from "@/lib/utils";

function MenuToggleIcon({ open }: { open: boolean }) {
  return (
    <span className="relative block h-3.5 w-[18px]" aria-hidden>
      <span
        className={cn(
          "absolute left-0 top-0 block h-px w-full origin-center bg-current transition-transform duration-200 ease-out",
          open ? "translate-y-[7px] rotate-45" : "translate-y-0 rotate-0",
        )}
      />
      <span
        className={cn(
          "absolute left-0 top-[7px] block h-px w-full bg-current transition-opacity duration-200 ease-out",
          open ? "opacity-0" : "opacity-100",
        )}
      />
      <span
        className={cn(
          "absolute left-0 top-[14px] block h-px w-full origin-center bg-current transition-transform duration-200 ease-out",
          open ? "-translate-y-[7px] -rotate-45" : "translate-y-0 rotate-0",
        )}
      />
    </span>
  );
}

export function Header({ transparent = false }: { transparent?: boolean }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const hydrated = useHydrated();
  const scrolledRef = useRef(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [menuPathname, setMenuPathname] = useState(pathname);
  const activeMenuRef = useRef<string | null>(null);
  const openTimerRef = useRef<number | null>(null);
  const closeTimerRef = useRef<number | null>(null);

  const isMenuOpen = useUiStore((s) => s.isMenuOpen);
  const openMenu = useUiStore((s) => s.openMenu);
  const closeMenu = useUiStore((s) => s.closeMenu);
  const openSearch = useUiStore((s) => s.openSearch);
  const openRegionSelector = useUiStore((s) => s.openRegionSelector);
  const openCart = useCartStore((s) => s.openCart);
  const activeRegion = useActiveRegion();
  const rawCartCount = useCartStore((s) => s.itemCount());
  const rawWishlistCount = useWishlistStore((s) => s.ids.length);
  const cartCount = hydrated ? rawCartCount : 0;
  const wishlistCount = hydrated ? rawWishlistCount : 0;

  if (menuPathname !== pathname) {
    setMenuPathname(pathname);
    setActiveMenu(null);
  }

  useEffect(() => {
    activeMenuRef.current = activeMenu;
  }, [activeMenu]);

  const clearTimers = useCallback(() => {
    if (openTimerRef.current !== null) {
      window.clearTimeout(openTimerRef.current);
      openTimerRef.current = null;
    }
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  const closeMegaImmediate = useCallback(() => {
    clearTimers();
    setActiveMenu(null);
  }, [clearTimers]);

  const scheduleCloseMega = useCallback(() => {
    if (openTimerRef.current !== null) {
      window.clearTimeout(openTimerRef.current);
      openTimerRef.current = null;
    }
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
    }
    closeTimerRef.current = window.setTimeout(() => {
      closeTimerRef.current = null;
      setActiveMenu(null);
    }, 140);
  }, []);

  const keepMegaOpen = useCallback(() => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  const openMegaFor = useCallback(
    (label: string, href: string, immediate = false) => {
      const byLabel = navigation.find((n) => n.label === label);
      const byHref = navigation.find((n) => n.href === href);
      const match = byLabel?.featured ? byLabel : byHref?.featured ? byHref : null;

      clearTimers();

      if (!match) {
        scheduleCloseMega();
        return;
      }

      if (immediate || activeMenuRef.current !== null) {
        setActiveMenu(match.label);
        return;
      }

      openTimerRef.current = window.setTimeout(() => {
        openTimerRef.current = null;
        setActiveMenu(match.label);
      }, 60);
    },
    [clearTimers, scheduleCloseMega],
  );

  useEffect(() => {
    clearTimers();
  }, [pathname, clearTimers]);

  useEffect(() => {
    return () => clearTimers();
  }, [clearTimers]);

  useEffect(() => {
    if (!activeMenu) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeMegaImmediate();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeMenu, closeMegaImmediate]);

  useEffect(() => {
    if (!transparent) return;
    let ticking = false;
    const update = () => {
      ticking = false;
      const next = window.scrollY > 36;
      if (next !== scrolledRef.current) {
        scrolledRef.current = next;
        setScrolled(next);
      }
    };
    update();
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [transparent]);

  const solid = !transparent || scrolled || Boolean(activeMenu) || isMenuOpen;
  const overlay = transparent && !solid;
  const lightChrome = solid && !transparent;
  const ink = lightChrome ? "text-emerald" : "text-champagne";
  const mutedInk = lightChrome ? "text-emerald/80" : "text-champagne/90";

  const toggleMenu = () => {
    closeMegaImmediate();
    if (isMenuOpen) closeMenu();
    else openMenu();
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
          onMouseLeave={scheduleCloseMega}
          className={cn(
            "relative transition-[background-color,color,border-color] duration-200 ease-out",
            overlay && "border-b border-transparent bg-transparent text-champagne",
            solid &&
              !transparent &&
              "border-b border-gold/25 bg-ivory/[0.98] text-emerald",
            solid &&
              transparent &&
              "border-b border-gold/20 bg-espresso/[0.97] text-champagne",
          )}
        >
          {overlay ? (
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-gradient-to-b from-espresso/70 via-espresso/25 to-transparent"
            />
          ) : null}

          <div className="container-luxury relative z-[70]">
            {/* Compact tablet / mobile — balanced 3-column grid with zero overlap */}
            <div className={cn("grid h-16 grid-cols-[1fr_auto_1fr] items-center gap-1.5 min-[360px]:gap-2 xl:hidden", ink)}>
              <div className="flex items-center gap-2 min-[360px]:gap-2.5 sm:gap-3.5">
                <button
                  type="button"
                  aria-label={isMenuOpen ? "Close menu" : "Open menu"}
                  aria-expanded={isMenuOpen}
                  onClick={toggleMenu}
                  className="-ml-1.5 flex h-9 w-9 items-center justify-center"
                >
                  <MenuToggleIcon open={isMenuOpen} />
                </button>
                <button
                  type="button"
                  aria-label="Search"
                  onClick={() => {
                    closeMegaImmediate();
                    openSearch();
                  }}
                >
                  <Search className="h-5 w-5" strokeWidth={1.4} />
                </button>
                <button
                  type="button"
                  className="text-[11px] tracking-[0.16em] uppercase sm:tracking-[0.18em]"
                  aria-label={`Shopping region ${activeRegion.name} ${activeRegion.currency}`}
                  onClick={() => {
                    closeMegaImmediate();
                    openRegionSelector();
                  }}
                >
                  {activeRegion.currency}
                </button>
              </div>
              <Link
                href="/"
                aria-label="ACHRAA home"
                className={cn(
                  "justify-self-center font-display text-[1.15rem] tracking-[0.2em] min-[360px]:px-1 min-[360px]:text-[1.35rem] min-[360px]:tracking-[0.26em] sm:text-[1.55rem] sm:tracking-[0.36em]",
                  lightChrome ? "text-emerald" : "text-champagne",
                )}
              >
                ACHRAA
              </Link>
              <div className="flex items-center justify-end gap-2 min-[360px]:gap-2.5 sm:gap-3.5">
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
                <button
                  type="button"
                  aria-label="Shopping bag"
                  onClick={() => {
                    closeMegaImmediate();
                    openCart();
                  }}
                  className="relative"
                >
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
            <div className="relative hidden h-[4.75rem] items-center justify-between gap-3 xl:flex 2xl:gap-4">
              <div
                className={cn("flex shrink-0 items-center gap-4 2xl:gap-5", ink)}
                onMouseEnter={scheduleCloseMega}
              >
                <button
                  type="button"
                  className={cn("text-[11px] tracking-[0.18em] uppercase transition-colors duration-200 hover:text-gold", mutedInk)}
                  aria-label={`Shopping region ${activeRegion.name} ${activeRegion.currency}`}
                  onClick={() => {
                    closeMegaImmediate();
                    openRegionSelector();
                  }}
                >
                  {activeRegion.currency}
                </button>
                <button
                  type="button"
                  aria-label="Search"
                  className="transition-colors duration-200 hover:text-gold"
                  onClick={() => {
                    closeMegaImmediate();
                    openSearch();
                  }}
                >
                  <Search className="h-4 w-4" strokeWidth={1.4} />
                </button>
                <button
                  type="button"
                  aria-label={isMenuOpen ? "Close menu" : "Open menu"}
                  aria-expanded={isMenuOpen}
                  onClick={toggleMenu}
                  className="flex h-8 w-8 items-center justify-center transition-colors duration-200 hover:text-gold"
                >
                  <MenuToggleIcon open={isMenuOpen} />
                </button>
              </div>

              <nav
                className="flex flex-1 items-center justify-end gap-3.5 pr-2 2xl:gap-5 2xl:pr-5"
                onMouseEnter={keepMegaOpen}
              >
                {primaryNavLeft.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "whitespace-nowrap py-2 text-[10.5px] tracking-[0.15em] uppercase transition-colors duration-200 hover:text-gold 2xl:text-[11px] 2xl:tracking-[0.18em]",
                      activeMenu === item.label ? "text-gold" : mutedInk,
                    )}
                    onMouseEnter={() => openMegaFor(item.label, item.href)}
                    onFocus={() => openMegaFor(item.label, item.href, true)}
                    onClick={closeMegaImmediate}
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>

              <Link
                href="/"
                aria-label="ACHRAA home"
                onClick={closeMegaImmediate}
                className={cn(
                  "shrink-0 px-2 font-display text-[1.75rem] tracking-[0.34em] 2xl:px-4 2xl:text-[2rem] 2xl:tracking-[0.38em]",
                  lightChrome ? "text-emerald" : "text-champagne",
                  overlay && "[text-shadow:0_2px_16px_rgba(0,0,0,0.5)]",
                )}
              >
                ACHRAA
              </Link>

              <nav className="flex flex-1 items-center justify-start gap-3.5 pl-2 2xl:gap-5 2xl:pl-5">
                {primaryNavRight.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "whitespace-nowrap py-2 text-[10.5px] tracking-[0.15em] uppercase transition-colors duration-200 hover:text-gold 2xl:text-[11px] 2xl:tracking-[0.18em]",
                      mutedInk,
                    )}
                    onMouseEnter={scheduleCloseMega}
                    onFocus={closeMegaImmediate}
                    onClick={closeMegaImmediate}
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>

              <div
                className={cn("ml-1 flex shrink-0 items-center gap-4 2xl:ml-3 2xl:gap-5", ink)}
                onMouseEnter={scheduleCloseMega}
              >
                <Link
                  href="/wishlist"
                  aria-label="Wishlist"
                  className="relative transition-colors duration-200 hover:text-gold"
                >
                  <Heart className="h-4 w-4" strokeWidth={1.4} />
                  {wishlistCount > 0 ? (
                    <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-gold px-1 text-[10px] text-espresso">
                      {wishlistCount}
                    </span>
                  ) : null}
                </Link>
                <Link
                  href="/account"
                  aria-label="Account"
                  className="transition-colors duration-200 hover:text-gold"
                >
                  <User className="h-4 w-4" strokeWidth={1.4} />
                </Link>
                <button
                  type="button"
                  aria-label="Shopping bag"
                  onClick={() => {
                    closeMegaImmediate();
                    openCart();
                  }}
                  className="relative transition-colors duration-200 hover:text-gold"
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
          </div>

          <MegaMenu
            active={activeMenu}
            onMouseEnter={keepMegaOpen}
            onClose={closeMegaImmediate}
          />
        </header>
      </div>

      <MobileNav />
    </>
  );
}
