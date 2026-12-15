"use client";

import { useEffect, useId } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";
import { privilegeProgramme } from "@/data/membership";
import { Button } from "@/components/ui/Button";
import { useFormatPrice } from "@/hooks/useFormatPrice";
import { useJoinMembership } from "@/hooks/useJoinMembership";
import { cn } from "@/lib/utils";
import type { MembershipTierConfig } from "@/types/membership";

const MEGA_SUPPORTING =
  "Discover exclusive benefits, thoughtful rewards and exceptional privileges created for those who appreciate the beauty of Indian heritage.";

const cardTheme = {
  rose: {
    shell: "border-rose-champagne/55 bg-[#F6EDE4] text-burgundy",
    title: "text-burgundy",
    price: "text-burgundy",
    muted: "text-burgundy/75",
    button: "secondary" as const,
  },
  emerald: {
    shell: "border-gold/40 bg-emerald text-champagne",
    title: "text-champagne",
    price: "text-champagne",
    muted: "text-muted-on-dark",
    button: "gold" as const,
  },
  burgundy: {
    shell: "border-gold/45 bg-burgundy text-champagne",
    title: "text-champagne",
    price: "text-gold",
    muted: "text-muted-on-dark",
    button: "gold" as const,
  },
} as const;

function megaBenefits(tier: MembershipTierConfig) {
  return tier.benefits.filter(
    (benefit) =>
      !benefit.startsWith("Redeem points") &&
      !benefit.startsWith("Points may contribute"),
  );
}

function PrivilegeMegaCard({
  tier,
  index,
  onNavigate,
  compact = false,
}: {
  tier: MembershipTierConfig;
  index: number;
  onNavigate: () => void;
  compact?: boolean;
}) {
  const reduce = useReducedMotion();
  const { formatPrice, isIndicative, rateLabel } = useFormatPrice();
  const { join } = useJoinMembership();
  const theme = cardTheme[tier.theme];
  const benefits = megaBenefits(tier);

  return (
    <motion.article
      initial={reduce ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.32, delay: reduce ? 0 : 0.08 + index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "group flex h-full flex-col border p-5 transition duration-300 md:p-6",
        "hover:-translate-y-0.5 hover:border-gold hover:shadow-[0_12px_40px_rgba(45,27,20,0.12)]",
        theme.shell,
        compact && "p-4",
      )}
    >
      <p className={cn("text-[11px] tracking-[0.24em] uppercase", theme.title)}>{tier.name}</p>
      <p className={cn("mt-3 font-display text-3xl tracking-[0.04em]", theme.price)}>
        {formatPrice(tier.monthlyPriceINR)}
        <span className={cn("ml-2 text-xs tracking-[0.14em] uppercase", theme.muted)}>/ month</span>
      </p>
      {isIndicative ? <p className={cn("mt-1 text-[10px]", theme.muted)}>{rateLabel}</p> : null}
      <p className={cn("mt-3 text-sm leading-relaxed", theme.muted)}>{tier.tagline}</p>

      <ul className={cn("mt-5 flex-1 space-y-2.5 text-sm leading-relaxed", theme.muted)}>
        {benefits.map((benefit) => (
          <li key={benefit} className="flex gap-2">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-gold" aria-hidden />
            <span>{benefit}</span>
          </li>
        ))}
      </ul>

      <div className="mt-6 space-y-2">
        <Button
          href={`${privilegeProgramme.route}#${tier.id}`}
          variant={theme.button}
          className="w-full"
          onClick={onNavigate}
        >
          Explore {tier.name}
        </Button>
        <Button
          type="button"
          variant="ghost"
          className={cn(
            "w-full border border-transparent",
            tier.theme === "rose"
              ? "text-burgundy hover:border-burgundy/25"
              : "text-champagne hover:border-gold/40 hover:text-gold",
          )}
          onClick={() => {
            onNavigate();
            join(tier.id);
          }}
        >
          {tier.joinLabel}
        </Button>
      </div>
    </motion.article>
  );
}

export function PrivilegeMegaMenuPanel({
  onClose,
  variant = "desktop",
}: {
  onClose: () => void;
  variant?: "desktop" | "mobile";
}) {
  const reduce = useReducedMotion();
  const titleId = useId();
  const isMobile = variant === "mobile";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      className={cn(
        "relative overflow-hidden",
        isMobile
          ? "bg-rose-gold/90 text-emerald"
          : "border-t border-gold/25 bg-[#F7EFE7] text-emerald shadow-[0_24px_60px_rgba(45,27,20,0.18)]",
      )}
    >
      <div className="jaali-pattern pointer-events-none absolute inset-0 opacity-[0.07]" aria-hidden />
      <div
        className={cn(
          "relative",
          isMobile ? "px-1 pb-6 pt-2" : "container-luxury py-8 md:py-10",
        )}
      >
        {isMobile ? (
          <div className="mb-4 flex items-center justify-between">
            <p className="text-[11px] tracking-[0.2em] uppercase text-gold">Membership</p>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close Privilege menu"
              className="rounded-sm border border-gold/30 p-2 text-emerald"
            >
              <X className="h-4 w-4" strokeWidth={1.4} />
            </button>
          </div>
        ) : null}

        <motion.div
          initial={reduce ? false : { opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="text-[11px] tracking-[0.22em] uppercase text-gold">Privilege Programme</p>
          <h2
            id={titleId}
            className="mt-3 font-display text-3xl tracking-[0.08em] text-emerald md:text-5xl"
          >
            THE ACHRAA PRIVILEGE
          </h2>
          <p className="mt-3 font-display text-base italic text-gold md:text-lg">
            {privilegeProgramme.tagline}
          </p>
          <div className="ornament-rule mt-5">
            <span className="ornament-diamond" />
          </div>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-muted md:text-base">
            {MEGA_SUPPORTING}
          </p>
        </motion.div>

        <div
          className={cn(
            "mt-8 grid gap-4",
            isMobile ? "grid-cols-1" : "md:grid-cols-3 md:gap-5",
          )}
        >
          {privilegeProgramme.tiers.map((tier, index) => (
            <PrivilegeMegaCard
              key={tier.id}
              tier={tier}
              index={index}
              compact={isMobile}
              onNavigate={onClose}
            />
          ))}
        </div>

        <div className="mt-10 border-t border-gold/25 pt-8 text-center">
          <p className="font-display text-xl tracking-[0.08em] text-emerald md:text-2xl">
            YOUR JOURNEY INTO EXCLUSIVITY BEGINS HERE.
          </p>
          <Button href={privilegeProgramme.route} variant="primary" className="mt-5" onClick={onClose}>
            Discover All Privileges →
          </Button>
        </div>
      </div>
    </div>
  );
}

export function PrivilegeMegaMenu({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open ? (
        <>
          <motion.button
            type="button"
            aria-label="Close Privilege menu"
            className="fixed inset-x-0 bottom-0 top-[6.75rem] z-[55] bg-espresso/35 md:top-[7.25rem]"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
          />
          <motion.div
            className="absolute inset-x-0 top-full z-[60] max-h-[min(82vh,920px)] overflow-y-auto"
            initial={reduce ? false : { opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          >
            <PrivilegeMegaMenuPanel onClose={onClose} variant="desktop" />
          </motion.div>
        </>
      ) : null}
    </AnimatePresence>
  );
}

export function PrivilegeMobilePanel({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const reduce = useReducedMotion();

  return (
    <AnimatePresence initial={false}>
      {open ? (
        <motion.div
          initial={reduce ? false : { height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="overflow-hidden"
        >
          <PrivilegeMegaMenuPanel onClose={onClose} variant="mobile" />
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
