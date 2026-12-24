"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { navigation } from "@/data/navigation";
import { ComingSoonBadge } from "@/components/ui/ComingSoonBadge";
import { isComingSoon } from "@/lib/availability";

export function MegaMenu({
  active,
  onMouseEnter,
  onClose,
}: {
  active: string | null;
  onMouseEnter?: () => void;
  onClose: () => void;
}) {
  const reduce = useReducedMotion();
  const item = navigation.find((nav) => nav.label === active);

  return (
    <AnimatePresence>
      {item?.featured ? (
        <motion.div
          initial={reduce ? false : { opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduce ? undefined : { opacity: 0, transition: { duration: 0.2, ease: [0.4, 0, 1, 1] } }}
          transition={{ duration: reduce ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-x-0 top-full z-40 border-t border-gold/20 bg-espresso text-ivory shadow-2xl"
          onMouseEnter={onMouseEnter}
        >
          <div className="container-luxury grid gap-8 py-10 md:grid-cols-[1fr_1fr_1fr]">
            <div>
              <p className="section-number">{item.label}</p>
              <h3 className="mt-3 type-title text-champagne">Curated Worlds</h3>
              <div className="ornament-rule mt-5 justify-start">
                <span className="ornament-diamond" />
              </div>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-on-dark">
                Bengal handloom—Jamdani and Begumpuri—is available now. Banarasi, Kanjivaram
                and more regional weaves are coming soon.
              </p>
              <Link
                href={item.href}
                onClick={onClose}
                className="mt-6 inline-flex text-[11px] tracking-[0.2em] uppercase text-gold transition-colors duration-200 hover:text-champagne"
              >
                Shop {item.label}
              </Link>
            </div>
            {item.featured.map((feature) => (
              <Link key={feature.href} href={feature.href} onClick={onClose} className="group">
                <div className="relative aspect-[4/5] overflow-hidden editorial-rounded image-zoom bg-warm-charcoal">
                  <Image
                    src={feature.image}
                    alt={feature.title}
                    fill
                    className="object-cover"
                    sizes="280px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-espresso/75 via-transparent to-transparent" />
                </div>
                <p className="mt-4 flex flex-wrap items-center gap-3 text-[11px] tracking-[0.2em] uppercase text-champagne transition-colors duration-200 group-hover:text-gold">
                  {feature.title}
                  {isComingSoon(feature.href) ? <ComingSoonBadge /> : null}
                </p>
              </Link>
            ))}
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
