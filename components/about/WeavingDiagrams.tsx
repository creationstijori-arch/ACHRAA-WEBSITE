import type { WeavingDiagram as DiagramType } from "@/data/bengal-atlas";

const GOLD = "#C2A14A";
const CHAMPAGNE = "rgba(214,191,138,0.55)";
const FAINT = "rgba(214,191,138,0.18)";
const LABEL = "rgba(244,237,227,0.72)";

function Label({ x, y, children, anchor = "middle" }: { x: number; y: number; children: string; anchor?: "start" | "middle" | "end" }) {
  return (
    <text x={x} y={y} textAnchor={anchor} fill={LABEL} fontSize="7.5" letterSpacing="0.14em" style={{ textTransform: "uppercase" }}>
      {children}
    </text>
  );
}

function Loom() {
  return (
    <>
      <g stroke={GOLD} fill="none" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round">
        <line x1="24" y1="32" x2="250" y2="32" />
        <line x1="24" y1="32" x2="24" y2="150" />
        <circle cx="40" cy="96" r="11" />
        <circle cx="40" cy="96" r="3.5" />
        <circle cx="262" cy="98" r="11" />
        <circle cx="262" cy="98" r="3.5" />
        {[0, 2.5, 5].map((offset) => (
          <g key={offset} stroke={CHAMPAGNE} strokeWidth="0.7">
            <polyline points={`40,${85 + offset} 115,${78 + offset} 205,96`} />
            <polyline points={`40,${102 + offset} 115,${108 + offset} 205,96`} />
          </g>
        ))}
        <polygon points="205,94.5 258,90 258,96 205,97.5" fill="rgba(194,161,74,0.45)" stroke="none" />
        <rect x="110" y="56" width="6" height="78" />
        <rect x="126" y="56" width="6" height="78" />
        <circle cx="121" cy="38" r="3" />
        <line x1="113" y1="56" x2="119" y2="41" />
        <line x1="129" y1="56" x2="123" y2="41" />
        <line x1="121" y1="35" x2="121" y2="32" />
        <line x1="113" y1="134" x2="218" y2="181" strokeDasharray="2 2" stroke={CHAMPAGNE} />
        <line x1="129" y1="134" x2="236" y2="185" strokeDasharray="2 2" stroke={CHAMPAGNE} />
        <line x1="184" y1="32" x2="184" y2="60" />
        <rect x="181" y="60" width="6" height="62" />
        {Array.from({ length: 9 }).map((_, index) => (
          <line key={index} x1="181" x2="187" y1={66 + index * 6.5} y2={66 + index * 6.5} strokeWidth="0.6" />
        ))}
        <path d="M150 96 Q160 92 170 96 Q160 100 150 96 Z" fill={GOLD} />
        <line x1="10" y1="150" x2="205" y2="150" />
        <path d="M205 150 L205 192 L268 192 L268 150" />
        <line x1="268" y1="150" x2="310" y2="150" />
        <line x1="212" y1="182" x2="250" y2="178" strokeWidth="1.6" />
        <line x1="222" y1="187" x2="258" y2="183" strokeWidth="1.6" />
        <rect x="274" y="138" width="28" height="12" />
      </g>
      <Label x={40} y={126}>Warp beam</Label>
      <Label x={121} y={22}>Heddles</Label>
      <Label x={184} y={22}>Reed</Label>
      <Label x={262} y={78}>Cloth beam</Label>
      <Label x={160} y={140}>Shuttle</Label>
      <line x1="160" y1="132" x2="160" y2="101" stroke={FAINT} strokeWidth="0.8" />
      <Label x={236} y={204}>Treadles in the pit</Label>
      <Label x={288} y={164}>Weaver</Label>
    </>
  );
}

function PlainWeave() {
  const cols = Array.from({ length: 8 }, (_, index) => 76 + index * 24);
  const rows = Array.from({ length: 6 }, (_, index) => 46 + index * 23);
  return (
    <>
      {rows.map((y) => (
        <rect key={`weft-${y}`} x="56" y={y - 6} width="220" height="12" fill={GOLD} />
      ))}
      {cols.map((x) => (
        <rect key={`warp-${x}`} x={x - 6} y="26" width="12" height="160" fill="#e9dcbd" stroke="#0f332d" strokeWidth="1.5" />
      ))}
      {rows.map((y, j) =>
        cols.map((x, i) =>
          (i + j) % 2 === 0 ? (
            <rect key={`over-${i}-${j}`} x={x - 8} y={y - 6} width="16" height="12" fill={GOLD} />
          ) : null,
        ),
      )}
      <g stroke={CHAMPAGNE} fill="none" strokeWidth="0.9">
        <line x1="40" y1="30" x2="40" y2="176" />
        <path d="M36 170 L40 178 L44 170" />
        <line x1="76" y1="200" x2="270" y2="200" />
        <path d="M262 196 L270 200 L262 204" />
      </g>
      <text x="30" y="104" fill={LABEL} fontSize="7.5" letterSpacing="0.14em" transform="rotate(-90 30 104)" textAnchor="middle" style={{ textTransform: "uppercase" }}>
        Warp · lengthwise
      </text>
      <Label x={64} y={194} anchor="start">Weft · over one, under one</Label>
    </>
  );
}

function serpentine(cx: number, cy: number, maxHalf: number, falloff: number, step: number) {
  const points: string[] = [];
  let leftToRight = true;
  for (let y = cy - 64; y <= cy + 64; y += step) {
    const half = maxHalf - Math.abs(y - cy) * falloff;
    if (half < 3) continue;
    const start = leftToRight ? cx - half : cx + half;
    const end = leftToRight ? cx + half : cx - half;
    points.push(`${points.length ? "L" : "M"}${start.toFixed(1)} ${y} L${end.toFixed(1)} ${y}`);
    leftToRight = !leftToRight;
  }
  return points.join(" ");
}

function Jamdani() {
  const lines = Array.from({ length: 25 }, (_, index) => 32 + index * 6);
  return (
    <>
      {Array.from({ length: 46 }, (_, index) => 22 + index * 6).map((x) => (
        <line key={`w-${x}`} x1={x} x2={x} y1="26" y2="180" stroke={FAINT} strokeWidth="0.5" />
      ))}
      {lines.map((y) => (
        <line key={`g-${y}`} x1="18" x2="302" y1={y} y2={y} stroke={CHAMPAGNE} strokeWidth="0.55" />
      ))}
      <g stroke={GOLD} fill="none" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">
        <path d={serpentine(118, 104, 54, 0.82, 6)} />
        <path d={serpentine(250, 62, 17, 0.95, 6)} />
        <path d={serpentine(250, 146, 17, 0.95, 6)} />
      </g>
      <line x1="176" y1="104" x2="206" y2="104" stroke={LABEL} strokeWidth="0.6" />
      <Label x={209} y={107} anchor="start">Turns back</Label>
      <Label x={209} y={116} anchor="start">at the edge</Label>
      <Label x={20} y={194} anchor="start">Ground weft · selvedge to selvedge</Label>
      <Label x={20} y={204} anchor="start">Extra weft · only within each motif</Label>
    </>
  );
}

function TantBorder() {
  const threads = Array.from({ length: 19 }, (_, index) => 224 + index * 4);
  const segments: { x: number; y1: number; y2: number }[] = [];
  for (const x of threads) {
    for (let base = 30; base < 176; base += 30) {
      const t = (Math.abs(x - 260) / 38) * 30;
      if (t < 28) segments.push({ x, y1: base + t, y2: base + 30 });
    }
  }
  return (
    <>
      {Array.from({ length: 32 }, (_, index) => 20 + index * 6).map((x) => (
        <line key={`bw-${x}`} x1={x} x2={x} y1="26" y2="180" stroke={FAINT} strokeWidth="0.5" />
      ))}
      {Array.from({ length: 26 }, (_, index) => 28 + index * 6).map((y) => (
        <line key={`bf-${y}`} x1="18" x2="306" y1={y} y2={y} stroke={CHAMPAGNE} strokeWidth="0.45" />
      ))}
      <rect x="214" y="26" width="4" height="154" fill={GOLD} />
      <rect x="300" y="26" width="6" height="154" fill={GOLD} />
      <g stroke={GOLD} strokeWidth="2.2" strokeLinecap="butt">
        {segments.map((segment, index) => (
          <line key={index} x1={segment.x} x2={segment.x} y1={segment.y1} y2={segment.y2} />
        ))}
      </g>
      <Label x={114} y={196}>Body · plain cotton ground</Label>
      <Label x={260} y={196}>Border · extra warp</Label>
    </>
  );
}

const motif = [
  "..........",
  "....##....",
  "...####...",
  "..######..",
  "..#######.",
  ".########.",
  ".###..###.",
  ".##....##.",
  ".##...###.",
  "..##.###..",
  "...####...",
  "....##....",
  "..........",
];
const ACTIVE_ROW = 6;

function Jacquard() {
  const cardRows = [motif[ACTIVE_ROW - 1], motif[ACTIVE_ROW], motif[ACTIVE_ROW + 1]];
  const colX = (c: number) => 32 + c * 14;
  return (
    <>
      <rect x="18" y="128" width="154" height="54" rx="2" fill="none" stroke={GOLD} strokeWidth="1.1" />
      <rect x="20" y="148" width="150" height="14" fill="rgba(194,161,74,0.16)" />
      {cardRows.map((row, r) =>
        row.split("").map((cell, c) =>
          cell === "#" ? (
            <circle key={`h-${r}-${c}`} cx={colX(c)} cy={141 + r * 14} r="3.4" fill="#f4ede3" opacity={r === 1 ? 1 : 0.55} />
          ) : (
            <circle key={`h-${r}-${c}`} cx={colX(c)} cy={141 + r * 14} r="1.3" fill="none" stroke={CHAMPAGNE} strokeWidth="0.6" />
          ),
        ),
      )}
      {motif[ACTIVE_ROW].split("").map((cell, c) => {
        const raised = cell === "#";
        const x = colX(c);
        const top = raised ? 26 : 40;
        return (
          <g key={`hook-${c}`} stroke={raised ? GOLD : CHAMPAGNE} strokeWidth={raised ? 1.5 : 0.8} fill="none" opacity={raised ? 1 : 0.6}>
            <path d={`M${x} ${top + 76} L${x} ${top + 4} Q${x} ${top} ${x + 3} ${top} Q${x + 6} ${top} ${x + 6} ${top + 4}`} />
            <line x1={x} x2={x} y1={top + 80} y2="146" strokeDasharray="1.5 2" strokeWidth="0.6" />
          </g>
        );
      })}
      {motif.map((row, r) =>
        row.split("").map((cell, c) => (
          <rect
            key={`m-${r}-${c}`}
            x={202 + c * 10}
            y={30 + r * 11}
            width="9"
            height="10"
            fill={cell === "#" ? GOLD : "rgba(214,191,138,0.08)"}
            opacity={cell === "#" ? (r === ACTIVE_ROW ? 1 : 0.7) : 1}
          />
        )),
      )}
      <rect x="200" y={29 + ACTIVE_ROW * 11} width="104" height="12" fill="none" stroke="#f4ede3" strokeWidth="0.9" />
      <Label x={95} y={16}>Hooks lift selected warp</Label>
      <Label x={95} y={198}>Punched card</Label>
      <Label x={252} y={198}>One card · one pick</Label>
    </>
  );
}

const diagrams: Record<DiagramType, () => React.JSX.Element> = {
  loom: Loom,
  "warp-weft": PlainWeave,
  jamdani: Jamdani,
  tant: TantBorder,
  jacquard: Jacquard,
};

export function WeavingDiagram({ type, title }: { type: DiagramType; title: string }) {
  const Diagram = diagrams[type];
  return (
    <svg viewBox="0 0 320 210" className="h-auto w-full" role="img" aria-label={title}>
      <Diagram />
    </svg>
  );
}
