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
 * Apple-style pinned campaign beat:
 * image stays framed while scroll drives scale + copy reveal,
 * then releases into the next section.
 */
export function PinnedStory({
  children,
  className,
  intensity = "medium",
}: {
  children: React.ReactNode;
  className?: string;
  intensity?: "soft" | "medium" | "strong";
}) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return;

    const { gsap } = getGsap();
    ensureScrollTriggerResize();
    const breakpoint = getCinematicBreakpoint();
    const media = root.querySelectorAll<HTMLElement>("[data-cinematic-media]");
    const copy = root.querySelectorAll<HTMLElement>("[data-cinematic]");

    const startScale =
      intensity === "strong" ? 1.16 : intensity === "medium" ? 1.1 : 1.06;
    const pinDistance =
      breakpoint === "mobile"
        ? null
        : breakpoint === "tablet"
          ? intensity === "strong"
            ? "+=60%"
            : "+=45%"
          : intensity === "strong"
            ? "+=95%"
            : intensity === "medium"
              ? "+=70%"
              : "+=50%";

    const ctx = gsap.context(() => {
      if (media.length) {
        gsap.set(media, {
          scale: breakpoint === "mobile" ? Math.min(startScale, 1.06) : startScale,
          yPercent: breakpoint === "mobile" ? 0 : -2,
          transformOrigin: "50% 50%",
          force3D: true,
        });
      }
      if (copy.length) {
        gsap.set(copy, {
          opacity: 0,
          y: breakpoint === "mobile" ? 18 : 28,
        });
      }

      // Mobile: scrub without pin
      if (!pinDistance) {
        if (media.length) {
          gsap.to(media, {
            scale: 1,
            yPercent: 4,
            ease: "none",
            scrollTrigger: {
              trigger: root,
              start: "top 80%",
              end: "bottom 35%",
              scrub: scrubLag(breakpoint),
            },
          });
        }
        if (copy.length) {
          gsap.to(copy, {
            opacity: 1,
            y: 0,
            ease: "none",
            stagger: 0.06,
            scrollTrigger: {
              trigger: root,
              start: "top 75%",
              end: "top 40%",
              scrub: scrubLag(breakpoint),
            },
          });
        }
        return;
      }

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

      if (media.length) {
        tl.to(media, { scale: 1, yPercent: 3 }, 0);
      }
      if (copy.length) {
        tl.to(
          copy,
          {
            opacity: 1,
            y: 0,
            stagger: 0.08,
          },
          0.08,
        );
      }
    }, root);

    return () => ctx.revert();
  }, [intensity]);

  return (
    <div
      ref={rootRef}
      data-pinned-story
      data-editorial-scene
      className={cn("relative", className)}
    >
      {children}
    </div>
  );
}
