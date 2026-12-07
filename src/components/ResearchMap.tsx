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
    water: { vb: "0 0 84 74", w: 84 },
    tokens: { vb: "0 0 84 74", w: 84 },
    vlm: { vb: "0 0 150 74", w: 150 },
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

/* ---------------- drawings (small line icons, one idea each) ---------------- */

const FG = "var(--fg)";
const BLUE = "var(--blue)";
const draw = (delay: number) => ({
  initial: { pathLength: 0, opacity: 0 },
  animate: { pathLength: 1, opacity: 1 },
  transition: { delay, duration: 0.9, ease: [0.22, 1, 0.36, 1] as const },
});

/** 1.1: a wireframe cube over a line of water. */
function Underwater({ reduce }: { reduce: boolean }) {
  return (
    <g strokeLinejoin="round" strokeLinecap="round" strokeWidth={1.2}>
      <motion.path d="M42 8 L66 22 L66 50 L42 64 L18 50 L18 22 Z" stroke={FG} strokeOpacity={0.55} {...draw(0.4)} />
      <motion.path d="M42 8 L66 22 L42 36 L18 22 Z" stroke={BLUE} {...draw(0.6)} />
      <motion.path d="M42 36 L42 64" stroke={FG} strokeOpacity={0.55} {...draw(0.8)} />
      <motion.path d="M4 69 q6 -4 12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0" stroke={BLUE} strokeOpacity={0.5} strokeWidth={1} {...draw(1)} />
      <motion.circle
        cx="42"
        cy="36"
        r="2.2"
        fill={BLUE}
        stroke="none"
        animate={reduce ? undefined : { opacity: [0.35, 1, 0.35] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      />
    </g>
  );
}

/** 1.2: a grid of tokens being filled in. */
function Tokens({ reduce }: { reduce: boolean }) {
  const cells: { x: number; y: number; on: boolean; d: number }[] = [];
  for (let r = 0; r < 3; r++)
    for (let c = 0; c < 3; c++) cells.push({ x: 12 + c * 22, y: 7 + r * 22, on: r >= c, d: (r + (2 - c)) * 0.12 });
  return (
    <g>
      {cells.map((c, i) => (
        <g key={i}>
          <rect x={c.x} y={c.y} width={16} height={16} stroke={FG} strokeOpacity={c.on ? 0.45 : 0.18} strokeWidth={1} />
          {c.on && (
            <motion.rect
              x={c.x}
              y={c.y}
              width={16}
              height={16}
              fill={BLUE}
              initial={{ fillOpacity: 0 }}
              animate={reduce ? { fillOpacity: 0.55 } : { fillOpacity: [0, 0, 0.6, 0.6, 0] }}
              transition={{ duration: 6, times: [0, c.d, c.d + 0.12, 0.85, 1], repeat: Infinity, ease: "easeInOut" }}
            />
          )}
        </g>
      ))}
    </g>
  );
}

/** 1.3: a picture read into words. */
function Vlm({ reduce }: { reduce: boolean }) {
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      <rect x="2" y="12" width="54" height="42" stroke={FG} strokeOpacity={0.55} strokeWidth={1.2} />
      <path d="M8 48 L24 28 L34 39 L44 26 L50 48" stroke={BLUE} strokeWidth={1.2} />
      <motion.path
        d="M66 33 H90 M85 29 L90 33 L85 37"
        stroke={BLUE}
        strokeWidth={1.2}
        strokeDasharray="3 3"
        animate={reduce ? undefined : { strokeDashoffset: [0, -12] }}
        transition={{ duration: 1.6, repeat: Infinity, ease: "linear" }}
      />
      {[46, 34, 42].map((w, i) => (
        <motion.rect
          key={i}
          x={100}
          y={22 + i * 11}
          width={w}
          height={3}
          fill={FG}
          initial={{ fillOpacity: 0.4 }}
          animate={reduce ? undefined : { fillOpacity: [0.15, 0.5, 0.5, 0.15] }}
          transition={{ duration: 4.5, repeat: Infinity, delay: i * 0.5, ease: "easeInOut" }}
        />
      ))}
    </g>
  );
}
