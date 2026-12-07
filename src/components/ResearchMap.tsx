import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { useLanguage } from "../contexts/LanguageContext";
import { getPapers } from "../data/content";

/**
 * The first-screen figure of the Academic page: my research as a tree, not a
 * timeline. A root grows into three directions; each direction splits into the
 * questions I work on, and each question ends in the papers that answer it
 * (with their figures). Connectors are measured from the real boxes, so the tree
 * stays attached at any width. On phones the same tree is an indented outline.
 */

type Leaf = { key: string; paper?: boolean; title: string; meta: string; sub: string; now?: boolean };
type Sub = { id: string; title: string; leaves: Leaf[] };
type Dir = { id: string; n: string; title: string; art: "water" | "tokens" | "vlm"; subs: Sub[]; note?: string };

function jumpTo(name: string) {
  document.getElementById(`pub-${name}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
}

function Art({ kind, reduce }: { kind: Dir["art"]; reduce: boolean }) {
  const box = {
    water: { vb: "-4 -2 180 166", w: 78 },
    tokens: { vb: "-2 -2 112 152", w: 52 },
    vlm: { vb: "-2 -4 244 142", w: 118 },
  }[kind];
  return (
    <svg viewBox={box.vb} width={box.w} className="block h-[74px] overflow-hidden" fill="none" aria-hidden>
      {kind === "water" && <Underwater reduce={reduce} />}
      {kind === "tokens" && <Tokens reduce={reduce} />}
      {kind === "vlm" && <Vlm reduce={reduce} />}
    </svg>
  );
}

function LeafCard({ leaf, img, reduce }: { leaf: Leaf; img?: string; reduce: boolean }) {
    const body = (
      <>
        {img ? (
          <span className="grid h-[48px] w-[68px] shrink-0 place-items-center overflow-hidden bg-[var(--fg)]/[0.04]">
            <img src={img} alt="" loading="lazy" className="max-h-full max-w-full object-contain" />
          </span>
        ) : (
          <span className="relative grid h-[48px] w-[68px] shrink-0 place-items-center">
            <span className={`size-2.5 rounded-full ${leaf.now ? "bg-blue" : "border border-blue bg-[var(--bg)]"}`} />
            {leaf.now && !reduce && (
              <motion.span
                className="absolute size-2.5 rounded-full border border-blue"
                animate={{ scale: [1, 3], opacity: [0.6, 0] }}
                transition={{ duration: 2.4, repeat: Infinity, ease: "easeOut" }}
              />
            )}
          </span>
        )}
        <span className="min-w-0 text-left">
          <span className="flex items-baseline gap-1.5 whitespace-nowrap">
            <span className="font-serif text-[18px] leading-none">{leaf.title}</span>
            <span className="label !text-[9px]">{leaf.meta}</span>
          </span>
          <span className="mt-1 block whitespace-nowrap text-[13px] leading-tight text-mute">{leaf.sub}</span>
        </span>
      </>
    );
    const cls = "flex items-center gap-3";
    return leaf.paper ? (
      <button type="button" onClick={() => jumpTo(leaf.key)} className={`${cls} transition-colors hover:text-blue`}>
        {body}
      </button>
    ) : (
      <div className={cls}>{body}</div>
    );
}

function SubBox({ children, wide }: { children: ReactNode; wide?: boolean }) {
  return (
    <span className={`whitespace-nowrap border border-[var(--blue)]/45 bg-[var(--blue)]/[0.05] px-3 py-1.5 font-serif text-[16px] leading-tight ${wide ? "block w-[184px]" : "inline-block"}`}>{children}</span>
  );
}

export function ResearchMap() {
  const { t } = useLanguage();
  const reduce = !!useReducedMotion();
  const papers = getPapers(t);
  const fig = (name: string) => papers.find((p) => p.name === name)?.figure;

  const dirs: Dir[] = useMemo(
    () => [
      {
        id: "d1",
        n: "1.1",
        title: t("3D perception & reconstruction", "三维感知与重建"),
        art: "water",
        subs: [
          {
            id: "s11",
            title: t("Pose estimation", "位姿估计"),
            leaves: [
              { key: "ROV6D", paper: true, title: "ROV6D", meta: "RA-L · 2023", sub: t("6D pose benchmark", "6D 位姿基准") },
              { key: "FAFA", paper: true, title: "FAFA", meta: "ECCV · 2024", sub: t("self-supervised pose", "自监督位姿") },
            ],
          },
          {
            id: "s12",
            title: t("Surface reconstruction", "表面重建"),
            leaves: [
              { key: "UW-SDF", paper: true, title: "UW-SDF", meta: "IROS · 2024", sub: t("neural SDF, UW3D data", "神经 SDF 与数据集") },
              { key: "MonoGSDF", paper: true, title: "MonoGSDF", meta: "BMVC · 2025", sub: t("SDF-guided Gaussians", "SDF 引导的高斯") },
            ],
          },
          {
            id: "s13",
            title: t("Simulation", "仿真"),
            leaves: [{ key: "AquaSim", paper: true, title: "AquaSim", meta: "ICRA WS · 2025", sub: t("Unity3D underwater", "Unity3D 水下仿真") }],
          },
        ],
      },
      {
        id: "d2",
        n: "1.2",
        title: t("Post-training for generative models", "生成模型的后训练"),
        art: "tokens",
        subs: [
          {
            id: "s21",
            title: t("On-policy distillation", "在线策略蒸馏"),
            leaves: [{ key: "Self-future", paper: true, title: "Self-future", meta: "NeurIPS · 2026", sub: t("self-distillation for dLLMs", "扩散语言模型自蒸馏") }],
          },
          {
            id: "s22",
            title: t("Reinforcement learning", "强化学习"),
            leaves: [{ key: "Mask-GRPO", paper: true, title: "Mask-GRPO", meta: "NeurIPS · 2025", sub: t("GRPO for masked generation", "掩码生成模型的 GRPO") }],
          },
        ],
      },
      {
        id: "d3",
        n: "1.3",
        title: t("Human-centered AI for learning", "以人为中心的学习技术"),
        art: "vlm",
        subs: [
          {
            id: "s31",
            title: t("VLMs & generative models", "VLM 与生成模型"),
            leaves: [{ key: "PhD", now: true, title: t("PhD · TUM", "博士 · TUM"), meta: t("since 2026", "2026 起"), sub: t("AI that adapts to the learner", "让 AI 适应学习者") }],
          },
        ],
      },
    ],
    [t]
  );

  /* ---- measured connectors ---- */
  const wrap = useRef<HTMLDivElement>(null);
  const [lines, setLines] = useState<{ d: string; depth: number }[]>([]);
  const [size, setSize] = useState({ w: 0, h: 0 });

  const measure = useCallback(() => {
    const root = wrap.current;
    if (!root) return;
    const box = root.getBoundingClientRect();
    const rect = (el: Element) => {
      const r = el.getBoundingClientRect();
      return { l: r.left - box.left, r: r.right - box.left, y: r.top - box.top + r.height / 2 };
    };
    const out: { d: string; depth: number }[] = [];
    root.querySelectorAll<HTMLElement>("[data-parent]").forEach((el) => {
      const parent = root.querySelector(`[data-node="${el.dataset.parent}"]`);
      if (!parent) return;
      const a = rect(parent);
      const b = rect(el);
      const x1 = a.r + (el.dataset.parent === "root" ? 0 : 3);
      const x2 = b.l - 3;
      const m = (x1 + x2) / 2;
      out.push({ d: `M${x1} ${a.y} C${m} ${a.y}, ${m} ${b.y}, ${x2} ${b.y}`, depth: Number(el.dataset.depth ?? 1) });
    });
    setLines(out);
    setSize({ w: box.width, h: box.height });
  }, []);

  useLayoutEffect(() => {
    measure();
  }, [measure, dirs]);
  useEffect(() => {
    const root = wrap.current;
    if (!root) return;
    const ro = new ResizeObserver(measure);
    ro.observe(root);
    document.fonts?.ready.then(measure);
    return () => ro.disconnect();
  }, [measure]);

  return (
    <>
      {/* wide screens: the tree */}
      <div ref={wrap} className="relative hidden min-[820px]:block">
        <svg className="pointer-events-none absolute inset-0 overflow-visible" width={size.w} height={size.h} fill="none" aria-hidden>
          {lines.map((l, i) => (
            <motion.path
              key={i}
              d={l.d}
              stroke="var(--blue)"
              strokeOpacity={l.depth === 1 ? 0.8 : l.depth === 2 ? 0.6 : 0.4}
              strokeWidth={l.depth === 1 ? 1.4 : 1.1}
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.1, delay: 0.5 + l.depth * 0.45, ease: [0.22, 1, 0.36, 1] }}
            />
          ))}
        </svg>

        <div className="flex items-center gap-[clamp(2.5rem,4vw,5rem)]">
          <span data-node="root" className="size-3 shrink-0 rounded-full bg-blue" />
          <div className="flex flex-col gap-[clamp(1.25rem,4vh,3rem)]">
            {dirs.map((d) => (
              <div key={d.id} className="flex items-center gap-[clamp(1.75rem,3vw,4.5rem)]">
                <div data-node={d.id} data-parent="root" data-depth="1" className="w-[206px] shrink-0 pl-4">
                  <Art kind={d.art} reduce={reduce} />
                  <p className="mt-3 flex items-baseline gap-2">
                    <span className="font-mono text-[10px] font-bold text-blue">{d.n}</span>
                    <span className="font-serif text-[21px] leading-tight">{d.title}</span>
                  </p>
                </div>
                <div className="flex flex-col gap-5">
                  {d.subs.map((s) => (
                    <div key={s.id} className="flex items-center gap-[clamp(1.75rem,3vw,4.5rem)]">
                      <div data-node={s.id} data-parent={d.id} data-depth="2">
                        <SubBox wide>{s.title}</SubBox>
                      </div>
                      <div className="flex flex-col gap-2.5">
                        {s.leaves.map((l) => (
                          <div key={l.key} data-node={`${s.id}-${l.key}`} data-parent={s.id} data-depth="3">
                            <LeafCard leaf={l} img={l.paper ? fig(l.key) : undefined} reduce={reduce} />
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* phones and tablets: the same tree as an outline */}
      <div className="min-[820px]:hidden">
        {dirs.map((d) => (
          <div key={d.id} className="border-t border-[var(--line)] py-5 first:border-t-0">
            <div className="flex items-end gap-4">
              <Art kind={d.art} reduce={reduce} />
              <p className="flex items-baseline gap-2 pb-1">
                <span className="font-mono text-[10px] font-bold text-blue">{d.n}</span>
                <span className="font-serif text-xl leading-tight">{d.title}</span>
              </p>
            </div>
            <div className="mt-4 ml-1 space-y-4 border-l border-[var(--blue)]/40 pl-5">
              {d.subs.map((s) => (
                <div key={s.id} className="relative">
                  <span className="absolute -left-[25px] top-[14px] h-px w-[19px] bg-[var(--blue)]/40" />
                  <SubBox>{s.title}</SubBox>
                  <div className="mt-3 flex flex-col gap-3 pl-3">
                    {s.leaves.map((l) => (
                      <LeafCard key={l.key} leaf={l} img={l.paper ? fig(l.key) : undefined} reduce={reduce} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </>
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
    <g>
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
    <g>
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
    <g>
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
