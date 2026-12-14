"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let registered = false;
let resizeBound = false;

export function getGsap() {
  if (!registered && typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({
      ignoreMobileResize: true,
      // Transform pins survive overflow-x: clip on ancestors (fixed pins do not).
      autoRefreshEvents: "visibilitychange,DOMContentLoaded,load",
    });
    ScrollTrigger.defaults({
      invalidateOnRefresh: true,
    });
    registered = true;
  }
  return { gsap, ScrollTrigger };
}

/** One shared resize refresh for the whole cinematic system. */
export function ensureScrollTriggerResize() {
  if (resizeBound || typeof window === "undefined") return;
  resizeBound = true;
  const { ScrollTrigger } = getGsap();
  let timer: number | undefined;
  window.addEventListener(
    "resize",
    () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => ScrollTrigger.refresh(), 180);
    },
    { passive: true },
  );
}

export function prefersReducedMotion() {
  if (typeof window === "undefined") return true;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export type CinematicBreakpoint = "mobile" | "tablet" | "desktop";

export function getCinematicBreakpoint(): CinematicBreakpoint {
  if (typeof window === "undefined") return "desktop";
  const width = window.innerWidth;
  if (width < 768) return "mobile";
  if (width < 1024) return "tablet";
  return "desktop";
}

/** Soft scrub lag — continuous without wheel hijacking. */
export function scrubLag(breakpoint: CinematicBreakpoint) {
  if (breakpoint === "mobile") return true;
  if (breakpoint === "tablet") return 0.65;
  return 0.85;
}
