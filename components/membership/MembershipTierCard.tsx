"use client";

import { privilegeProgramme } from "@/data/membership";
import { Button } from "@/components/ui/Button";
import { useFormatPrice } from "@/hooks/useFormatPrice";
import { useJoinMembership } from "@/hooks/useJoinMembership";
import { cn } from "@/lib/utils";
import type { MembershipTierConfig } from "@/types/membership";

const themeClasses = {
  rose: "border-rose-champagne/50 bg-rose-gold/35 text-espresso",
  emerald: "border-gold/35 bg-emerald text-ivory",
  burgundy: "border-gold/40 bg-burgundy text-ivory",
} as const;

export function MembershipTierCard({ tier }: { tier: MembershipTierConfig }) {
  const { formatPrice, isIndicative, rateLabel } = useFormatPrice();
  const { join } = useJoinMembership();
  const dark = tier.theme !== "rose";

  return (
    <article
      id={tier.id}
      className={cn(
        "flex h-full flex-col border p-6 md:p-8",
        themeClasses[tier.theme],
      )}
    >
      <p
        className={cn(
          "text-[11px] tracking-[0.24em] uppercase",
          dark ? "text-champagne" : "text-gold",
        )}
      >
        {tier.name}
      </p>
      <h3
        className={cn(
          "mt-3 text-[1.75rem] font-normal tabular-nums tracking-[0.01em] md:text-[2rem]",
          dark ? "text-champagne" : "text-emerald",
        )}
      >
        {formatPrice(tier.monthlyPriceINR)}
        <span className={cn("ml-2 text-sm tracking-[0.12em] uppercase", dark ? "text-muted-on-dark" : "text-muted")}>
          / month
        </span>
      </h3>
      <p className={cn("mt-3 text-sm", dark ? "text-muted-on-dark" : "text-muted")}>{tier.tagline}</p>
      {isIndicative ? (
        <p className={cn("mt-2 text-xs", dark ? "text-champagne/80" : "text-burgundy")}>{rateLabel}</p>
      ) : null}

      <ul className={cn("mt-6 flex-1 space-y-3 text-sm leading-relaxed", dark ? "text-ivory/85" : "text-warm-charcoal/90")}>
        {tier.benefits.map((benefit) => (
          <li key={benefit} className="flex gap-2">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-gold" aria-hidden />
            <span>{benefit}</span>
          </li>
        ))}
      </ul>

      <Button
        type="button"
        variant={dark ? "gold" : "secondary"}
        className="mt-8 w-full"
        onClick={() => join(tier.id)}
      >
        {tier.joinLabel}
      </Button>
      <p className={cn("mt-3 text-center text-[10px] tracking-[0.14em] uppercase", dark ? "text-muted-on-dark" : "text-muted")}>
        Min. eligible purchase {formatPrice(privilegeProgramme.minimumEligiblePurchaseINR)}
      </p>
    </article>
  );
}
