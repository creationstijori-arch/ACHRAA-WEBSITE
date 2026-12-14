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
 * Scroll-linked editorial beat (no pin): image scale + parallax + copy reveal.
 * Use for sections that need atmosphere without trapping scroll.
 */
export function EditorialScene({
  children,
  className,
  intensity = "soft",
}: {
  children: React.ReactNode;
  className?: string;
  intensity?: "soft" | "medium";
}) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return;
    // Avoid double-driving when nested under PinnedStory
    if (root.closest("[data-pinned-story]") && root !== root.closest("[data-pinned-story]")) {
      return;
    }

    const { gsap } = getGsap();
    ensureScrollTriggerResize();
    const breakpoint = getCinematicBreakpoint();
    const media = root.querySelectorAll<HTMLElement>("[data-cinematic-media]");
    const copy = root.querySelectorAll<HTMLElement>("[data-cinematic]");
    const startScale = intensity === "medium" ? 1.1 : 1.06;

    const ctx = gsap.context(() => {
      if (media.length) {
        gsap.set(media, {
          scale: breakpoint === "mobile" ? 1.04 : startScale,
          yPercent: -3,
          transformOrigin: "50% 50%",
          force3D: true,
        });
        gsap.to(media, {
          scale: 1,
          yPercent: 5,
          ease: "none",
          scrollTrigger: {
            trigger: root,
            start: "top 90%",
            end: "bottom 20%",
            scrub: scrubLag(breakpoint),
          },
        });
      }

      if (copy.length) {
        gsap.set(copy, {
          opacity: 0,
          y: breakpoint === "mobile" ? 16 : 26,
        });
        gsap.to(copy, {
          opacity: 1,
          y: 0,
          ease: "none",
          stagger: 0.05,
          scrollTrigger: {
            trigger: root,
            start: "top 78%",
            end: "top 42%",
            scrub: scrubLag(breakpoint),
          },
        });
      }
    }, root);

    return () => ctx.revert();
  }, [intensity]);

  return (
    <div ref={rootRef} data-editorial-scene className={cn("relative", className)}>
      {children}
    </div>
  );
}
