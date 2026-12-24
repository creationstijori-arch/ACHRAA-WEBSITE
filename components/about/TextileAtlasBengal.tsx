"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useRef, useState, type CSSProperties } from "react";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Search, X } from "lucide-react";
import {
  atlasIntro,
  atlasKindLabel,
  atlasRegions,
  atlasStatusLabel,
  atlasTraditions,
  getAtlasTradition,
  type AtlasRegion,
  type AtlasStatus,
  type AtlasTraditionKind,
} from "@/data/bengal-atlas";
import {
  atlasDistricts,
  atlasGeoCredit,
  atlasRivers,
  atlasView,
  bangladeshPath,
  neighbourStatesPath,
  projectAtlas,
  westBengalPath,
} from "@/data/bengal-atlas-geo";
import { cn } from "@/lib/utils";

const W = atlasView.width;
const H = atlasView.height;
const KM_PER_UNIT = 111.32 / (projectAtlas(0, 0).y - projectAtlas(1, 0).y);

type ViewBox = { x: number; y: number; w: number; h: number };
type ViewMode = "full" | "belt";

const FULL_VIEW: ViewBox = { x: 0, y: 0, w: W, h: H };

const regionPoints = Object.fromEntries(
  atlasRegions.map((region) => [region.id, projectAtlas(region.lat, region.lng)]),
) as Record<string, { x: number; y: number }>;

const beltRegions = atlasRegions.filter((region) => region.belt);

const BELT_VIEW: ViewBox = (() => {
  const xs = beltRegions.map((region) => regionPoints[region.id].x);
  const ys = beltRegions.map((region) => regionPoints[region.id].y);
  const minX = Math.min(...xs);
  const maxX = Math.max(...xs);
  const minY = Math.min(...ys);
  const maxY = Math.max(...ys);
  let w = maxX - minX + 8;
  let h = maxY - minY + 5.2;
  if (h / w > H / W) w = (h * W) / H;
  else h = (w * H) / W;
  return { x: (minX + maxX) / 2 - w / 2, y: (minY + maxY) / 2 - h / 2, w, h };
})();

const views: Record<ViewMode, ViewBox> = { full: FULL_VIEW, belt: BELT_VIEW };

function toPercent(view: ViewBox, point: { x: number; y: number }) {
  return {
    left: ((point.x - view.x) / view.w) * 100,
    top: ((point.y - view.y) / view.h) * 100,
  };
}

function isInside(position: { left: number; top: number }, margin = 2) {
  return (
    position.left > -margin &&
    position.left < 100 + margin &&
    position.top > -margin &&
    position.top < 100 + margin
  );
}

type MapLabel = { text: string; lat: number; lng: number; view: ViewMode; kind: "area" | "river" | "district" | "sea" };

const mapLabels: MapLabel[] = [
  { text: "Nepal", lat: 26.95, lng: 86.55, view: "full", kind: "area" },
  { text: "Bhutan", lat: 27.12, lng: 90.25, view: "full", kind: "area" },
  { text: "Bihar", lat: 25.65, lng: 86.75, view: "full", kind: "area" },
  { text: "Jharkhand", lat: 24.35, lng: 86.35, view: "full", kind: "area" },
  { text: "Odisha", lat: 21.78, lng: 86.55, view: "full", kind: "area" },
  { text: "Assam", lat: 26.02, lng: 90.55, view: "full", kind: "area" },
  { text: "Meghalaya", lat: 25.55, lng: 90.25, view: "full", kind: "area" },
  { text: "Bangladesh", lat: 23.15, lng: 89.75, view: "full", kind: "area" },
  { text: "Bay of Bengal", lat: 21.62, lng: 89.55, view: "full", kind: "sea" },
  { text: "Ganga", lat: 25.42, lng: 87.3, view: "full", kind: "river" },
  { text: "Bhagirathi", lat: 23.82, lng: 87.98, view: "full", kind: "river" },
  { text: "Padma", lat: 23.86, lng: 89.05, view: "full", kind: "river" },
  { text: "Jamuna", lat: 25.05, lng: 90.02, view: "full", kind: "river" },
  { text: "Teesta", lat: 26.62, lng: 88.92, view: "full", kind: "river" },
  { text: "Nadia", lat: 23.32, lng: 88.66, view: "belt", kind: "district" },
  { text: "Purba Bardhaman", lat: 23.47, lng: 88.13, view: "belt", kind: "district" },
  { text: "Hooghly", lat: 22.86, lng: 87.98, view: "belt", kind: "district" },
  { text: "North 24 Parganas", lat: 22.86, lng: 88.55, view: "belt", kind: "district" },
  { text: "Bhagirathi–Hooghly", lat: 23.1, lng: 88.43, view: "belt", kind: "river" },
];

const kolkata = projectAtlas(22.5726, 88.3639);

const statusStyles: Record<AtlasStatus, string> = {
  current: "bg-gold text-espresso",
  heritage: "border border-gold/55 text-[#7a6126]",
  future: "border border-dashed border-gold/70 text-[#7a6126]",
};

export function AtlasStatusLabel({ status, className }: { status: AtlasStatus; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-2 py-1 text-[9.5px] leading-none font-medium tracking-[0.18em] uppercase",
        statusStyles[status],
        className,
      )}
    >
      {atlasStatusLabel[status]}
    </span>
  );
}

function regionSearchText(region: AtlasRegion) {
  const traditions = region.traditionIds.map((id) => getAtlasTradition(id)?.name ?? "");
  return [region.name, region.locality, region.district, region.country, region.specialty, ...traditions, ...region.varieties]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();
}

function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function TextileAtlasBengal() {
  const [activeId, setActiveId] = useState(atlasRegions[0].id);
  const [mode, setMode] = useState<ViewMode>(atlasRegions[0].belt ? "belt" : "full");
  const [query, setQuery] = useState("");
  const plateRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLElement>(null);

  const active = atlasRegions.find((region) => region.id === activeId) ?? atlasRegions[0];
  const activeIndex = atlasRegions.indexOf(active);
  const view = views[mode];
  const zoom = W / view.w;

  const normalizedQuery = query.trim().toLowerCase();
  const matches = useMemo(() => {
    if (!normalizedQuery) return new Set(atlasRegions.map((region) => region.id));
    return new Set(
      atlasRegions.filter((region) => regionSearchText(region).includes(normalizedQuery)).map((region) => region.id),
    );
  }, [normalizedQuery]);

  const filteredRegions = atlasRegions.filter((region) => matches.has(region.id));

  function selectRegion(id: string, options?: { scrollTo?: "plate" }) {
    const region = atlasRegions.find((item) => item.id === id);
    if (!region) return;
    setActiveId(id);
    setMode(region.belt ? "belt" : "full");
    if (options?.scrollTo === "plate") {
      plateRef.current?.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
    }
  }

  function step(delta: number) {
    const next = atlasRegions[(activeIndex + delta + atlasRegions.length) % atlasRegions.length];
    selectRegion(next.id);
  }

  function readProfile() {
    profileRef.current?.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
  }

  const scaleKm = mode === "full" ? 50 : 10;
  const scaleWidth = (scaleKm / KM_PER_UNIT / view.w) * 100;
  const zoomStyle: CSSProperties = {
    transform: `scale(${zoom}) translate(${-view.x}px, ${-view.y}px)`,
    transformOrigin: "0 0",
    transformBox: "view-box",
  };
  const kolkataPos = toPercent(view, kolkata);
  const beltFrame = toPercent(FULL_VIEW, { x: BELT_VIEW.x, y: BELT_VIEW.y });

  return (
    <div>
      {/* Region index */}
      <div className="border-y border-gold/25 py-6 md:py-7">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="w-full md:max-w-sm">
            <label htmlFor="atlas-search" className="text-[11px] tracking-[0.18em] uppercase text-gold">
              Search the atlas
            </label>
            <div className="relative mt-3">
              <Search className="pointer-events-none absolute left-0 top-1/2 h-4 w-4 -translate-y-1/2 text-gold" aria-hidden />
              <input
                id="atlas-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Region, district or weave — e.g. Jamdani"
                className="h-12 w-full border-0 border-b border-gold/45 bg-transparent pl-7 pr-10 font-display text-xl text-espresso placeholder:text-[15px] placeholder:font-sans placeholder:text-muted focus:border-gold focus:outline-none [&::-webkit-search-cancel-button]:hidden"
                aria-describedby="atlas-search-count"
              />
              {query ? (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  className="absolute right-0 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center text-espresso/60 hover:text-emerald"
                  aria-label="Clear search"
                >
                  <X className="h-4 w-4" aria-hidden />
                </button>
              ) : null}
            </div>
          </div>
          <p id="atlas-search-count" className="text-[12px] tracking-[0.14em] uppercase text-muted" aria-live="polite">
            {normalizedQuery
              ? `${filteredRegions.length} of ${atlasRegions.length} regions`
              : `${atlasRegions.length} documented regions`}
          </p>
        </div>

        {filteredRegions.length ? (
          <div
            role="group"
            aria-label="Textile regions"
            className="scrollbar-hide -mx-4 mt-6 flex gap-2 overflow-x-auto px-4 pb-1 md:mx-0 md:flex-wrap md:overflow-visible md:px-0"
          >
            {filteredRegions.map((region) => {
              const selected = region.id === active.id;
              return (
                <button
                  key={region.id}
                  type="button"
                  onClick={() => selectRegion(region.id)}
                  aria-pressed={selected}
                  className={cn(
                    "flex min-h-11 shrink-0 flex-col items-start justify-center px-4 py-2 text-left transition-colors duration-300",
                    selected
                      ? "bg-emerald text-ivory"
                      : "border border-gold/35 text-espresso hover:border-gold hover:bg-ivory",
                  )}
                >
                  <span className="font-display text-lg leading-none">{region.name}</span>
                  <span
                    className={cn(
                      "mt-1 text-[9.5px] tracking-[0.16em] uppercase",
                      selected ? "text-champagne" : "text-muted",
                    )}
                  >
                    {region.context === "greater-bengal" ? "Bangladesh · context" : region.district}
                  </span>
                </button>
              );
            })}
          </div>
        ) : (
          <p className="mt-6 font-display text-xl italic text-espresso/70">
            No regions match “{query}”. Try a district such as Nadia, or a weave such as Tant.
          </p>
        )}
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-[auto_minmax(0,1fr)] lg:gap-12 xl:gap-16">
        {/* Cartographic plate */}
        <div
          ref={plateRef}
          id="atlas-plate"
          className="mx-auto w-full max-w-[var(--plate-max)] scroll-mt-28 self-start lg:sticky lg:top-28 lg:mx-0 lg:w-[var(--plate-width)] lg:max-w-none"
          style={
            {
              "--plate-width": `min(50vw, 44rem, calc((100svh - 20rem) * ${W / H}))`,
              "--plate-max": `max(20rem, calc((100svh - 16rem) * ${W / H}))`,
            } as CSSProperties
          }
        >
          <div className="border border-gold/35 bg-emerald text-champagne">
            <div className="flex items-center justify-between gap-3 border-b border-gold/20 px-4 py-3 md:px-5">
              <p className="font-display text-lg italic leading-tight text-ivory md:text-xl">
                {mode === "full" ? "West Bengal" : "The Bhagirathi weaving belt"}
              </p>
              <div className="flex shrink-0" role="group" aria-label="Map view">
                {(["full", "belt"] as const).map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setMode(item)}
                    aria-pressed={mode === item}
                    className={cn(
                      "min-h-11 px-3 text-[10px] tracking-[0.16em] uppercase transition-colors duration-300 md:px-4",
                      mode === item ? "bg-gold text-espresso" : "border border-gold/35 text-champagne hover:text-ivory",
                    )}
                  >
                    {item === "full" ? "Full map" : "Weaving belt"}
                  </button>
                ))}
              </div>
            </div>

            <div className="relative w-full overflow-hidden" style={{ aspectRatio: `${W} / ${H}` }}>
              <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full" aria-hidden>
                <defs>
                  <radialGradient id="atlasGlow" cx="50%" cy="60%" r="70%">
                    <stop offset="0%" stopColor="#1a4a40" />
                    <stop offset="100%" stopColor="#123c35" />
                  </radialGradient>
                </defs>
                <rect width={W} height={H} fill="url(#atlasGlow)" />

                <g
                  style={zoomStyle}
                  className="transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
                >
                  {[22, 23, 24, 25, 26, 27].map((lat) => {
                    const y = projectAtlas(lat, 86).y;
                    return <line key={`lat-${lat}`} x1={-20} x2={W + 20} y1={y} y2={y} stroke="rgba(194,161,74,0.13)" strokeWidth="0.6" vectorEffect="non-scaling-stroke" />;
                  })}
                  {[86, 87, 88, 89, 90].map((lng) => {
                    const x = projectAtlas(24, lng).x;
                    return <line key={`lng-${lng}`} y1={-20} y2={H + 20} x1={x} x2={x} stroke="rgba(194,161,74,0.13)" strokeWidth="0.6" vectorEffect="non-scaling-stroke" />;
                  })}

                  <path d={neighbourStatesPath} fill="rgba(244,237,227,0.035)" stroke="rgba(194,161,74,0.22)" strokeWidth="0.7" vectorEffect="non-scaling-stroke" />
                  <path d={bangladeshPath} fill="rgba(244,237,227,0.05)" stroke="rgba(194,161,74,0.4)" strokeWidth="0.8" strokeDasharray="3 2.5" vectorEffect="non-scaling-stroke" />
                  <path d={westBengalPath} fill="#1b4c42" />
                  {atlasDistricts.map((district) => {
                    const selected = active.context === "west-bengal" && district.name === active.district;
                    return district.d ? (
                      <path
                        key={district.name}
                        d={district.d}
                        fill={selected ? "rgba(194,161,74,0.2)" : "transparent"}
                        stroke={selected ? "rgba(214,191,138,0.85)" : "rgba(194,161,74,0.22)"}
                        strokeWidth={selected ? 1.2 : 0.6}
                        vectorEffect="non-scaling-stroke"
                        className="transition-[fill,stroke] duration-500"
                      />
                    ) : null;
                  })}
                  <path d={westBengalPath} fill="none" stroke="rgba(194,161,74,0.75)" strokeWidth="1.1" vectorEffect="non-scaling-stroke" />
                  {Object.entries(atlasRivers).map(([name, d]) => (
                    <path
                      key={name}
                      d={d}
                      fill="none"
                      stroke="rgba(168,205,206,0.5)"
                      strokeWidth={mode === "belt" ? 2 : 1.1}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      vectorEffect="non-scaling-stroke"
                    />
                  ))}
                </g>

                <g transform={`translate(${W - 8.5} 10)`} stroke="rgba(194,161,74,0.7)" fill="none" strokeWidth="0.25">
                  <circle r="3.6" />
                  <path d="M0 -5.4 L1 0 L0 5.4 L-1 0 Z" fill="rgba(194,161,74,0.35)" />
                  <text y="-6.6" textAnchor="middle" fill="rgba(214,191,138,0.85)" stroke="none" fontSize="2.4">
                    N
                  </text>
                </g>
                <rect x="0.8" y="0.8" width={W - 1.6} height={H - 1.6} fill="none" stroke="rgba(194,161,74,0.45)" strokeWidth="0.2" />
              </svg>

              {/* Orientation labels */}
              {mapLabels.map((label) => {
                const pos = toPercent(view, projectAtlas(label.lat, label.lng));
                const visible = label.view === mode && isInside(pos, -4);
                return (
                  <span
                    key={label.text}
                    aria-hidden
                    className={cn(
                      "pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap transition-[left,top,opacity] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
                      visible ? "opacity-100" : "opacity-0",
                      label.kind === "area" && "text-[9px] tracking-[0.22em] uppercase text-champagne/45 md:text-[10px]",
                      label.kind === "sea" && "font-display text-sm italic text-ivory/40 md:text-base",
                      label.kind === "river" && "font-display text-[13px] italic text-[#a8cdce]/75 md:text-sm",
                      label.kind === "district" && "text-[9px] tracking-[0.22em] uppercase text-champagne/55 md:text-[10px]",
                    )}
                    style={{ left: `${pos.left}%`, top: `${pos.top}%` }}
                  >
                    {label.text}
                  </span>
                );
              })}

              {/* Kolkata reference */}
              <span
                aria-hidden
                className={cn(
                  "pointer-events-none absolute flex -translate-x-1/2 -translate-y-1/2 items-center gap-1.5 transition-[left,top,opacity] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
                  isInside(kolkataPos, -3) ? "opacity-100" : "opacity-0",
                )}
                style={{ left: `${kolkataPos.left}%`, top: `${kolkataPos.top}%` }}
              >
                <span className="h-1.5 w-1.5 rotate-45 border border-ivory/60" />
                <span className="absolute left-3 whitespace-nowrap text-[9px] tracking-[0.16em] uppercase text-ivory/55">Kolkata</span>
              </span>

              {/* Weaving belt frame (full view) */}
              <button
                type="button"
                onClick={() => setMode("belt")}
                tabIndex={mode === "full" ? 0 : -1}
                aria-hidden={mode !== "full"}
                aria-label={`Zoom into the Bhagirathi weaving belt: ${beltRegions.map((region) => region.name).join(", ")}`}
                className={cn(
                  "group absolute border border-dashed transition-[opacity,border-color] duration-500 motion-reduce:transition-none",
                  mode === "full"
                    ? "border-gold/70 opacity-100 hover:border-gold"
                    : "pointer-events-none opacity-0",
                )}
                style={{
                  left: `${beltFrame.left}%`,
                  top: `${beltFrame.top}%`,
                  width: `${(BELT_VIEW.w / W) * 100}%`,
                  height: `${(BELT_VIEW.h / H) * 100}%`,
                }}
              >
                <span className="absolute left-full top-0 ml-1.5 whitespace-nowrap text-left text-[9px] leading-tight tracking-[0.16em] uppercase text-champagne group-hover:text-ivory md:text-[10px]">
                  Weaving
                  <br />
                  belt +
                </span>
              </button>

              {/* Markers */}
              {atlasRegions.map((region) => {
                const pos = toPercent(view, regionPoints[region.id]);
                const selected = region.id === active.id;
                const asDot = mode === "full" && region.belt;
                const visible = isInside(pos);
                const interactive = visible && !asDot;
                const dimmed = !matches.has(region.id);
                const side = region.label ?? "right";
                const context = region.context === "greater-bengal";
                return (
                  <button
                    key={region.id}
                    type="button"
                    onClick={() => selectRegion(region.id)}
                    tabIndex={interactive ? 0 : -1}
                    aria-hidden={!interactive}
                    aria-pressed={selected}
                    aria-label={`${region.name}, ${region.district}${context ? ", Bangladesh (historical context)" : ""}: ${region.specialty}`}
                    className={cn(
                      "group absolute z-10 flex h-7 w-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center transition-[left,top,opacity] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
                      !visible && "opacity-0",
                      !interactive && "pointer-events-none",
                      visible && dimmed && "opacity-35",
                      selected && "z-20",
                    )}
                    style={{ left: `${pos.left}%`, top: `${pos.top}%` }}
                  >
                    {!asDot ? (
                      <span
                        aria-hidden
                        className={cn(
                          "absolute rounded-full border transition-[transform,border-color,opacity] duration-300",
                          selected
                            ? "h-6 w-6 scale-100 border-gold opacity-100"
                            : "h-6 w-6 scale-75 border-gold/0 opacity-0 group-hover:border-gold/70 group-hover:opacity-100 group-focus-visible:border-gold/70 group-focus-visible:opacity-100",
                        )}
                      />
                    ) : null}
                    <span
                      aria-hidden
                      className={cn(
                        "relative rounded-full transition-[background-color,transform] duration-300",
                        asDot ? "h-1.5 w-1.5 bg-gold/85" : "h-2.5 w-2.5",
                        !asDot && (context ? "border border-gold bg-transparent" : "bg-gold shadow-[0_0_0_3px_rgba(18,60,53,0.85)]"),
                        !asDot && selected && "scale-110 bg-gold",
                      )}
                    />
                    {!asDot ? (
                      <span
                        aria-hidden
                        className={cn(
                          "pointer-events-none absolute whitespace-nowrap text-left leading-none",
                          side === "right" && "left-[1.65rem] top-1/2 -translate-y-1/2",
                          side === "left" && "right-[1.65rem] top-1/2 -translate-y-1/2 text-right",
                          side === "bottom" && "left-1/2 top-[1.55rem] -translate-x-1/2 text-center",
                          side === "top" && "bottom-[1.55rem] left-1/2 -translate-x-1/2 text-center",
                        )}
                      >
                        <span
                          className={cn(
                            "block whitespace-nowrap font-display text-[15px] transition-colors duration-300 md:text-[17px]",
                            context && "italic",
                            selected ? "text-ivory" : "text-champagne/85 group-hover:text-ivory group-focus-visible:text-ivory",
                          )}
                        >
                          {region.name}
                        </span>
                        <span className="mt-1 hidden whitespace-nowrap text-[9px] tracking-[0.16em] uppercase text-champagne/70 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 md:block">
                          {context ? "Bangladesh · context" : region.district}
                        </span>
                      </span>
                    ) : null}
                  </button>
                );
              })}

              {/* Scale bar */}
              <div className="pointer-events-none absolute bottom-3 left-3 md:bottom-4 md:left-4" aria-hidden>
                <div
                  className="h-1.5 border-x border-b border-champagne/70 transition-[width] duration-700 motion-reduce:transition-none"
                  style={{ width: `${scaleWidth}%`, minWidth: "2.5rem" }}
                />
                <p className="mt-1 text-[9px] tracking-[0.16em] uppercase text-champagne/70">{scaleKm} km</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-gold/20 px-4 py-3 text-[10px] tracking-[0.14em] uppercase text-champagne/80 md:px-5">
              <span className="inline-flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-gold" aria-hidden /> Weaving centre
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="h-2 w-2 rounded-full border border-gold" aria-hidden /> Bangladesh · historical context
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="h-2.5 w-4 border border-dashed border-gold/70" aria-hidden /> Weaving belt
              </span>
            </div>
          </div>
          <p className="mt-3 text-[11px] leading-relaxed text-muted">{atlasGeoCredit}</p>

          <button
            type="button"
            onClick={readProfile}
            className="mt-4 inline-flex min-h-11 items-center gap-3 text-[12px] tracking-[0.16em] uppercase text-emerald lg:hidden"
          >
            <span className="border-b border-gold/50 pb-1">Read the {active.name} profile</span>
            <ArrowDown className="h-3.5 w-3.5" aria-hidden />
          </button>
        </div>

        {/* Region profile */}
        <article
          ref={profileRef}
          key={active.id}
          aria-live="polite"
          aria-labelledby="atlas-profile-title"
          className="achraa-fade-in max-w-3xl scroll-mt-28"
        >
          {active.image ? (
            <figure>
              <div className="relative aspect-[4/3] overflow-hidden bg-beige md:aspect-[16/9] lg:aspect-[3/2]">
                <Image
                  src={active.image.src}
                  alt={active.image.alt}
                  fill
                  className="object-cover"
                  style={{ objectPosition: active.image.position ?? "center" }}
                  sizes="(max-width: 1024px) 100vw, 42vw"
                />
              </div>
              <figcaption className="mt-2 text-[10px] tracking-[0.16em] uppercase text-muted">
                {active.image.kind === "collection" ? "From the ACHRAA collection" : "Illustrative image — not a documentary photograph of this cluster"}
              </figcaption>
            </figure>
          ) : null}

          <p className={cn("section-number", active.image ? "mt-7" : "mt-0")}>
            {[active.locality, active.district, active.country].filter(Boolean).join(" · ")}
          </p>
          <h3 id="atlas-profile-title" className="mt-3 font-display text-[clamp(2.5rem,1.9rem+2vw,3.75rem)] leading-[1.02] text-emerald">
            {active.name}
          </h3>
          {active.context === "greater-bengal" ? (
            <p className="mt-3 inline-block border border-dashed border-gold/60 px-3 py-1.5 text-[10px] tracking-[0.18em] uppercase text-[#7a6126]">
              Greater Bengal · historical context
            </p>
          ) : null}
          <p className="mt-4 font-display text-xl italic leading-snug text-espresso/80 md:text-2xl">{active.specialty}</p>

          <ul className="mt-6 flex flex-wrap gap-2" aria-label="Textile traditions">
            {active.traditionIds.map((id) => {
              const tradition = getAtlasTradition(id);
              if (!tradition) return null;
              return (
                <li key={id} className="flex items-center gap-2 border border-gold/35 py-1.5 pl-3 pr-1.5">
                  <span className="font-display text-base italic text-espresso">{tradition.name}</span>
                  <AtlasStatusLabel status={tradition.status} />
                </li>
              );
            })}
          </ul>
          {active.traditionIds.some((id) => getAtlasTradition(id)?.status === "current") ? (
            <p className="mt-3 text-xs leading-relaxed text-muted">
              {active.context === "greater-bengal"
                ? "“Current collection” refers to the weave ACHRAA offers, not to this region."
                : "“Current collection” refers to the weave ACHRAA offers, not to where a particular ACHRAA saree was woven."}
            </p>
          ) : null}

          <dl className="mt-8 divide-y divide-gold/20 border-y border-gold/20">
            {(
              [
                ["Varieties", active.varieties.join(" · ")],
                ["Fabrics", active.fabrics.join(" · ")],
                ["Techniques", active.techniques],
                ["Motifs", active.motifs],
                ["Border & pallu", active.borderPallu],
                ["Colours", active.colours],
              ] as const
            ).map(([label, value]) =>
              value ? (
                <div key={label} className="grid gap-1 py-3.5 sm:grid-cols-[8.5rem_1fr] sm:gap-4">
                  <dt className="text-[11px] tracking-[0.16em] uppercase text-gold">{label}</dt>
                  <dd className="text-sm leading-relaxed text-espresso/85">{value}</dd>
                </div>
              ) : null,
            )}
          </dl>

          <div className="mt-8 space-y-7">
            {(
              [
                ["History & significance", active.history],
                ["Weaving process", active.process],
                ["Community", active.community],
              ] as const
            ).map(([label, value]) =>
              value ? (
                <section key={label}>
                  <h4 className="text-[11px] tracking-[0.18em] uppercase text-gold">{label}</h4>
                  <p className="mt-2.5 text-[15px] leading-[1.85] text-espresso/85">{value}</p>
                </section>
              ) : null,
            )}
            <section className="border-l border-gold/60 pl-5">
              <h4 className="text-[11px] tracking-[0.18em] uppercase text-gold">What makes it distinctive</h4>
              <p className="mt-2.5 font-display text-xl italic leading-snug text-emerald md:text-[1.4rem]">{active.distinctive}</p>
            </section>
            {active.note ? <p className="bg-beige/40 px-5 py-4 text-sm leading-relaxed text-espresso/80">{active.note}</p> : null}
          </div>

          {active.context === "west-bengal" && active.traditionIds.some((id) => getAtlasTradition(id)?.collectionHref) ? (
            <div className="mt-8 flex flex-col gap-2">
              {active.traditionIds.map((id) => {
                const tradition = getAtlasTradition(id);
                if (!tradition?.collectionHref) return null;
                return (
                  <Link
                    key={id}
                    href={tradition.collectionHref}
                    className="group inline-flex min-h-11 items-center gap-3 self-start text-[12px] tracking-[0.16em] uppercase text-emerald transition-colors hover:text-gold"
                  >
                    <span className="border-b border-gold/50 pb-1 group-hover:border-gold">Explore ACHRAA {tradition.name}</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
                  </Link>
                );
              })}
            </div>
          ) : null}

          <section className="mt-9 border-t border-gold/25 pt-6">
            <h4 className="text-[11px] tracking-[0.18em] uppercase text-gold">Sources</h4>
            <ol className="mt-3 space-y-2">
              {active.sources.map((source) => (
                <li key={source.url}>
                  <a
                    href={source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-start gap-1.5 text-[13px] leading-snug text-espresso/75 transition-colors hover:text-emerald"
                  >
                    <span className="border-b border-transparent group-hover:border-gold/60">{source.label}</span>
                    <ArrowUpRight className="mt-0.5 h-3 w-3 shrink-0 text-gold" aria-hidden />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ol>
          </section>

          <div className="mt-8 flex items-center justify-between gap-4 border-t border-gold/25 pt-5">
            <button
              type="button"
              onClick={() => step(-1)}
              className="group inline-flex min-h-11 items-center gap-2 text-[11px] tracking-[0.16em] uppercase text-espresso/70 hover:text-emerald"
            >
              <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-x-1" aria-hidden />
              {atlasRegions[(activeIndex - 1 + atlasRegions.length) % atlasRegions.length].name}
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              className="group inline-flex min-h-11 items-center gap-2 text-[11px] tracking-[0.16em] uppercase text-espresso/70 hover:text-emerald"
            >
              {atlasRegions[(activeIndex + 1) % atlasRegions.length].name}
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
            </button>
          </div>
        </article>
      </div>

      <p className="mt-10 max-w-3xl text-xs leading-relaxed text-muted">{atlasIntro.disclaimer}</p>

      <AtlasTraditionIndex onSelectRegion={(id) => selectRegion(id, { scrollTo: "plate" })} />
    </div>
  );
}

const kindOrder: AtlasTraditionKind[] = ["weave", "fibre", "historic", "embroidery"];

function AtlasTraditionIndex({ onSelectRegion }: { onSelectRegion: (id: string) => void }) {
  return (
    <div className="mt-20 md:mt-28">
      <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <p className="section-number">Textiles of the atlas</p>
          <h3 className="mt-4 font-display text-[clamp(2rem,1.5rem+1.8vw,3.25rem)] leading-[1.08] text-emerald">
            Weaves, fibres &amp; embroidery
          </h3>
        </div>
        <div className="space-y-3 lg:col-span-4 lg:col-start-9">
          <p className="text-[15px] leading-[1.8] text-espresso/80">
            Weaving traditions are distinguished from the fibres they use and from embroidery worked on finished cloth.
          </p>
          <p className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted">
            <span className="inline-flex items-center gap-2">
              <AtlasStatusLabel status="current" /> offered by ACHRAA today
            </span>
            <span className="inline-flex items-center gap-2">
              <AtlasStatusLabel status="future" /> planned, not yet available
            </span>
            <span className="inline-flex items-center gap-2">
              <AtlasStatusLabel status="heritage" /> documented heritage
            </span>
          </p>
        </div>
      </div>

      {kindOrder.map((kind) => {
        const items = atlasTraditions.filter((tradition) => tradition.kind === kind);
        if (!items.length) return null;
        return (
          <section key={kind} className="mt-12" aria-label={atlasKindLabel[kind]}>
            <h4 className="flex items-center gap-4 text-[11px] tracking-[0.2em] uppercase text-gold">
              {atlasKindLabel[kind]}
              <span className="h-px flex-1 bg-gold/25" aria-hidden />
            </h4>
            <ul className="mt-6 grid border-l border-t border-gold/25 sm:grid-cols-2 xl:grid-cols-3">
              {items.map((tradition) => (
                <li key={tradition.id} className="flex flex-col border-b border-r border-gold/25 bg-ivory px-6 py-8 md:px-7">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <p className="font-display text-3xl leading-tight text-emerald">{tradition.name}</p>
                    <AtlasStatusLabel status={tradition.status} className="mt-1.5" />
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-espresso/85">{tradition.summary}</p>
                  <p className="mt-3 text-[13px] leading-relaxed text-muted">{tradition.geography}</p>
                  {tradition.note ? <p className="mt-3 text-[13px] italic leading-relaxed text-espresso/70">{tradition.note}</p> : null}
                  <div className="mt-auto pt-6">
                    {tradition.regionIds.length ? (
                      <div className="flex flex-wrap gap-x-4 gap-y-1">
                        {tradition.regionIds.map((id) => {
                          const region = atlasRegions.find((item) => item.id === id);
                          if (!region) return null;
                          return (
                            <button
                              key={id}
                              type="button"
                              onClick={() => onSelectRegion(id)}
                              className="min-h-9 border-b border-gold/40 text-[11px] tracking-[0.14em] uppercase text-espresso/75 transition-colors hover:border-gold hover:text-emerald"
                              aria-label={`Show ${region.name} on the atlas`}
                            >
                              {region.name}
                            </button>
                          );
                        })}
                      </div>
                    ) : (
                      <p className="text-[11px] tracking-[0.14em] uppercase text-muted">Not mapped as a weaving cluster</p>
                    )}
                    {tradition.collectionHref ? (
                      <Link
                        href={tradition.collectionHref}
                        className="group mt-4 inline-flex min-h-11 items-center gap-3 text-[12px] tracking-[0.16em] uppercase text-emerald transition-colors hover:text-gold"
                      >
                        <span className="border-b border-gold/50 pb-1 group-hover:border-gold">Explore the collection</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
                      </Link>
                    ) : null}
                  </div>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
