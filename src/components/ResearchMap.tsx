import { useLayoutEffect, useMemo, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { useLanguage } from "../contexts/LanguageContext";

/**
 * The first-screen figure of the Academic page: my research route, drawn as a
 * map. One line winds through three regions (3D vision, generative models,
 * AI for learning); each region has a small drawing, and every paper is a stop
 * on the line. Stops are placed on the real path (getPointAtLength) and jump to
 * the paper in the list when pressed.
 */

const W = 560;
const H = 700;
const ROUTE =
  "M 250 18 C 340 50, 350 130, 290 185 C 230 240, 220 290, 260 340 C 300 390, 340 430, 320 490 C 300 550, 270 590, 280 650";

type Stop = { key: string; paper?: boolean; label: string; meta: string; sub: string; f: number; side: "l" | "r"; hollow?: boolean; now?: boolean; dx?: number };

function jumpTo(name: string) {
  document.getElementById(`pub-${name}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
}

export function ResearchMap() {
  const { t } = useLanguage();
  const reduce = useReducedMotion();
  const pathRef = useRef<SVGPathElement>(null);
  const [pts, setPts] = useState<Record<string, { x: number; y: number }>>({});

  const stops: Stop[] = useMemo(
    () => [
      { key: "ROV6D", paper: true, label: "ROV6D", meta: "RA-L · 2023", sub: t("6D pose benchmark", "6D 位姿基准"), f: 0.035, side: "r", dx: 30 },
      { key: "FAFA", paper: true, label: "FAFA", meta: "ECCV · 2024", sub: t("self-supervised pose", "自监督位姿"), f: 0.1, side: "r", dx: 22 },
      { key: "UW-SDF", paper: true, label: "UW-SDF", meta: "IROS · 2024", sub: t("neural SDF, UW3D data", "神经 SDF 与数据集"), f: 0.165, side: "r", dx: 12 },
      { key: "MonoGSDF", paper: true, label: "MonoGSDF", meta: "BMVC · 2025", sub: t("SDF-guided Gaussians", "SDF 引导的高斯"), f: 0.235, side: "r" },
      { key: "AquaSim", paper: true, label: "AquaSim", meta: "ICRA WS · 2025", sub: t("Unity3D simulator", "Unity3D 仿真"), f: 0.3, side: "r", hollow: true },
      { key: "Mask-GRPO", paper: true, label: "Mask-GRPO", meta: "NeurIPS · 2025", sub: t("RL for masked generation", "掩码生成的强化学习"), f: 0.43, side: "r" },
      { key: "Self-future", paper: true, label: "Self-future", meta: "NeurIPS · 2026", sub: t("self-distillation for dLLMs", "扩散语言模型自蒸馏"), f: 0.53, side: "r" },
      { key: "PhD", label: t("PhD · TUM", "博士 · TUM"), meta: t("since 2026", "2026 起"), sub: t("VLMs & generative models for learning", "面向学习的 VLM 与生成模型"), f: 0.985, side: "r", now: true },
    ],
    [t]
  );

  useLayoutEffect(() => {
    const p = pathRef.current;
    if (!p) return;
    const L = p.getTotalLength();
    const next: Record<string, { x: number; y: number }> = {};
    for (const s of stops) {
      const q = p.getPointAtLength(L * s.f);
      next[s.key] = { x: q.x, y: q.y };
    }
    setPts(next);
  }, [stops]);

  const pos = (x: number, y: number): React.CSSProperties => ({ left: `${(x / W) * 100}%`, top: `${(y / H) * 100}%` });

  const zones = [
    { n: "1.1", x: 10, y: 214, w: 200, title: t("3D reconstruction & perception", "三维重建与感知"), body: t("From where an underwater robot is, to the surface it sees.", "从水下机器人在哪里，到它看见的表面。"), always: false },
    { n: "1.2", x: 10, y: 392, w: 210, title: t("Generative models", "生成模型"), body: t("Teaching generators to learn from reward and from themselves.", "让生成模型从奖励和自身中学习。"), always: false },
    { n: "1.3", x: 10, y: 598, w: 235, title: t("Human-centered AI for learning", "以人为中心的学习技术"), body: t("My focus: VLMs and generative models that adapt to the learner.", "我的重点：VLM 与生成模型，让 AI 适应学习者。"), always: true },
  ];

  return (
    <div className="@container relative mx-auto aspect-[560/700] w-full max-w-[560px]">
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-[18%] rounded-full bg-blue blur-[100px]"
        animate={reduce ? undefined : { opacity: [0.05, 0.13, 0.05] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />
      <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full overflow-visible" fill="none" role="img" aria-label={t("Research route", "研究路线")}>
        <Underwater reduce={!!reduce} />
        <Tokens reduce={!!reduce} />
        <Vlm reduce={!!reduce} />

        {/* the route */}
        <motion.path
          ref={pathRef}
          d={ROUTE}
          stroke="var(--blue)"
          strokeWidth={1.4}
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2.4, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
        />
        {stops.map((s) => {
          const p = pts[s.key];
          if (!p) return null;
          return (
            <g key={s.key}>
              <circle cx={p.x} cy={p.y} r={s.now ? 6 : 4.2} fill={s.hollow ? "var(--bg)" : "var(--blue)"} stroke="var(--blue)" strokeWidth={1.4} />
              {s.now && !reduce && (
                <motion.circle cx={p.x} cy={p.y} r={6} stroke="var(--blue)" strokeWidth={1} style={{ transformBox: "fill-box", transformOrigin: "center" }} animate={{ scale: [1, 2.8], opacity: [0.5, 0] }} transition={{ duration: 2.4, repeat: Infinity, ease: "easeOut" }} />
              )}
            </g>
          );
        })}
      </svg>

      {/* stop labels: real text, so it stays readable at any size */}
      {stops.map((s) => {
        const p = pts[s.key];
        if (!p) return null;
        const left = s.side === "r";
        const inner = (
          <>
            <span className="flex items-baseline gap-1.5 whitespace-nowrap">
              <span className="font-serif text-[15px] leading-none md:text-[17px]">{s.label}</span>
              <span className="label !text-[9px]">{s.meta}</span>
            </span>
            <span className="mt-0.5 hidden whitespace-nowrap text-[12px] leading-tight text-mute @[500px]:block">{s.sub}</span>
          </>
        );
        const style = { ...pos(left ? p.x + 15 + (s.dx ?? 0) : p.x - 15, p.y), transform: `translateY(-50%)${left ? "" : " translateX(-100%)"}` };
        const cls = `absolute ${left ? "text-left" : "text-right"}`;
        return s.paper ? (
          <button key={s.key} type="button" onClick={() => jumpTo(s.key)} style={style} className={`${cls} transition-colors hover:text-blue`}>
            {inner}
          </button>
        ) : (
          <div key={s.key} style={style} className={cls}>
            {inner}
          </div>
        );
      })}

      {zones.map((z) => (
        <div key={z.n} style={{ ...pos(z.x, z.y), width: `${(z.w / W) * 100}%` }} className="absolute">
          <p className="flex items-baseline gap-2">
            <span className="font-mono text-[10px] font-bold text-blue">{z.n}</span>
            <span className="font-serif text-[15px] leading-tight md:text-lg">{z.title}</span>
          </p>
          <p className={`mt-1 text-[12px] leading-snug text-mute ${z.always ? "" : "hidden @[500px]:block"}`}>{z.body}</p>
        </div>
      ))}
    </div>
  );
}

/* ---------------- drawings ---------------- */

const FG = "var(--fg)";
const BLUE = "var(--blue)";

/** 1.1: water over a mesh surface, splats on it, a pose gizmo above. */
function Underwater({ reduce }: { reduce: boolean }) {
  const lines = useMemo(() => {
    const out: string[] = [];
    for (let k = 0; k < 9; k++) {
      let d = "";
      for (let x = 0; x <= 170; x += 6) {
        const bump = Math.exp(-(((x - 88) / 38) ** 2)) * (40 - k * 2) + Math.exp(-(((x - 30) / 20) ** 2)) * 10;
        const y = 112 + k * 5.6 - bump + Math.sin(x * 0.21 + k) * 1.2;
        d += `${x === 0 ? "M" : "L"}${x} ${y.toFixed(1)} `;
      }
      out.push(d);
    }
    return out;
  }, []);
  const splats = [
    [82, 96, 9, 4, -20],
    [100, 104, 7, 3.2, 18],
    [66, 112, 8, 3.4, 8],
    [112, 120, 7, 3, -12],
    [88, 120, 9, 3.6, 4],
  ];
  return (
    <g transform="translate(14 26)">
      {/* water */}
      <clipPath id="rm-wave">
        <rect x="0" y="0" width="170" height="30" />
      </clipPath>
      <g clipPath="url(#rm-wave)" stroke={FG} strokeOpacity={0.28} strokeWidth={1}>
        {[6, 15, 24].map((y, i) => (
          <motion.path
            key={y}
            d={`M0 ${y} q10 -6 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0`}
            animate={reduce ? undefined : { x: i % 2 ? [-40, 0] : [0, -40] }}
            transition={{ duration: 7 + i * 1.5, repeat: Infinity, ease: "linear" }}
          />
        ))}
      </g>
      {/* mesh surface, drawn back to front so near lines hide far ones */}
      {lines.map((d, k) => (
        <motion.path
          key={k}
          d={`${d} L170 ${130 + k * 5.6 + 20} L0 ${130 + k * 5.6 + 20} Z`}
          fill="var(--bg)"
          stroke={k === 0 ? BLUE : FG}
          strokeOpacity={k === 0 ? 0.9 : 0.42}
          strokeWidth={k === 0 ? 1.3 : 0.9}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 + k * 0.07, duration: 0.8 }}
        />
      ))}
      {/* Gaussian splats */}
      {splats.map(([x, y, rx, ry, r], i) => (
        <motion.ellipse
          key={i}
          cx={x}
          cy={y}
          rx={rx}
          ry={ry}
          transform={`rotate(${r} ${x} ${y})`}
          fill={BLUE}
          fillOpacity={0.16}
          stroke={BLUE}
          strokeOpacity={0.6}
          strokeWidth={0.7}
          animate={reduce ? undefined : { fillOpacity: [0.08, 0.28, 0.08] }}
          transition={{ duration: 4 + i * 0.6, repeat: Infinity, ease: "easeInOut", delay: i * 0.5 }}
        />
      ))}
      {/* 6D pose gizmo */}
      <g transform="translate(138 62)" stroke={BLUE} strokeWidth={1.3} strokeLinecap="round">
        <path d="M0 0 L26 -6 M21 -9 L26 -6 L21 -2" />
        <path d="M0 0 L2 -28 M-2 -23 L2 -28 L5 -23" />
        <path d="M0 0 L-15 14 M-15 7 L-15 14 L-8 13" />
        <circle cx="0" cy="0" r="2" fill={BLUE} />
      </g>
    </g>
  );
}

/** 1.2: tokens being unmasked into an image, and into text. */
function Tokens({ reduce }: { reduce: boolean }) {
  const cols = [1, 2, 4, 5, 3];
  const cells: { x: number; y: number; on: boolean; d: number }[] = [];
  for (let r = 0; r < 5; r++)
    for (let c = 0; c < 5; c++) {
      const on = 4 - r < cols[c];
      cells.push({ x: c * 22, y: r * 22, on, d: ((c * 7 + r * 11) % 13) * 0.22 });
    }
  const bars = [30, 18, 44, 26, 36, 14, 40];
  return (
    <g transform="translate(426 356)">
      {cells.map((c, i) => (
        <g key={i}>
          <rect x={c.x} y={c.y} width={18} height={18} stroke={FG} strokeOpacity={c.on ? 0.3 : 0.12} strokeWidth={0.8} strokeDasharray={c.on ? "2 2" : undefined} />
          {c.on && (
            <motion.rect
              x={c.x}
              y={c.y}
              width={18}
              height={18}
              fill={BLUE}
              initial={{ fillOpacity: 0 }}
              animate={reduce ? { fillOpacity: 0.7 } : { fillOpacity: [0, 0, 0.75, 0.75, 0] }}
              transition={{ duration: 7, times: [0, c.d / 4, c.d / 4 + 0.12, 0.88, 1], repeat: Infinity, ease: "easeInOut" }}
            />
          )}
        </g>
      ))}
      {/* the same idea for language */}
      <g transform="translate(0 126)">
        {bars.map((w, i) => {
          const x = bars.slice(0, i).reduce((a, b) => a + b + 5, 0);
          const wrap = x + w > 110;
          return (
            <motion.rect
              key={i}
              x={wrap ? 0 : x}
              y={wrap ? 14 : 0}
              width={w}
              height={7}
              fill={FG}
              initial={{ fillOpacity: 0.1 }}
              animate={reduce ? { fillOpacity: 0.45 } : { fillOpacity: [0.08, 0.08, 0.5, 0.5, 0.08] }}
              transition={{ duration: 7, times: [0, i / 12, i / 12 + 0.1, 0.88, 1], repeat: Infinity, ease: "easeInOut" }}
            />
          );
        })}
      </g>
    </g>
  );
}

/** 1.3: a picture read into words, and a book that adapts. */
function Vlm({ reduce }: { reduce: boolean }) {
  return (
    <g transform="translate(18 458)">
      {/* picture */}
      <rect x="0" y="0" width="92" height="64" stroke={FG} strokeOpacity={0.5} strokeWidth={1} />
      <path d="M6 54 L30 26 L44 42 L60 20 L86 54" stroke={BLUE} strokeWidth={1.3} strokeLinejoin="round" />
      <circle cx="72" cy="14" r="4" stroke={BLUE} strokeWidth={1.1} />
      {/* picture -> words */}
      <motion.path
        d="M98 32 C 112 32, 114 32, 126 32 M121 28 L126 32 L121 36"
        stroke={BLUE}
        strokeWidth={1.2}
        strokeLinecap="round"
        strokeDasharray="3 3"
        animate={reduce ? undefined : { strokeDashoffset: [0, -12] }}
        transition={{ duration: 1.6, repeat: Infinity, ease: "linear" }}
      />
      {[58, 46, 62, 36].map((w, i) => (
        <motion.rect
          key={i}
          x={134}
          y={12 + i * 13}
          width={w}
          height={4}
          fill={FG}
          initial={{ fillOpacity: 0.4 }}
          animate={reduce ? undefined : { fillOpacity: [0.15, 0.5, 0.5, 0.15] }}
          transition={{ duration: 5, repeat: Infinity, delay: i * 0.5, ease: "easeInOut" }}
        />
      ))}
      <text x="0" y="82" fill={BLUE} fontSize="9" letterSpacing="2" fontFamily="var(--font-mono, monospace)">VLM</text>

      {/* the learner's book, with a spark that adapts */}
      <g transform="translate(150 78)" stroke={FG} strokeOpacity={0.55} strokeWidth={1} strokeLinejoin="round">
        <path d="M0 8 Q22 0 44 8 L44 46 Q22 38 0 46 Z" />
        <path d="M44 8 Q66 0 88 8 L88 46 Q66 38 44 46 Z" />
        <path d="M0 52 Q44 42 88 52" strokeOpacity={0.25} />
      </g>
      <g transform="translate(200 62)" fill={BLUE}>
        {[
          [0, 0, 6],
          [22, -8, 4],
          [-20, -4, 3.5],
        ].map(([x, y, s], i) => (
          <motion.path
            key={i}
            d={`M${x} ${y - s} Q${x} ${y} ${x + s} ${y} Q${x} ${y} ${x} ${y + s} Q${x} ${y} ${x - s} ${y} Q${x} ${y} ${x} ${y - s}Z`}
            animate={reduce ? undefined : { opacity: [0.2, 1, 0.2], scale: [0.8, 1.1, 0.8] }}
            style={{ transformBox: "fill-box", transformOrigin: "center" }}
            transition={{ duration: 3, repeat: Infinity, delay: i * 0.8, ease: "easeInOut" }}
          />
        ))}
      </g>
    </g>
  );
}
