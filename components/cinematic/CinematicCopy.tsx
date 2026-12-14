"use client";

import { useEffect, useRef } from "react";
import {
  ensureScrollTriggerResize,
  getCinematicBreakpoint,
  getGsap,
  prefersReducedMotion,
  scrubLag,
} from "@/lib/cinematic/gsap";
import { cn } from "@/lib/utils";

/**
 * Scroll-linked typography reveal.
 * Skips when a parent scene already drives [data-cinematic].
 */
export function CinematicCopy({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return;

    if (
      root.closest("[data-editorial-scene]") ||
      root.closest("[data-pinned-story]") ||
      root.closest("[data-shutter-reveal]")
    ) {
      return;
    }

    const { gsap } = getGsap();
    ensureScrollTriggerResize();
    const breakpoint = getCinematicBreakpoint();
    const items = root.querySelectorAll<HTMLElement>("[data-cinematic]");
    if (!items.length) return;

    const ctx = gsap.context(() => {
      gsap.set(items, {
        opacity: 0,
        y: breakpoint === "mobile" ? 16 : 26,
      });
      gsap.to(items, {
        opacity: 1,
        y: 0,
        ease: "none",
        stagger: 0.05,
        scrollTrigger: {
          trigger: root,
          start: "top 78%",
          end: "top 45%",
          scrub: scrubLag(breakpoint),
        },
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className={cn(className)}>
      {children}
    </div>
  );
}
