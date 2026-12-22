"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

/**
 * Lightweight, once-only subtle reveal driven by a native IntersectionObserver
 * and pure CSS opacity + transform (no scroll listeners, no re-triggers).
 * Visibility is written straight to `data-*` attributes so revealing never re-renders React.
 */
export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const show = (instant: boolean) => {
      if (instant) el.dataset.instant = "true";
      el.dataset.visible = "true";
    };

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      show(true);
      return;
    }

    // Elements already in or above the viewport (e.g. above-the-fold, hash navigation,
    // or restored scroll position) appear immediately without flashing from opacity 0.
    if (el.getBoundingClientRect().top <= window.innerHeight * 1.05) {
      show(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (
          entries.some(
            (entry) => entry.isIntersecting || entry.boundingClientRect.top < 0,
          )
        ) {
          show(false);
          observer.disconnect();
        }
      },
      { rootMargin: "240px 0px 180px 0px", threshold: 0.01 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={
        delay > 0
          ? { transitionDelay: `${Math.min(delay, 0.1)}s` }
          : undefined
      }
      className={cn("achraa-reveal", className)}
    >
      {children}
    </div>
  );
}
