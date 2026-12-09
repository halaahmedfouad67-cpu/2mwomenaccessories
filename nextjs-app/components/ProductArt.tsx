import { useId } from "react";
import type { ArtKind, Metal } from "@/lib/types";

/**
 * Vector product illustration, used whenever a product has no uploaded photo.
 * Resolution independent, so it stays sharp on any screen.
 */

const METALS: Record<Metal, [string, string, string, string]> = {
  gold: ["#FBF0C8", "#E2BC5C", "#A97C22", "#F5DE95"],
  silver: ["#FFFFFF", "#D3D6DB", "#8F959E", "#EEF0F3"],
  rose: ["#FCE3D8", "#E2A48D", "#A9614D", "#F6CDBD"],
};

const BACKDROPS = [
  ["#FBF7F1", "#EFE4D3"], // ivory
  ["#FCF1F1", "#F1D9DB"], // blush
  ["#F8F1E5", "#E6D5B8"], // champagne
  ["#F6F2EE", "#E4DAD4"], // silk
];

function shade(hex: string, amount: number) {
  const n = parseInt(hex.slice(1), 16);
  const clamp = (v: number) => Math.max(0, Math.min(255, Math.round(v)));
  const r = clamp(((n >> 16) & 255) * (1 + amount));
  const g = clamp(((n >> 8) & 255) * (1 + amount));
  const b = clamp((n & 255) * (1 + amount));
  return `#${((r << 16) | (g << 8) | b).toString(16).padStart(6, "0")}`;
}

interface Props {
  art: ArtKind;
  metal?: Metal;
  gem?: string;
  variant?: number; // 0 main, 1 close-up, 2 angled, 3 silk backdrop
  className?: string;
  title?: string;
}

export default function ProductArt({ art, metal = "gold", gem = "#F4EDE4", variant = 0, className, title }: Props) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const m = METALS[metal];
  const bd = BACKDROPS[variant % BACKDROPS.length];
  const isPearl = gem.toUpperCase() === "#F4EDE4";
  const id = (s: string) => `${s}-${uid}`;
  const url = (s: string) => `url(#${id(s)})`;

  const transform =
    variant === 1 ? "translate(200 210) scale(1.3) translate(-200 -210)" : variant === 2 ? "rotate(-12 200 200)" : undefined;

  return (
    <svg viewBox="0 0 400 400" className={className} role="img" aria-label={title} preserveAspectRatio="xMidYMid slice">
      {title ? <title>{title}</title> : null}
      <defs>
        <radialGradient id={id("bg")} cx="50%" cy="38%" r="75%">
          <stop offset="0%" stopColor={bd[0]} />
          <stop offset="100%" stopColor={bd[1]} />
        </radialGradient>
        <linearGradient id={id("metal")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={m[0]} />
          <stop offset="35%" stopColor={m[1]} />
          <stop offset="65%" stopColor={m[2]} />
          <stop offset="100%" stopColor={m[3]} />
        </linearGradient>
        <linearGradient id={id("metalV")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={m[3]} />
          <stop offset="45%" stopColor={m[1]} />
          <stop offset="100%" stopColor={m[2]} />
        </linearGradient>
        <radialGradient id={id("gem")} cx="35%" cy="30%" r="75%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset={isPearl ? "45%" : "25%"} stopColor={isPearl ? "#FBF6EF" : shade(gem, 0.25)} />
          <stop offset="75%" stopColor={gem} />
          <stop offset="100%" stopColor={isPearl ? "#D9C8B8" : shade(gem, -0.45)} />
        </radialGradient>
        <radialGradient id={id("shadow")} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#6B5A45" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#6B5A45" stopOpacity="0" />
        </radialGradient>
        <filter id={id("soft")} x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="6" stdDeviation="6" floodColor="#5A4632" floodOpacity="0.22" />
        </filter>
      </defs>

      <rect width="400" height="400" fill={url("bg")} />
      {variant === 3 ? <Silk /> : <Arcs />}
      <ellipse cx="200" cy="330" rx="130" ry="18" fill={url("shadow")} />

      <g transform={transform} filter={url("soft")}>
        {art === "ring" && <Ring metal={url("metal")} metalV={url("metalV")} gem={url("gem")} pearl={isPearl} />}
        {art === "bracelet" && <Bracelet metal={url("metal")} gem={url("gem")} />}
        {art === "necklace" && <Necklace metal={url("metal")} gem={url("gem")} pearl={isPearl} />}
        {art === "earrings" && <Earrings metal={url("metal")} gem={url("gem")} pearl={isPearl} />}
        {art === "hairclip" && <HairClip metal={url("metal")} gem={url("gem")} />}
        {art === "anklet" && <Anklet metal={url("metal")} gem={url("gem")} />}
        {art === "brooch" && <Brooch metal={url("metal")} gem={url("gem")} />}
      </g>
      <Sparkles />
    </svg>
  );
}

function Arcs() {
  return (
    <g fill="none" stroke="#C9A96E" strokeOpacity="0.18">
      <circle cx="200" cy="200" r="165" />
      <circle cx="200" cy="200" r="182" strokeDasharray="2 6" />
    </g>
  );
}

function Silk() {
  return (
    <g fill="none" stroke="#FFFFFF" strokeOpacity="0.55" strokeWidth="18">
      <path d="M-20 120 C 80 60, 180 180, 420 90" />
      <path d="M-20 300 C 120 230, 260 360, 420 260" strokeOpacity="0.4" />
    </g>
  );
}

function Sparkles() {
  const star = (x: number, y: number, s: number, o: number) => (
    <path
      key={`${x}-${y}`}
      d={`M${x} ${y - s} Q${x} ${y} ${x + s} ${y} Q${x} ${y} ${x} ${y + s} Q${x} ${y} ${x - s} ${y} Q${x} ${y} ${x} ${y - s}Z`}
      fill="#FFFFFF"
      opacity={o}
    />
  );
  return <g>{[star(118, 96, 10, 0.9), star(300, 128, 7, 0.8), star(320, 280, 9, 0.7), star(84, 250, 6, 0.6)]}</g>;
}

function Gem({ cx, cy, r, fill, pearl, metal }: { cx: number; cy: number; r: number; fill: string; pearl?: boolean; metal?: string }) {
  return (
    <g>
      {metal ? <circle cx={cx} cy={cy} r={r + 4} fill={metal} /> : null}
      <circle cx={cx} cy={cy} r={r} fill={fill} />
      {!pearl ? (
        <g stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="1" fill="none">
          <polygon points={`${cx},${cy - r * 0.55} ${cx + r * 0.52},${cy - r * 0.17} ${cx + r * 0.32},${cy + r * 0.45} ${cx - r * 0.32},${cy + r * 0.45} ${cx - r * 0.52},${cy - r * 0.17}`} />
          <line x1={cx} y1={cy - r} x2={cx} y2={cy - r * 0.55} />
          <line x1={cx + r} y1={cy} x2={cx + r * 0.52} y2={cy - r * 0.17} />
          <line x1={cx - r} y1={cy} x2={cx - r * 0.52} y2={cy - r * 0.17} />
        </g>
      ) : null}
      <ellipse cx={cx - r * 0.35} cy={cy - r * 0.4} rx={r * 0.28} ry={r * 0.16} fill="#FFFFFF" opacity="0.85" transform={`rotate(-30 ${cx - r * 0.35} ${cy - r * 0.4})`} />
    </g>
  );
}

function Ring({ metal, metalV, gem, pearl }: { metal: string; metalV: string; gem: string; pearl: boolean }) {
  const halo = Array.from({ length: 12 }, (_, i) => {
    const a = (i / 12) * Math.PI * 2;
    return <circle key={i} cx={200 + Math.cos(a) * 44} cy={178 + Math.sin(a) * 44} r="6" fill="#FFFFFF" stroke={metal} strokeWidth="2" />;
  });
  return (
    <g>
      <ellipse cx="200" cy="262" rx="98" ry="46" fill="none" stroke={metalV} strokeWidth="18" />
      <ellipse cx="200" cy="262" rx="98" ry="46" fill="none" stroke="#FFFFFF" strokeOpacity="0.5" strokeWidth="2" transform="translate(0 -6)" />
      <path d="M170 222 L182 190 M230 222 L218 190" stroke={metal} strokeWidth="8" strokeLinecap="round" />
      {halo}
      <Gem cx={200} cy={178} r={34} fill={gem} pearl={pearl} metal={metal} />
    </g>
  );
}

function Bracelet({ metal, gem }: { metal: string; gem: string }) {
  const links = Array.from({ length: 28 }, (_, i) => {
    const a = (i / 28) * Math.PI * 2;
    const x = 200 + Math.cos(a) * 120;
    const y = 220 + Math.sin(a) * 70;
    const front = Math.sin(a) > -0.2;
    return i % 4 === 0 ? (
      <Gem key={i} cx={x} cy={y} r={front ? 13 : 10} fill={gem} metal={metal} />
    ) : (
      <circle key={i} cx={x} cy={y} r={front ? 9 : 7} fill={metal} stroke="#FFFFFF" strokeOpacity="0.4" strokeWidth="1.5" />
    );
  });
  return (
    <g>
      <ellipse cx="200" cy="220" rx="120" ry="70" fill="none" stroke={metal} strokeWidth="4" />
      {links}
    </g>
  );
}

function Necklace({ metal, gem, pearl }: { metal: string; gem: string; pearl: boolean }) {
  return (
    <g>
      <path d="M70 40 C 80 200, 150 240, 200 246 C 250 240, 320 200, 330 40" fill="none" stroke={metal} strokeWidth="5" strokeDasharray="7 3" strokeLinecap="round" />
      <path d="M70 40 C 80 200, 150 240, 200 246 C 250 240, 320 200, 330 40" fill="none" stroke="#FFFFFF" strokeOpacity="0.35" strokeWidth="1.2" />
      <circle cx="200" cy="250" r="8" fill="none" stroke={metal} strokeWidth="4" />
      {pearl ? (
        <Gem cx={200} cy={292} r={30} fill={gem} pearl />
      ) : (
        <g>
          <path d="M200 258 C 236 290, 236 330, 200 338 C 164 330, 164 290, 200 258Z" fill={metal} />
          <path d="M200 266 C 228 292, 228 324, 200 330 C 172 324, 172 292, 200 266Z" fill={gem} />
          <path d="M190 286 C 184 298, 184 310, 190 318" stroke="#FFFFFF" strokeOpacity="0.8" strokeWidth="4" strokeLinecap="round" fill="none" />
        </g>
      )}
    </g>
  );
}

function Drop({ x, metal, gem, pearl }: { x: number; metal: string; gem: string; pearl: boolean }) {
  return (
    <g>
      <circle cx={x} cy="110" r="14" fill={metal} />
      <circle cx={x - 4} cy="105" r="4" fill="#FFFFFF" opacity="0.7" />
      <line x1={x} y1="124" x2={x} y2="180" stroke={metal} strokeWidth="4" />
      {pearl ? (
        <Gem cx={x} cy={210} r={28} fill={gem} pearl />
      ) : (
        <g>
          <path d={`M${x} 178 C ${x + 34} 214, ${x + 34} 262, ${x} 268 C ${x - 34} 262, ${x - 34} 214, ${x} 178Z`} fill={metal} />
          <path d={`M${x} 186 C ${x + 27} 218, ${x + 27} 256, ${x} 261 C ${x - 27} 256, ${x - 27} 218, ${x} 186Z`} fill={gem} />
          <path d={`M${x - 10} 212 C ${x - 16} 226, ${x - 16} 240, ${x - 10} 250`} stroke="#FFFFFF" strokeOpacity="0.8" strokeWidth="4" strokeLinecap="round" fill="none" />
        </g>
      )}
    </g>
  );
}

function Earrings({ metal, gem, pearl }: { metal: string; gem: string; pearl: boolean }) {
  return (
    <g>
      <Drop x={138} metal={metal} gem={gem} pearl={pearl} />
      <g transform="translate(0 22)">
        <Drop x={262} metal={metal} gem={gem} pearl={pearl} />
      </g>
    </g>
  );
}

function HairClip({ metal, gem }: { metal: string; gem: string }) {
  return (
    <g transform="rotate(-18 200 200)">
      <rect x="60" y="178" width="280" height="44" rx="22" fill={metal} />
      <rect x="70" y="184" width="260" height="8" rx="4" fill="#FFFFFF" opacity="0.35" />
      {Array.from({ length: 9 }, (_, i) => (
        <Gem key={i} cx={92 + i * 27} cy={200} r={i % 2 ? 9 : 12} fill={gem} pearl />
      ))}
    </g>
  );
}

function Anklet({ metal, gem }: { metal: string; gem: string }) {
  const pts = Array.from({ length: 11 }, (_, i) => {
    const x = 50 + i * 30;
    const y = 170 + Math.sin(i * 0.55) * 40;
    return { x, y };
  });
  return (
    <g>
      <path d="M40 160 Q 200 300 360 160" fill="none" stroke={metal} strokeWidth="4" strokeDasharray="6 3" />
      {pts.map((p, i) => {
        const t = i / 10;
        const y = (1 - t) * (1 - t) * 160 + 2 * (1 - t) * t * 300 + t * t * 160;
        return (
          <g key={i}>
            <line x1={p.x} y1={y} x2={p.x} y2={y + 18} stroke={metal} strokeWidth="2" />
            <Gem cx={p.x} cy={y + 26} r={8} fill={gem} />
          </g>
        );
      })}
    </g>
  );
}

function Brooch({ metal, gem }: { metal: string; gem: string }) {
  return (
    <g>
      {Array.from({ length: 6 }, (_, i) => (
        <ellipse key={i} cx="200" cy="140" rx="34" ry="62" fill={metal} stroke="#FFFFFF" strokeOpacity="0.4" strokeWidth="2" transform={`rotate(${i * 60} 200 200)`} />
      ))}
      {Array.from({ length: 6 }, (_, i) => {
        const a = ((i * 60 + 30) * Math.PI) / 180;
        return <circle key={i} cx={200 + Math.sin(a) * 70} cy={200 - Math.cos(a) * 70} r="6" fill="#FFFFFF" />;
      })}
      <Gem cx={200} cy={200} r={36} fill={gem} metal={metal} />
    </g>
  );
}
