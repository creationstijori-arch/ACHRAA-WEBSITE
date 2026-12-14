"use client";

import { useEffect } from "react";
import {
  ensureScrollTriggerResize,
  getCinematicBreakpoint,
  getGsap,
  prefersReducedMotion,
  scrubLag,
} from "@/lib/cinematic/gsap";

/**
 * Apple-style hero: pinned campaign image, restrained camera zoom-out,
 * copy fades as the next scene rises underneath.
 */
export function useCinematicHero(sectionRef: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;

    const { gsap, ScrollTrigger } = getGsap();
    ensureScrollTriggerResize();
    const breakpoint = getCinematicBreakpoint();
    const media = section.querySelectorAll<HTMLElement>("[data-cinematic-hero-media]");
    const copy = section.querySelector<HTMLElement>("[data-cinematic-hero-copy]");
    if (!media.length) return;

    const ctx = gsap.context(() => {
      gsap.set(media, {
        scale: breakpoint === "mobile" ? 1.08 : 1.14,
        yPercent: 0,
        transformOrigin: "50% 42%",
        force3D: true,
      });
      if (copy) gsap.set(copy, { opacity: 1, y: 0 });

      // Mobile: no pin — continuous scale + fade as hero leaves
      if (breakpoint === "mobile") {
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom top",
            scrub: scrubLag(breakpoint),
          },
        });
        tl.to(media, { scale: 1, yPercent: 6 }, 0);
        if (copy) tl.to(copy, { opacity: 0, y: -28 }, 0);
        return;
      }

      // Desktop / tablet: short purposeful pin (Apple product-story style)
      const pinDistance = breakpoint === "tablet" ? "+=55%" : "+=85%";

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: pinDistance,
          pin: true,
          pinType: "transform",
          scrub: scrubLag(breakpoint),
          anticipatePin: 1,
        },
      });

      tl.to(media, { scale: 1, yPercent: 4 }, 0);
      if (copy) {
        tl.to(copy, { opacity: 0, y: -36 }, 0.15);
      }
    }, section);

    const refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 400);
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoad);

    return () => {
      window.clearTimeout(refreshTimer);
      window.removeEventListener("load", onLoad);
      ctx.revert();
    };
  }, [sectionRef]);
}
