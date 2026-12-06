"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Heart, Menu, Search, ShoppingBag, User } from "lucide-react";
import { announcement, navigation } from "@/data/navigation";
import { MegaMenu } from "@/components/layout/MegaMenu";
import { MobileNav } from "@/components/layout/MobileNav";
import { useCartStore } from "@/store/cart-store";
import { useUiStore } from "@/store/ui-store";
import { useWishlistStore } from "@/store/wishlist-store";
import { cn } from "@/lib/utils";

export function Header({ transparent = false }: { transparent?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const openMenu = useUiStore((s) => s.openMenu);
  const openSearch = useUiStore((s) => s.openSearch);
  const openCart = useCartStore((s) => s.openCart);
  const cartCount = useCartStore((s) => s.itemCount());
  const wishlistCount = useWishlistStore((s) => s.ids.length);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solid = !transparent || scrolled || Boolean(activeMenu);

  return (
    <>
      <div className="bg-burgundy px-4 py-2 text-center text-[10px] tracking-[0.18em] uppercase text-ivory md:text-[11px]">
        {announcement}
      </div>
      <header
        className={cn(
          "sticky top-0 z-50 transition-colors duration-500",
          solid ? "bg-ivory/95 text-charcoal backdrop-blur-md" : "bg-transparent text-ivory",
        )}
      >
        <div className="container-luxury relative">
          <div className="grid h-16 grid-cols-3 items-center md:h-20">
            <div className="flex items-center gap-3 md:gap-5">
              <button
                type="button"
                aria-label="Open menu"
                onClick={openMenu}
                className="md:hidden"
              >
                <Menu className="h-5 w-5" />
              </button>
              <button
                type="button"
                aria-label="Open menu"
                onClick={openMenu}
                className="hidden md:inline-flex"
              >
                <Menu className="h-5 w-5" />
              </button>
              <button type="button" aria-label="Search" onClick={openSearch}>
                <Search className="h-5 w-5" />
              </button>
            </div>

            <Link
              href="/"
              className="justify-self-center font-display text-2xl tracking-[0.28em] md:text-3xl"
            >
              ACHRAA
            </Link>

            <div className="flex items-center justify-end gap-3 md:gap-5">
              <Link href="/wishlist" aria-label="Wishlist" className="relative">
                <Heart className="h-5 w-5" />
                {wishlistCount > 0 ? (
                  <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-burgundy px-1 text-[10px] text-ivory">
                    {wishlistCount}
                  </span>
                ) : null}
              </Link>
              <Link href="/account" aria-label="Account" className="hidden sm:inline-flex">
                <User className="h-5 w-5" />
              </Link>
              <button
                type="button"
                aria-label="Shopping bag"
                onClick={openCart}
                className="relative"
              >
                <ShoppingBag className="h-5 w-5" />
                {cartCount > 0 ? (
                  <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-burgundy px-1 text-[10px] text-ivory">
                    {cartCount}
                  </span>
                ) : null}
              </button>
            </div>
          </div>

          <nav className="hidden border-t border-current/10 lg:block">
            <ul className="flex items-center justify-center gap-7 py-3">
              {navigation.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-[11px] tracking-[0.18em] uppercase transition hover:text-gold"
                    onMouseEnter={() => setActiveMenu(item.label)}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <MegaMenu active={activeMenu} onClose={() => setActiveMenu(null)} />
        </div>
      </header>
      <MobileNav />
    </>
  );
}
