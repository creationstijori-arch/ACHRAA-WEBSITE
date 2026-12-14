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

type ShutterTone = "champagne" | "emerald" | "burgundy" | "rose" | "espresso";

const toneClasses: Record<ShutterTone, string> = {
  champagne: "bg-[#F4E9DF]",
  emerald: "bg-emerald",
  burgundy: "bg-burgundy",
  rose: "bg-[#EDE0D8]",
  espresso: "bg-espresso",
};

/**
 * Signature ACHRAA cinematic shutter — scroll-scrubbed split reveal.
 * Use once (bridal). Panels retract in opposite directions while the
 * campaign image and copy resolve underneath.
 */
export function ShutterReveal({
  children,
  tone = "burgundy",
  className,
  enabled = true,
}: {
  children: React.ReactNode;
  tone?: ShutterTone;
  className?: string;
  enabled?: boolean;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);
  const veilRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!enabled) return;
    const root = rootRef.current;
    const left = leftRef.current;
    const right = rightRef.current;
    const veil = veilRef.current;
    if (!root || !left || !right) return;

    if (prefersReducedMotion()) {
      left.style.transform = "translate3d(-105%,0,0)";
      right.style.transform = "translate3d(105%,0,0)";
      if (veil) veil.style.opacity = "0";
      return;
    }

    const { gsap } = getGsap();
    ensureScrollTriggerResize();
    const breakpoint = getCinematicBreakpoint();
    const media = root.querySelectorAll<HTMLElement>("[data-cinematic-media]");
    const copy = root.querySelectorAll<HTMLElement>("[data-cinematic]");
    const isMobile = breakpoint === "mobile";

    const ctx = gsap.context(() => {
      if (media.length) {
        gsap.set(media, {
          scale: isMobile ? 1.05 : 1.1,
          transformOrigin: "50% 50%",
          force3D: true,
        });
      }
      if (copy.length) {
        gsap.set(copy, { opacity: 0, y: 24 });
      }

      if (isMobile) {
        gsap.set([left, right], { autoAlpha: 0 });
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: root,
            start: "top 85%",
            end: "top 35%",
            scrub: scrubLag(breakpoint),
          },
        });
        if (veil) {
          gsap.set(veil, { autoAlpha: 0.65 });
          tl.to(veil, { autoAlpha: 0 }, 0);
        }
        if (media.length) tl.to(media, { scale: 1 }, 0);
        if (copy.length) tl.to(copy, { opacity: 1, y: 0, stagger: 0.05 }, 0.15);
        return;
      }

      gsap.set([left, right], { force3D: true, xPercent: 0, autoAlpha: 1 });
      if (veil) gsap.set(veil, { autoAlpha: 0.28 });

      const pinDistance = breakpoint === "tablet" ? "+=55%" : "+=75%";

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: pinDistance,
          pin: true,
          pinType: "transform",
          scrub: scrubLag(breakpoint),
          anticipatePin: 1,
        },
      });

      // Split panels retract — visible cinematic reveal
      tl.to(left, { xPercent: -105 }, 0);
      tl.to(right, { xPercent: 105 }, 0);
      if (veil) tl.to(veil, { autoAlpha: 0 }, 0);
      if (media.length) tl.to(media, { scale: 1 }, 0);
      if (copy.length) {
        tl.to(copy, { opacity: 1, y: 0, stagger: 0.07 }, 0.25);
      }
    }, root);

    return () => ctx.revert();
  }, [enabled]);

  if (!enabled) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={rootRef} data-shutter-reveal className={cn("relative", className)}>
      <div className="relative z-0">{children}</div>

      <div
        className="pointer-events-none absolute inset-0 z-20 overflow-hidden"
        aria-hidden
      >
        <div
          ref={veilRef}
          className="absolute inset-0 bg-gradient-to-b from-espresso/25 via-transparent to-espresso/10"
        />
        <div
          ref={leftRef}
          className={cn(
            "absolute inset-y-0 left-0 w-1/2 will-change-transform",
            toneClasses[tone],
          )}
        />
        <div
          ref={rightRef}
          className={cn(
            "absolute inset-y-0 right-0 w-1/2 will-change-transform",
            toneClasses[tone],
          )}
        />
      </div>
    </div>
  );
}
