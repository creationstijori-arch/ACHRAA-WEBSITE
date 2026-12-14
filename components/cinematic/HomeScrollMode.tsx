"use client";

import { useEffect } from "react";
import {
  ensureScrollTriggerResize,
  getGsap,
  prefersReducedMotion,
} from "@/lib/cinematic/gsap";

/**
 * Homepage scroll hygiene:
 * - native scrolling (no Lenis / wheel hijack)
 * - disable CSS smooth-scroll while cinematic scrub is active
 * - shared refresh after layout / images settle
 */
export function HomeScrollMode() {
  useEffect(() => {
    const html = document.documentElement;
    const previous = html.style.scrollBehavior;
    html.style.scrollBehavior = "auto";
    html.classList.add("cinematic-scroll");
    ensureScrollTriggerResize();

    if (prefersReducedMotion()) {
      return () => {
        html.style.scrollBehavior = previous;
        html.classList.remove("cinematic-scroll");
      };
    }

    const { ScrollTrigger } = getGsap();
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    const t1 = window.setTimeout(refresh, 200);
    const t2 = window.setTimeout(refresh, 700);
    const t3 = window.setTimeout(refresh, 1400);

    return () => {
      html.style.scrollBehavior = previous;
      html.classList.remove("cinematic-scroll");
      window.removeEventListener("load", refresh);
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, []);

  return null;
}
