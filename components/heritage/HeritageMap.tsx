"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { textileCentres, type TextileCentre } from "@/data/heritage";
import { cn } from "@/lib/utils";

export function HeritageMap() {
  const reduce = useReducedMotion();
  const [activeId, setActiveId] = useState(textileCentres[0]?.id ?? "santipur");
  const active: TextileCentre =
    textileCentres.find((centre) => centre.id === activeId) ?? textileCentres[0];

  return (
    <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
      <div className="relative overflow-hidden border border-gold/30 bg-espresso text-champagne">
        <div className="jaali-pattern pointer-events-none absolute inset-0 opacity-[0.08]" aria-hidden />
        <div className="relative aspect-[5/4] w-full p-6 md:p-8">
          <p className="text-[10px] tracking-[0.22em] uppercase text-gold">
            Historical Bengal · Present borders noted
          </p>
          <svg
            viewBox="0 0 100 100"
            className="mt-4 h-[85%] w-full"
            role="img"
            aria-label="Stylised map of Bengal textile centres"
          >
            <defs>
              <linearGradient id="bengalLand" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#1F4A3A" />
                <stop offset="100%" stopColor="#14352A" />
              </linearGradient>
            </defs>
            {/* West Bengal–leaning landmass */}
            <path
              d="M12 22 C22 14, 38 12, 48 20 C55 26, 52 40, 46 48 C40 58, 28 66, 18 62 C10 58, 8 36, 12 22 Z"
              fill="url(#bengalLand)"
              stroke="rgba(201,169,110,0.45)"
              strokeWidth="0.4"
            />
            {/* Bangladesh–leaning landmass */}
            <path
              d="M52 30 C64 22, 78 24, 86 36 C92 48, 88 62, 76 68 C64 74, 54 66, 50 54 C46 42, 46 36, 52 30 Z"
              fill="#244F3F"
              stroke="rgba(201,169,110,0.35)"
              strokeWidth="0.4"
            />
            <text x="24" y="40" fill="rgba(245,236,220,0.55)" fontSize="3.2" letterSpacing="0.08em">
              WEST BENGAL
            </text>
            <text x="62" y="50" fill="rgba(245,236,220,0.55)" fontSize="3.2" letterSpacing="0.08em">
              BANGLADESH
            </text>
            {textileCentres.map((centre) => {
              const selected = centre.id === active.id;
              return (
                <g key={centre.id}>
                  <circle
                    cx={centre.map.x}
                    cy={centre.map.y}
                    r={selected ? 2.8 : 1.9}
                    fill={selected ? "#C9A96E" : "rgba(201,169,110,0.75)"}
                    className="cursor-pointer"
                    onClick={() => setActiveId(centre.id)}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        setActiveId(centre.id);
                      }
                    }}
                    role="button"
                    tabIndex={0}
                    aria-label={`${centre.name}, ${centre.craft}`}
                    aria-pressed={selected}
                  />
                </g>
              );
            })}
          </svg>
        </div>
        <div className="flex flex-wrap gap-2 border-t border-gold/20 px-5 py-4">
          {textileCentres.map((centre) => (
            <button
              key={centre.id}
              type="button"
              onClick={() => setActiveId(centre.id)}
              className={cn(
                "px-3 py-1.5 text-[10px] tracking-[0.16em] uppercase transition",
                centre.id === active.id
                  ? "bg-gold text-espresso"
                  : "border border-gold/30 text-champagne/85 hover:border-gold hover:text-gold",
              )}
            >
              {centre.name}
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.article
          key={active.id}
          initial={reduce ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduce ? undefined : { opacity: 0, y: -8 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="border border-gold/25 bg-beige/30 p-6 md:p-8"
        >
          <p className="text-[11px] tracking-[0.2em] uppercase text-gold">{active.region}</p>
          <h3 className="mt-3 font-display text-3xl text-emerald md:text-4xl">{active.name}</h3>
          <p className="mt-2 font-display text-lg italic text-burgundy">{active.craft}</p>
          <div className="ornament-rule mt-5 justify-start">
            <span className="ornament-diamond" />
          </div>
          <div className="relative mt-6 aspect-[4/3] overflow-hidden bg-beige">
            <Image
              src={active.image}
              alt={active.craft}
              fill
              className="object-cover"
              sizes="(max-width:1024px) 100vw, 40vw"
            />
          </div>
          <p className="mt-5 text-sm leading-relaxed text-muted md:text-base">{active.summary}</p>
          <p className="mt-4 text-sm leading-relaxed text-espresso/85 md:text-base">
            <span className="tracking-[0.14em] uppercase text-gold text-[11px]">Signature · </span>
            {active.characteristics}
          </p>
        </motion.article>
      </AnimatePresence>
    </div>
  );
}
