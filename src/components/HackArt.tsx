import { motion } from "motion/react";

export type ArtKind = "grid" | "graph" | "rings" | "bars" | "waves" | "cards" | "prism";

interface HackArtProps {
  kind: ArtKind;
  color: string;
  still?: boolean;
}

const loop = (duration: number, delay = 0) => ({
  duration,
  delay,
  repeat: Infinity,
  ease: "easeInOut" as const,
});

export function HackArt({ kind, color, still = false }: HackArtProps) {
  return (
    <svg viewBox="0 0 200 200" className="w-full h-full" fill="none" stroke={color} strokeWidth={1.2} aria-hidden="true">
      {kind === "grid" && <Grid color={color} still={still} />}
      {kind === "graph" && <Graph color={color} still={still} />}
      {kind === "rings" && <Rings still={still} />}
      {kind === "bars" && <Bars color={color} still={still} />}
      {kind === "waves" && <Waves still={still} />}
      {kind === "cards" && <Cards color={color} still={still} />}
      {kind === "prism" && <Prism still={still} />}
    </svg>
  );
}

function Grid({ color, still }: { color: string; still: boolean }) {
  const dots = [];
  for (let y = 0; y < 7; y++) {
    for (let x = 0; x < 7; x++) {
      dots.push(
        <motion.circle
          key={`${x}-${y}`}
          cx={25 + x * 25}
          cy={25 + y * 25}
          r={2}
          fill={color}
          stroke="none"
          animate={still ? undefined : { r: [1.5, 5, 1.5], opacity: [0.3, 1, 0.3] }}
          transition={loop(2.6, (x + y) * 0.16)}
        />,
      );
    }
  }
  return <g>{dots}</g>;
}

const NODES: [number, number][] = [
  [40, 60], [100, 30], [160, 70], [70, 120], [135, 125], [45, 165], [165, 170],
];
const EDGES: [number, number][] = [
  [0, 1], [1, 2], [0, 3], [1, 3], [1, 4], [2, 4], [3, 4], [3, 5], [4, 6], [2, 6],
];

function Graph({ color, still }: { color: string; still: boolean }) {
  return (
    <g>
      {EDGES.map(([a, b], i) => {
        const p = NODES[a] as [number, number];
        const q = NODES[b] as [number, number];
        return (
          <motion.line
            key={i}
            x1={p[0]} y1={p[1]} x2={q[0]} y2={q[1]}
            strokeDasharray="4 6"
            animate={still ? undefined : { strokeDashoffset: [0, -40] }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          />
        );
      })}
      {NODES.map(([x, y], i) => (
        <motion.circle
          key={i}
          cx={x} cy={y} r={6}
          fill={color}
          stroke="none"
          animate={still ? undefined : { scale: [1, 1.6, 1] }}
          style={{ transformOrigin: `${x}px ${y}px` }}
          transition={loop(2.2, i * 0.3)}
        />
      ))}
    </g>
  );
}

function Rings({ still }: { still: boolean }) {
  const radii = [30, 50, 70, 90];
  return (
    <g>
      {radii.map((r, i) => (
        <motion.circle
          key={r}
          cx={100} cy={100} r={r}
          strokeDasharray={`${r * 1.4} ${r * 3}`}
          strokeWidth={3}
          strokeLinecap="round"
          style={{ transformOrigin: "100px 100px" }}
          animate={still ? undefined : { rotate: i % 2 ? -360 : 360 }}
          transition={{ duration: 8 + i * 4, repeat: Infinity, ease: "linear" }}
        />
      ))}
    </g>
  );
}

function Bars({ color, still }: { color: string; still: boolean }) {
  const bars = Array.from({ length: 15 }, (_, i) => i);
  return (
    <g>
      {bars.map((i) => {
        const base = 30 + ((i * 37) % 70);
        return (
          <motion.rect
            key={i}
            x={14 + i * 12}
            width={7}
            rx={2}
            fill={color}
            stroke="none"
            initial={{ y: 100 - base / 2, height: base }}
            animate={still ? undefined : { y: [100 - base / 2, 100 - 45, 100 - base / 2], height: [base, 90, base] }}
            transition={loop(1.4 + (i % 4) * 0.3, i * 0.08)}
          />
        );
      })}
    </g>
  );
}

function wave(phase: number, amp: number, y: number) {
  const pts: string[] = [];
  for (let x = 0; x <= 200; x += 10) {
    pts.push(`${x === 0 ? "M" : "L"}${x} ${(y + Math.sin((x / 200) * Math.PI * 4 + phase) * amp).toFixed(1)}`);
  }
  return pts.join(" ");
}

function Waves({ still }: { still: boolean }) {
  return (
    <g>
      {[0, 1, 2, 3, 4].map((i) => (
        <motion.path
          key={i}
          d={wave(i * 0.5, 14, 40 + i * 30)}
          strokeWidth={1.6}
          animate={still ? undefined : { d: [wave(i * 0.5, 14, 40 + i * 30), wave(i * 0.5 + Math.PI, 14, 40 + i * 30), wave(i * 0.5 + Math.PI * 2, 14, 40 + i * 30)] }}
          transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
        />
      ))}
    </g>
  );
}

function Cards({ color, still }: { color: string; still: boolean }) {
  return (
    <g>
      <rect x={52} y={40} width={96} height={124} rx={10} opacity={0.35} transform="rotate(-8 100 100)" />
      <rect x={52} y={40} width={96} height={124} rx={10} opacity={0.6} transform="rotate(6 100 100)" />
      <motion.g
        style={{ transformOrigin: "100px 100px" }}
        animate={still ? undefined : { x: [0, 40, -40, 0], rotate: [0, 14, -14, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
      >
        <rect x={52} y={40} width={96} height={124} rx={10} fill={color} fillOpacity={0.14} strokeWidth={2} />
        <line x1={70} y1={70} x2={130} y2={70} />
        <line x1={70} y1={86} x2={118} y2={86} />
        <line x1={70} y1={102} x2={126} y2={102} />
      </motion.g>
    </g>
  );
}

const SPECTRUM = ["#ff4d4d", "#ffa63d", "#ffe14d", "#4dff88", "#4dc3ff", "#a56bff"];

function Prism({ still }: { still: boolean }) {
  return (
    <g>
      <line x1={10} y1={110} x2={82} y2={110} stroke="#ffffff" strokeWidth={2} />
      <path d="M82 60 L124 150 L40 150 Z" stroke="#ffffff" strokeWidth={1.6} transform="translate(0 -10) rotate(8 82 110)" />
      {SPECTRUM.map((c, i) => (
        <motion.line
          key={c}
          x1={118}
          y1={104 + i * 2}
          x2={196}
          y2={50 + i * 22}
          stroke={c}
          strokeWidth={3}
          strokeLinecap="round"
          animate={still ? undefined : { opacity: [0.35, 1, 0.35] }}
          transition={loop(2.4, i * 0.2)}
        />
      ))}
    </g>
  );
}
