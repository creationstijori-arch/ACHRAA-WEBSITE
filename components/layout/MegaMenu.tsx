"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { navigation } from "@/data/navigation";

export function MegaMenu({
  active,
  onClose,
}: {
  active: string | null;
  onClose: () => void;
}) {
  const item = navigation.find((nav) => nav.label === active);

  return (
    <AnimatePresence>
      {item?.featured ? (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-x-0 top-full z-40 border-t border-charcoal/10 bg-ivory shadow-xl"
          onMouseLeave={onClose}
        >
          <div className="container-luxury grid gap-8 py-10 md:grid-cols-[1.1fr_1fr_1fr]">
            <div>
              <p className="text-[11px] tracking-[0.24em] uppercase text-gold">
                {item.label}
              </p>
              <h3 className="mt-3 font-display text-3xl">Curated for the season</h3>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
                Explore editorial collections of Banarasi, bridal and contemporary sarees
                selected for Indian celebrations and modern wardrobes.
              </p>
              <Link
                href={item.href}
                onClick={onClose}
                className="mt-6 inline-flex text-[11px] tracking-[0.2em] uppercase text-burgundy"
              >
                Shop {item.label}
              </Link>
            </div>
            {item.featured.map((feature) => (
              <Link
                key={feature.href}
                href={feature.href}
                onClick={onClose}
                className="group"
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-beige image-zoom">
                  <Image
                    src={feature.image}
                    alt={feature.title}
                    fill
                    className="object-cover"
                    sizes="280px"
                  />
                </div>
                <p className="mt-4 text-[11px] tracking-[0.2em] uppercase group-hover:text-burgundy">
                  {feature.title}
                </p>
              </Link>
            ))}
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
