"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import {
  textileMapBounds as bounds,
  textileMapNote,
  textileRegions,
  type TextileRegion,
} from "@/data/textile-map";
import { cn } from "@/lib/utils";

const MAP_W = 100;
const MAP_H = 108;

function project(lat: number, lng: number) {
  return {
    x: ((lng - bounds.west) / (bounds.east - bounds.west)) * MAP_W,
    y: ((bounds.north - lat) / (bounds.north - bounds.south)) * MAP_H,
  };
}

const parallels = [10, 15, 20, 25, 30];
const meridians = [70, 75, 80, 85, 90, 95];
const tropicY = project(23.44, bounds.west).y;

const labelSide: Record<string, "left" | "right"> = {
  bengal: "right",
  varanasi: "right",
  chanderi: "left",
  kanchipuram: "right",
};

export function TextileMapIndia() {
  const [activeId, setActiveId] = useState(textileRegions[0].id);
  const active: TextileRegion =
    textileRegions.find((region) => region.id === activeId) ?? textileRegions[0];

  return (
    <div>
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-12 xl:gap-16">
        {/* Cartographic plate */}
        <div className="self-start border border-gold/30 bg-emerald text-champagne">
          <div className="relative mx-auto w-full max-w-[34rem]" style={{ aspectRatio: `${MAP_W} / ${MAP_H}` }}>
            <svg
              viewBox={`0 0 ${MAP_W} ${MAP_H}`}
              className="absolute inset-0 h-full w-full"
              aria-hidden
            >
              <defs>
                <radialGradient id="textileMapGlow" cx="55%" cy="55%" r="60%">
                  <stop offset="0%" stopColor="#1d5246" stopOpacity="0.9" />
                  <stop offset="100%" stopColor="#123c35" stopOpacity="0" />
                </radialGradient>
              </defs>
              <rect width={MAP_W} height={MAP_H} fill="url(#textileMapGlow)" />

              {parallels.map((lat) => {
                const { y } = project(lat, bounds.west);
                return (
                  <g key={`lat-${lat}`}>
                    <line x1="0" x2={MAP_W} y1={y} y2={y} stroke="rgba(194,161,74,0.16)" strokeWidth="0.18" />
                    <text x="1.4" y={y - 0.8} fill="rgba(214,191,138,0.55)" fontSize="1.9" letterSpacing="0.06em">
                      {lat}°N
                    </text>
                  </g>
                );
              })}
              {meridians.map((lng) => {
                const { x } = project(bounds.south, lng);
                return (
                  <g key={`lng-${lng}`}>
                    <line y1="0" y2={MAP_H} x1={x} x2={x} stroke="rgba(194,161,74,0.16)" strokeWidth="0.18" />
                    <text x={x + 0.8} y={MAP_H - 1.6} fill="rgba(214,191,138,0.55)" fontSize="1.9" letterSpacing="0.06em">
                      {lng}°E
                    </text>
                  </g>
                );
              })}

              <line
                x1="0"
                x2={MAP_W}
                y1={tropicY}
                y2={tropicY}
                stroke="rgba(194,161,74,0.5)"
                strokeWidth="0.22"
                strokeDasharray="1.2 1"
              />
              <text x="3" y={tropicY + 3.2} fill="rgba(214,191,138,0.75)" fontSize="2" fontStyle="italic" className="font-display">
                Tropic of Cancer
              </text>

              <text x="6" y="78" fill="rgba(244,237,227,0.38)" fontSize="3" fontStyle="italic" className="font-display">
                Arabian Sea
              </text>
              <text x="70" y="95" fill="rgba(244,237,227,0.38)" fontSize="3" fontStyle="italic" className="font-display">
                Bay of Bengal
              </text>

              {/* Compass */}
              <g transform="translate(90 11)" stroke="rgba(194,161,74,0.7)" fill="none" strokeWidth="0.25">
                <circle r="4.2" />
                <path d="M0 -6.2 L1.1 0 L0 6.2 L-1.1 0 Z" fill="rgba(194,161,74,0.35)" />
                <path d="M-6.2 0 L0 0.8 L6.2 0 L0 -0.8 Z" />
                <text y="-7.4" textAnchor="middle" fill="rgba(214,191,138,0.85)" stroke="none" fontSize="2.2">
                  N
                </text>
              </g>

              {/* Plate frame */}
              <rect x="0.8" y="0.8" width={MAP_W - 1.6} height={MAP_H - 1.6} fill="none" stroke="rgba(194,161,74,0.45)" strokeWidth="0.2" />
            </svg>

            <p className="absolute left-4 top-4 font-display text-lg italic text-ivory/90 md:left-6 md:top-6 md:text-xl">
              India
            </p>

            {textileRegions.map((region) => {
              const { x, y } = project(region.lat, region.lng);
              const selected = region.id === active.id;
              const side = labelSide[region.id] ?? "right";
              return (
                <button
                  key={region.id}
                  type="button"
                  onClick={() => setActiveId(region.id)}
                  aria-pressed={selected}
                  aria-label={`${region.name}: ${region.traditions.join(", ")}`}
                  className="group absolute flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center"
                  style={{ left: `${x}%`, top: `${(y / MAP_H) * 100}%` }}
                >
                  <span
                    className={cn(
                      "absolute h-7 w-7 rounded-full border transition-[border-color,transform] duration-300",
                      selected ? "scale-100 border-gold" : "scale-75 border-gold/40 group-hover:border-gold/80",
                    )}
                    aria-hidden
                  />
                  <span
                    className={cn(
                      "relative h-2.5 w-2.5 rounded-full transition-colors duration-300",
                      selected ? "bg-gold" : "bg-champagne/80 group-hover:bg-gold",
                    )}
                    aria-hidden
                  />
                  <span
                    className={cn(
                      "pointer-events-none absolute top-1/2 -translate-y-1/2 whitespace-nowrap font-display text-base leading-none transition-colors duration-300 md:text-lg",
                      side === "right" ? "left-[2.4rem]" : "right-[2.4rem]",
                      selected ? "text-ivory" : "text-champagne/80 group-hover:text-ivory",
                    )}
                    aria-hidden
                  >
                    {region.name}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap gap-2 border-t border-gold/20 px-4 py-4 md:px-6" role="group" aria-label="Choose a textile region">
            {textileRegions.map((region) => (
              <button
                key={region.id}
                type="button"
                onClick={() => setActiveId(region.id)}
                aria-pressed={region.id === active.id}
                className={cn(
                  "min-h-11 px-4 text-[11px] tracking-[0.14em] uppercase transition-colors duration-300",
                  region.id === active.id
                    ? "bg-gold text-espresso"
                    : "border border-gold/35 text-champagne hover:border-gold hover:text-ivory",
                )}
              >
                {region.name}
              </button>
            ))}
          </div>
        </div>

        {/* Region detail */}
        <article key={active.id} className="achraa-fade-in flex flex-col" aria-live="polite">
          <div className="relative aspect-[4/3] overflow-hidden bg-beige">
            <Image
              src={active.image}
              alt={active.imageAlt}
              fill
              className="object-cover object-[center_14%]"
              sizes="(max-width: 1024px) 100vw, 45vw"
            />
          </div>
          <p className="section-number mt-7">{active.place}</p>
          <h3 className="mt-3 font-display text-4xl leading-tight text-emerald md:text-5xl">{active.name}</h3>
          <ul className="mt-5 flex flex-wrap gap-2" aria-label="Weaving traditions">
            {active.traditions.map((tradition) => (
              <li key={tradition} className="border border-gold/40 px-3 py-1.5 font-display text-base italic text-espresso">
                {tradition}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-[15px] leading-[1.8] text-espresso/85">{active.description}</p>
          {active.note ? (
            <p className="mt-4 border-l border-gold/60 pl-4 text-sm leading-relaxed text-muted">{active.note}</p>
          ) : null}
          <div className="mt-7 flex flex-col gap-3">
            {active.links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="group inline-flex min-h-11 items-center gap-3 self-start text-[12px] tracking-[0.16em] uppercase text-emerald transition-colors hover:text-gold"
              >
                <span className="border-b border-gold/50 pb-1 group-hover:border-gold">{link.label}</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
              </Link>
            ))}
          </div>
        </article>
      </div>

      <p className="mt-8 max-w-3xl text-xs leading-relaxed text-muted">{textileMapNote}</p>
    </div>
  );
}
