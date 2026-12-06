"use client";

import { SiteShell } from "@/components/layout/SiteShell";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ProductCard } from "@/components/product/ProductCard";
import { Button } from "@/components/ui/Button";
import { useWishlistStore } from "@/store/wishlist-store";
import { getProductById } from "@/data/products";

export default function WishlistPage() {
  const ids = useWishlistStore((s) => s.ids);
  const products = ids.map((id) => getProductById(id)).filter(Boolean);

  return (
    <SiteShell>
      <div className="container-luxury py-10 md:py-14">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Wishlist" }]} />
        <h1 className="font-display text-4xl md:text-5xl">Wishlist</h1>
        <p className="mt-3 text-[11px] tracking-[0.18em] uppercase text-gold">
          {products.length} saved pieces
        </p>

        {products.length === 0 ? (
          <div className="mt-14 max-w-lg">
            <p className="font-display text-3xl">No favourites yet</p>
            <p className="mt-4 text-muted">
              Save bridal, Banarasi and contemporary silks to revisit later.
            </p>
            <Button href="/sarees" className="mt-8">
              Discover Sarees
            </Button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
            {products.map((product) =>
              product ? <ProductCard key={product.id} product={product} /> : null,
            )}
          </div>
        )}
      </div>
    </SiteShell>
  );
}
