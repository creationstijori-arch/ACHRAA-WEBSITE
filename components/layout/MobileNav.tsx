"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { ChevronRight, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { editorialNav, type EditorialNavItem } from "@/data/primary-nav";
import { useUiStore } from "@/store/ui-store";
import { ComingSoonBadge } from "@/components/ui/ComingSoonBadge";
import { isComingSoon } from "@/lib/availability";
import { cn } from "@/lib/utils";

const EMERALD = "#123C35";
const GOLD = "#C2A14A";

function EditorialPreview({
  item,
  onNavigate,
}: {
  item: EditorialNavItem;
  onNavigate: () => void;
}) {
  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="mb-6 md:mb-8">
        <p className="text-[10px] tracking-[0.28em] uppercase opacity-60">{item.caption}</p>
        <h3 className="mt-3 type-title">
          {item.label}
        </h3>
        <p className="mt-3 max-w-md text-sm leading-relaxed opacity-75">{item.description}</p>
      </div>

      <nav aria-label={`${item.label} submenu`} className="mb-8 space-y-1">
        {item.links.map((link) => (
          <div key={link.href + link.label}>
            <Link
              href={link.href}
              onClick={onNavigate}
              className="group flex items-center justify-between gap-4 border-b py-3.5 text-[12px] tracking-[0.18em] uppercase transition-colors duration-200 hover:text-ivory"
              style={{ borderColor: `${GOLD}28` }}
            >
              <span className="relative flex items-center gap-3">
                {link.label}
                {isComingSoon(link.href) ? <ComingSoonBadge /> : null}
              </span>
              <ChevronRight
                className="h-3.5 w-3.5 opacity-45 transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:opacity-100"
                strokeWidth={1.25}
              />
            </Link>
          </div>
        ))}
      </nav>

      <div className="group relative mt-auto aspect-[16/10] w-full shrink-0 overflow-hidden bg-[#0e2e28]">
        <Image
          src={item.image}
          alt={item.imageAlt}
          fill
          sizes="(max-width:1024px) 100vw, 48vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#123C35]/80 via-[#123C35]/15 to-transparent" />
        <p className="absolute bottom-4 left-4 right-4 text-[10px] tracking-[0.22em] uppercase text-[#C2A14A]">
          {item.caption}
        </p>
      </div>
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
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  const active =
    editorialNav.find((item) => item.id === activeId) ?? editorialNav[0]!;

  useEffect(() => {
    if (!open) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    setActiveId(editorialNav[0]?.id ?? "new-arrivals");
    setExpandedId(null);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const raf = window.requestAnimationFrame(() => {
      closeBtnRef.current?.focus({ preventScroll: true });
    });
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.cancelAnimationFrame(raf);
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
      previouslyFocused?.focus?.({ preventScroll: true });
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
            exit={reduce ? undefined : { opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={close}
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-labelledby={labelId}
            className="fixed inset-0 z-[85] flex h-dvh w-full flex-col overflow-hidden text-[#C2A14A]"
            style={{ backgroundColor: EMERALD }}
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduce ? undefined : { opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.3, ease: [0.22, 1, 0.36, 1] }}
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
                  ref={closeBtnRef}
                  type="button"
                  onClick={close}
                  aria-label="Close navigation"
                  className="group relative flex h-11 w-11 items-center justify-center transition-opacity duration-200 hover:opacity-80"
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

              {/* Desktop / large tablet — categories + flicker-free editorial panel */}
              <div className="mt-6 hidden min-h-0 flex-1 gap-10 lg:mt-10 lg:grid lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.15fr)] lg:gap-14 xl:gap-20">
                <nav
                  className="flex min-h-0 flex-col justify-center overflow-y-auto pr-2"
                  aria-label="Primary atelier categories"
                >
                  {editorialNav.map((item) => {
                    const isActive = item.id === activeId;
                    return (
                      <div
                        key={item.id}
                        className="border-b"
                        style={{ borderColor: `${GOLD}33` }}
                        onMouseEnter={() => {
                          if (!isCoarse) setActiveId(item.id);
                        }}
                        onPointerEnter={() => {
                          if (!isCoarse) setActiveId(item.id);
                        }}
                        onFocusCapture={() => setActiveId(item.id)}
                      >
                        <div className="flex items-baseline gap-4 py-3.5 xl:gap-5 xl:py-4">
                          <span
                            className={cn(
                              "shrink-0 text-[10px] tracking-[0.28em] uppercase transition-opacity duration-200 xl:text-[11px]",
                              isActive ? "opacity-100" : "opacity-50",
                            )}
                          >
                            {item.number}
                          </span>
                          <Link
                            href={item.href}
                            onClick={close}
                            onFocus={() => setActiveId(item.id)}
                            className={cn(
                              "group relative text-[1.05rem] font-medium tracking-[0.22em] uppercase transition-colors duration-200 xl:text-[1.15rem] 2xl:text-[1.25rem]",
                              isActive ? "text-ivory" : "hover:text-ivory/90",
                            )}
                            aria-describedby="atelier-editorial-preview"
                          >
                            {item.label}
                            <span
                              aria-hidden
                              className={cn(
                                "absolute -bottom-1 left-0 h-px w-full origin-left transition-transform duration-300 ease-out",
                                isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
                              )}
                              style={{ backgroundColor: GOLD }}
                            />
                          </Link>
                        </div>
                      </div>
                    );
                  })}
                </nav>

                <div
                  id="atelier-editorial-preview"
                  className="min-h-0 overflow-y-auto border-l pl-10 xl:pl-14"
                  style={{ borderColor: `${GOLD}28` }}
                >
                  <EditorialPreview item={active} onNavigate={close} />
                </div>
              </div>

              {/* Mobile / tablet — tap to expand */}
              <div className="mt-4 flex min-h-0 flex-1 flex-col overflow-y-auto lg:hidden">
                <nav aria-label="Primary atelier categories" className="pb-10">
                  {editorialNav.map((item) => {
                    const expanded = item.id === expandedId;
                    return (
                      <div
                        key={item.id}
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
                            <span className="text-[1.05rem] font-medium tracking-[0.2em] uppercase sm:text-lg">
                              {item.label}
                            </span>
                            <ChevronRight
                              className={cn(
                                "h-4 w-4 shrink-0 transition-transform duration-200",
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
                              transition={{ duration: reduce ? 0 : 0.3, ease: [0.22, 1, 0.36, 1] }}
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
                                <EditorialPreview item={item} onNavigate={close} />
                              </div>
                            </motion.div>
                          ) : null}
                        </AnimatePresence>
                      </div>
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
