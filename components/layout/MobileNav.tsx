"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useState } from "react";
import { ChevronRight, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { editorialNav, type EditorialNavItem } from "@/data/primary-nav";
import { useUiStore } from "@/store/ui-store";
import { cn } from "@/lib/utils";

const EMERALD = "#123C35";
const GOLD = "#C2A14A";
const ease = [0.22, 1, 0.36, 1] as const;

function EditorialPreview({
  item,
  reduce,
  onNavigate,
}: {
  item: EditorialNavItem;
  reduce: boolean | null;
  onNavigate: () => void;
}) {
  return (
    <div className="flex h-full min-h-0 flex-col">
      <motion.div
        key={`${item.id}-copy`}
        initial={reduce ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reduce ? 0 : 0.4, ease }}
        className="mb-6 md:mb-8"
      >
        <p className="text-[10px] tracking-[0.28em] uppercase opacity-60">{item.caption}</p>
        <h3 className="mt-3 font-display text-2xl tracking-[0.08em] uppercase md:text-3xl">
          {item.label}
        </h3>
        <p className="mt-3 max-w-md text-sm leading-relaxed opacity-75">{item.description}</p>
      </motion.div>

      <nav aria-label={`${item.label} submenu`} className="mb-8 space-y-1">
        {item.links.map((link, index) => (
          <motion.div
            key={link.href + link.label}
            initial={reduce ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: reduce ? 0 : 0.35,
              delay: reduce ? 0 : 0.05 + index * 0.04,
              ease,
            }}
          >
            <Link
              href={link.href}
              onClick={onNavigate}
              className="group flex items-center justify-between gap-4 border-b py-3.5 text-[12px] tracking-[0.18em] uppercase transition"
              style={{ borderColor: `${GOLD}28` }}
            >
              <span className="relative">
                {link.label}
                <span
                  aria-hidden
                  className="absolute -bottom-1 left-0 h-px w-0 transition-all duration-500 ease-out group-hover:w-full"
                  style={{ backgroundColor: GOLD }}
                />
              </span>
              <ChevronRight
                className="h-3.5 w-3.5 opacity-40 transition group-hover:translate-x-0.5 group-hover:opacity-100"
                strokeWidth={1.25}
              />
            </Link>
          </motion.div>
        ))}
      </nav>

      <motion.div
        key={`${item.id}-image`}
        initial={reduce ? false : { opacity: 0, scale: 1.03 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: reduce ? 0 : 0.55, ease }}
        className="group relative mt-auto aspect-[16/10] w-full overflow-hidden"
      >
        <Image
          src={item.image}
          alt={item.imageAlt}
          fill
          sizes="(max-width:1024px) 100vw, 48vw"
          className="object-cover transition duration-700 ease-out group-hover:scale-[1.04]"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#123C35]/80 via-[#123C35]/15 to-transparent" />
        <p className="absolute bottom-4 left-4 right-4 text-[10px] tracking-[0.22em] uppercase text-[#C2A14A]">
          {item.caption}
        </p>
      </motion.div>
    </div>
  );
}

export function MobileNav() {
  const open = useUiStore((s) => s.isMenuOpen);
  const close = useUiStore((s) => s.closeMenu);
  const reduce = useReducedMotion();
  const labelId = useId();
  const [activeId, setActiveId] = useState<string>(editorialNav[0]?.id ?? "new-arrivals");
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [isCoarse, setIsCoarse] = useState(false);

  const active =
    editorialNav.find((item) => item.id === activeId) ?? editorialNav[0]!;

  useEffect(() => {
    if (!open) return;
    setActiveId(editorialNav[0]?.id ?? "new-arrivals");
    setExpandedId(null);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, close]);

  useEffect(() => {
    const media = window.matchMedia("(hover: none), (pointer: coarse)");
    const update = () => setIsCoarse(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  return (
    <AnimatePresence>
      {open ? (
        <>
          <motion.button
            type="button"
            aria-label="Close menu backdrop"
            className="fixed inset-0 z-[80] cursor-default bg-espresso/45"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.35, ease }}
            onClick={close}
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-labelledby={labelId}
            className="fixed inset-0 z-[85] flex h-dvh w-full flex-col overflow-hidden text-[#C2A14A]"
            style={{ backgroundColor: EMERALD }}
            initial={reduce ? false : { x: "-100%" }}
            animate={{ x: 0 }}
            exit={reduce ? undefined : { x: "-100%" }}
            transition={{ duration: reduce ? 0 : 0.5, ease }}
          >
            <div className="flex h-full min-h-0 flex-col px-6 py-7 sm:px-10 md:px-14 md:py-10 lg:px-16">
              <div className="flex shrink-0 items-start justify-between gap-6">
                <div>
                  <p id={labelId} className="font-display text-2xl tracking-[0.36em] md:text-3xl">
                    ACHRAA
                  </p>
                  <p className="mt-3 text-[10px] tracking-[0.28em] uppercase opacity-70">
                    Atelier Menu
                  </p>
                </div>
                <button
                  type="button"
                  onClick={close}
                  aria-label="Close navigation"
                  className="group relative flex h-11 w-11 items-center justify-center transition hover:opacity-80"
                >
                  <span
                    aria-hidden
                    className="absolute inset-0 border"
                    style={{ borderColor: `${GOLD}55` }}
                  />
                  <X className="h-5 w-5" strokeWidth={1.25} color={GOLD} />
                </button>
              </div>

              <div
                aria-hidden
                className="mt-8 h-px w-full shrink-0 opacity-40 md:mt-10"
                style={{ backgroundColor: GOLD }}
              />

              {/* Desktop / large tablet — categories + editorial panel */}
              <div className="mt-6 hidden min-h-0 flex-1 gap-10 lg:mt-10 lg:grid lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.15fr)] lg:gap-14 xl:gap-20">
                <nav
                  className="flex min-h-0 flex-col justify-center overflow-y-auto pr-2"
                  aria-label="Primary atelier categories"
                >
                  {editorialNav.map((item, index) => {
                    const isActive = item.id === activeId;
                    return (
                      <motion.div
                        key={item.id}
                        initial={reduce ? false : { opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: reduce ? 0 : 0.45,
                          delay: reduce ? 0 : 0.1 + index * 0.045,
                          ease,
                        }}
                      >
                        <div
                          className="border-b"
                          style={{ borderColor: `${GOLD}33` }}
                          onPointerEnter={() => {
                            if (!isCoarse) setActiveId(item.id);
                          }}
                          onFocusCapture={() => setActiveId(item.id)}
                        >
                          <div className="flex items-baseline gap-4 py-3 xl:gap-5 xl:py-3.5">
                            <span
                              className={cn(
                                "shrink-0 text-[10px] tracking-[0.28em] uppercase transition xl:text-[11px]",
                                isActive ? "opacity-100" : "opacity-50",
                              )}
                            >
                              {item.number}
                            </span>
                            <Link
                              href={item.href}
                              onClick={close}
                              onFocus={() => setActiveId(item.id)}
                              className="group relative font-display text-[1.65rem] tracking-[0.08em] uppercase transition xl:text-3xl 2xl:text-4xl"
                              aria-describedby="atelier-editorial-preview"
                            >
                              {item.label}
                              <span
                                aria-hidden
                                className={cn(
                                  "absolute -bottom-1 left-0 h-px transition-all duration-500 ease-out",
                                  isActive ? "w-full" : "w-0 group-hover:w-full",
                                )}
                                style={{ backgroundColor: GOLD }}
                              />
                            </Link>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </nav>

                <div
                  id="atelier-editorial-preview"
                  className="min-h-0 overflow-y-auto border-l pl-10 xl:pl-14"
                  style={{ borderColor: `${GOLD}28` }}
                >
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={active.id}
                      initial={reduce ? false : { opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduce ? undefined : { opacity: 0, y: -8 }}
                      transition={{ duration: reduce ? 0 : 0.35, ease }}
                      className="h-full"
                    >
                      <EditorialPreview item={active} reduce={reduce} onNavigate={close} />
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

              {/* Mobile / tablet — tap to expand */}
              <div className="mt-4 flex min-h-0 flex-1 flex-col overflow-y-auto lg:hidden">
                <nav aria-label="Primary atelier categories" className="pb-10">
                  {editorialNav.map((item, index) => {
                    const expanded = item.id === expandedId;
                    return (
                      <motion.div
                        key={item.id}
                        initial={reduce ? false : { opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: reduce ? 0 : 0.4,
                          delay: reduce ? 0 : 0.08 + index * 0.04,
                          ease,
                        }}
                        className="border-b"
                        style={{ borderColor: `${GOLD}33` }}
                      >
                        <div className="flex items-center gap-3 py-4">
                          <span className="shrink-0 text-[11px] tracking-[0.28em] uppercase opacity-55">
                            {item.number}
                          </span>
                          <button
                            type="button"
                            aria-expanded={expanded}
                            aria-controls={`${item.id}-panel`}
                            className="flex flex-1 items-center justify-between gap-3 text-left"
                            onClick={() =>
                              setExpandedId((current) => (current === item.id ? null : item.id))
                            }
                          >
                            <span className="font-display text-2xl tracking-[0.08em] uppercase sm:text-3xl">
                              {item.label}
                            </span>
                            <ChevronRight
                              className={cn(
                                "h-4 w-4 shrink-0 transition duration-300",
                                expanded && "rotate-90",
                              )}
                              strokeWidth={1.25}
                            />
                          </button>
                        </div>

                        <AnimatePresence initial={false}>
                          {expanded ? (
                            <motion.div
                              id={`${item.id}-panel`}
                              initial={reduce ? false : { height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={reduce ? undefined : { height: 0, opacity: 0 }}
                              transition={{ duration: reduce ? 0 : 0.35, ease }}
                              className="overflow-hidden"
                            >
                              <div className="pb-6 pl-8 sm:pl-12">
                                <Link
                                  href={item.href}
                                  onClick={close}
                                  className="mb-4 inline-flex text-[11px] tracking-[0.2em] uppercase opacity-70 underline-offset-4 hover:underline"
                                >
                                  View {item.label}
                                </Link>
                                <EditorialPreview
                                  item={item}
                                  reduce={reduce}
                                  onNavigate={close}
                                />
                              </div>
                            </motion.div>
                          ) : null}
                        </AnimatePresence>
                      </motion.div>
                    );
                  })}
                </nav>
              </div>

              <p className="mt-4 hidden shrink-0 text-[10px] tracking-[0.22em] uppercase opacity-45 lg:block">
                Indian Handloom · Atelier Sourcing
              </p>
            </div>
          </motion.aside>
        </>
      ) : null}
    </AnimatePresence>
  );
}
