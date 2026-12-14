"use client";

import { SiteShell } from "@/components/layout/SiteShell";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { regions } from "@/data/regions";
import { convertAndFormatINR } from "@/lib/commerce/currency";
import { getShippingQuoteINR } from "@/lib/commerce/shipping";
import { useActiveRegion, useRegionStore } from "@/store/region-store";
import { useUiStore } from "@/store/ui-store";
import type { RegionCode } from "@/types/commerce";

export default function InternationalShoppingPage() {
  const region = useActiveRegion();
  const openSelector = useUiStore((s) => s.openRegionSelector);
  const setRegion = useRegionStore((s) => s.setRegion);
  const quote = getShippingQuoteINR(region.code as RegionCode, 12000);
  const sample = convertAndFormatINR(12000, region.currency, { locale: region.locale });

  return (
    <SiteShell>
      <div className="bg-ivory">
        <div className="container-luxury py-10 md:py-14">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "International Shopping" },
            ]}
          />

          <div className="mx-auto max-w-3xl text-center">
            <p className="section-number">International Atelier</p>
            <h1 className="mt-4 font-display text-4xl tracking-[0.06em] text-emerald md:text-6xl">
              SHOP ACHRAA WORLDWIDE
            </h1>
            <div className="ornament-rule mt-6">
              <span className="ornament-diamond" />
            </div>
            <p className="mt-5 text-sm text-muted md:text-base">
              Discover ACHRAA wherever you are. Catalogue prices are held in INR and displayed in
              your selected currency using configurable exchange rates.
            </p>
          </div>

          <div className="mx-auto mt-12 max-w-4xl border border-gold/25 bg-rose-gold/35 p-6 md:p-10">
            <p className="text-[11px] tracking-[0.22em] uppercase text-gold">Current Region</p>
            <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="font-display text-3xl text-espresso md:text-4xl">
                  {region.flag} {region.name}
                </p>
                <p className="mt-2 text-sm text-muted">
                  Currency {region.currency} · Sample saree price {sample.formatted}
                </p>
                {sample.isIndicative ? (
                  <p className="mt-2 text-xs text-burgundy">{sample.rateLabel}</p>
                ) : null}
              </div>
              <Button type="button" variant="secondary" onClick={openSelector}>
                Change Region
              </Button>
            </div>

            <div className="mt-8 grid gap-4 border-t border-gold/20 pt-8 md:grid-cols-2">
              <div>
                <p className="text-[11px] tracking-[0.18em] uppercase text-gold">Delivery</p>
                {quote.supported && quote.estimate ? (
                  <p className="mt-2 text-sm text-espresso">
                    {quote.estimate.minBusinessDays}–{quote.estimate.maxBusinessDays} business days.
                    {" "}
                    {quote.estimate.note}
                  </p>
                ) : (
                  <p className="mt-2 text-sm text-burgundy">
                    Shipping is not available for this destination.
                  </p>
                )}
                {quote.supported ? (
                  <p className="mt-2 text-sm text-muted">
                    Shipping charge:{" "}
                    {quote.chargeINR === 0
                      ? "Complimentary / not charged"
                      : convertAndFormatINR(quote.chargeINR ?? 0, region.currency, {
                          locale: region.locale,
                        }).formatted}
                  </p>
                ) : null}
              </div>
              <div>
                <p className="text-[11px] tracking-[0.18em] uppercase text-gold">Payments</p>
                <p className="mt-2 text-sm text-espresso">
                  {(quote.supported ? quote.paymentMethods : []).join(" · ") || "Unavailable"}
                </p>
                {region.customsNotice ? (
                  <p className="mt-3 text-xs leading-relaxed text-muted">{region.customsNotice}</p>
                ) : null}
              </div>
            </div>
          </div>

          <div className="mt-14">
            <h2 className="text-center font-display text-3xl tracking-[0.05em] text-emerald md:text-4xl">
              Supported Destinations
            </h2>
            <div className="ornament-rule mt-5">
              <span className="ornament-diamond" />
            </div>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {regions.map((item) => {
                const itemQuote = getShippingQuoteINR(item.code as RegionCode, 12000);
                return (
                  <button
                    key={item.code}
                    type="button"
                    onClick={() => setRegion(item.code as RegionCode)}
                    className="border border-gold/25 bg-white/40 p-5 text-left transition hover:border-gold/50 hover:bg-rose-gold/30"
                  >
                    <p className="font-display text-2xl text-espresso">
                      {item.flag} {item.name}
                    </p>
                    <p className="mt-2 text-xs tracking-[0.16em] uppercase text-gold">
                      {item.currency}
                    </p>
                    <p className="mt-3 text-sm text-muted">
                      {itemQuote.supported && itemQuote.estimate
                        ? `${itemQuote.estimate.minBusinessDays}–${itemQuote.estimate.maxBusinessDays} business days`
                        : "Shipping unavailable"}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </SiteShell>
  );
}
