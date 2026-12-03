import { useMemo, useState } from "react";
import type { ReactNode } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";
import { ArrowUpRight, Plus } from "lucide-react";
import { NextSection, Page } from "../components/Shell";
import { SdfFigure } from "../components/SdfFigure";
import { CONTACT, getEducation, getPapers } from "../data/content";
import type { Paper, Topic } from "../data/content";
import { useLanguage } from "../contexts/LanguageContext";

const EASE = [0.22, 1, 0.36, 1] as const;

function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 0.9, delay, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function SectionHead({ n, title, aside }: { n: string; title: string; aside?: ReactNode }) {
  return (
    <Reveal className="flex flex-wrap items-end justify-between gap-6 border-b border-[var(--fg)] pb-5">
      <div className="flex items-baseline gap-5">
        <span className="label text-blue">§ {n}</span>
        <h2 className="font-serif text-5xl leading-none md:text-7xl">{title}</h2>
      </div>
      {aside}
    </Reveal>
  );
}

export function Academic() {
  const { t } = useLanguage();
  const papers = getPapers(t);

  return (
    <Page>
      {/* ---------- Hero ---------- */}
      <section className="pad grid min-h-[100svh] items-center gap-10 pb-16 pt-28 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="label">
            <span className="text-blue">01</span> — {t("Academic", "学术")}
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 1.1, ease: EASE }}
            className="mt-6 font-serif text-[clamp(4.5rem,11vw,10rem)] leading-[0.85] tracking-[-0.02em]"
          >
            {t("Research", "研究")}
            <span className="text-blue">.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 1, ease: EASE }}
            className="mt-8 max-w-xl text-lg font-light leading-relaxed text-mute md:text-xl"
          >
            {t(
              "I work on how machines perceive and reconstruct the 3D world, on making generative models learn better, and, as a PhD student at TUM, on human-centered technologies for learning.",
              "我研究机器如何感知并重建三维世界、如何让生成模型学得更好，并在 TUM 攻读博士期间研究以人为中心的学习技术。"
            )}
          </motion.p>
          <motion.dl initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }} className="mt-10 grid max-w-xl grid-cols-3 border-t border-line pt-5">
            {[
              { v: papers.length, k: t("Selected papers", "代表论文") },
              { v: "NeurIPS ×2", k: t("Top venues", "顶会") },
              { v: "TUM", k: t("Affiliation", "单位") },
            ].map((s) => (
              <div key={s.k}>
                <dd className="font-serif text-3xl md:text-4xl">{s.v}</dd>
                <dt className="label mt-1">{s.k}</dt>
              </div>
            ))}
          </motion.dl>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.85 }} className="mt-8 flex gap-6">
            <a href={CONTACT.scholar} target="_blank" rel="noopener noreferrer" className="label ul text-blue">Google Scholar ↗</a>
            <a href={CONTACT.email} className="label ul text-[var(--fg)]">{t("Collaborate", "合作联系")} →</a>
          </motion.div>
        </div>

        <motion.figure
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 1.4 }}
          className="relative aspect-square w-full lg:col-span-6"
        >
          <div className="absolute inset-0 border border-line" />
          {/* corner ticks */}
          {["left-0 top-0", "right-0 top-0", "left-0 bottom-0", "right-0 bottom-0"].map((p) => (
            <span key={p} className={`absolute ${p} h-3 w-3 border-blue`} style={{ borderTopWidth: p.includes("top") ? 1 : 0, borderBottomWidth: p.includes("bottom") ? 1 : 0, borderLeftWidth: p.includes("left") ? 1 : 0, borderRightWidth: p.includes("right") ? 1 : 0 }} />
          ))}
          <SdfFigure />
          <figcaption className="label absolute bottom-3 left-4 right-4 flex justify-between">
            <span><span className="text-blue">Fig. 0</span> — {t("a surface, point-sampled", "点采样的曲面")}</span>
            <span>{t("drag to rotate", "拖动旋转")}</span>
          </figcaption>
        </motion.figure>
      </section>

      <Themes />
      <Publications papers={papers} />
      <Education />

      {/* ---------- Collaborate ---------- */}
      <section className="pad py-24 md:py-32">
        <Reveal className="grid gap-8 md:grid-cols-12">
          <p className="label md:col-span-3"><span className="text-blue">§ 4</span> — {t("Contact", "联系")}</p>
          <div className="md:col-span-9">
            <p className="font-serif text-4xl leading-tight md:text-6xl">
              {t("Open to research collaboration on 3D vision, generative models and AI for learning.", "欢迎在三维视觉、生成模型与 AI 教育方向开展研究合作。")}
            </p>
            <a href={CONTACT.email} className="label ul mt-8 inline-block text-blue">chenzeyu114@gmail.com →</a>
          </div>
        </Reveal>
      </section>

      <NextSection to="/lab" />
    </Page>
  );
}

/* ---------------- § 1 Themes ---------------- */

function Themes() {
  const { t } = useLanguage();
  const items = [
    {
      n: "1.1",
      title: t("3D reconstruction & perception", "三维重建与感知"),
      body: t(
        "Neural SDFs and Gaussian splatting for surfaces from few or single views, underwater pose estimation, and the datasets and simulators these need.",
        "用神经 SDF 与高斯泼溅从少量或单目视角重建表面，水下位姿估计，以及相应的数据集与仿真平台。"
      ),
      papers: "UW-SDF · MonoGSDF · FAFA · ROV6D · AquaSim",
      art: <Contours />,
    },
    {
      n: "1.2",
      title: t("Generative models", "生成模型"),
      body: t(
        "Reinforcement learning for masked text-to-image generators, and self-distillation that lets diffusion language models learn from their own future.",
        "用强化学习优化掩码式文生图模型，以及让扩散语言模型从自身“未来”学习的自蒸馏方法。"
      ),
      papers: "Mask-GRPO · Self-future",
      art: <Unmask />,
    },
    {
      n: "1.3",
      title: t("Human-centered AI for learning", "以人为中心的学习技术"),
      body: t(
        "My PhD at TUM's Chair of Human-Centered Technologies for Learning: AI that adapts to the person who is learning, not the other way round.",
        "TUM 人类中心学习技术教席的博士课题：让 AI 适应学习者，而不是让人去适应 AI。"
      ),
      papers: t("PhD, since 2026", "博士课题，2026 年起"),
      art: <Loop />,
    },
  ];

  return (
    <section className="pad py-20 md:py-28">
      <SectionHead n="1" title={t("Themes", "方向")} />
      <div className="grid md:grid-cols-3">
        {items.map((it, i) => (
          <Reveal key={it.n} delay={i * 0.1} className={`flex flex-col border-line py-10 md:px-8 ${i > 0 ? "border-t md:border-l md:border-t-0" : "md:pl-0"} ${i === 2 ? "md:pr-0" : ""}`}>
            <div className="aspect-[4/3] w-full bg-soft">{it.art}</div>
            <span className="label mt-6 text-blue">{it.n}</span>
            <h3 className="mt-2 font-serif text-3xl leading-tight">{it.title}</h3>
            <p className="mt-3 text-[15px] leading-relaxed text-mute">{it.body}</p>
            <p className="label mt-5">{it.papers}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Contours() {
  return (
    <svg viewBox="0 0 200 150" className="h-full w-full">
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <motion.path
          key={i}
          d={blobPath(100, 75, 14 + i * 11, i)}
          fill="none"
          stroke={i === 0 ? "var(--blue)" : "var(--fg)"}
          strokeOpacity={i === 0 ? 1 : 0.5 - i * 0.06}
          strokeWidth={i === 0 ? 1.6 : 1}
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.6, delay: i * 0.12, ease: EASE }}
        />
      ))}
      <motion.circle cx="100" cy="75" r="2.5" fill="var(--blue)" animate={{ scale: [1, 1.8, 1] }} transition={{ duration: 2, repeat: Infinity }} />
    </svg>
  );
}

function blobPath(cx: number, cy: number, r: number, seed: number) {
  const pts: string[] = [];
  for (let a = 0; a <= 64; a++) {
    const th = (a / 64) * Math.PI * 2;
    const k = 1 + 0.12 * Math.sin(3 * th + seed * 0.6) + 0.05 * Math.cos(5 * th);
    pts.push(`${a ? "L" : "M"}${(cx + Math.cos(th) * r * k * 1.25).toFixed(1)} ${(cy + Math.sin(th) * r * k * 0.85).toFixed(1)}`);
  }
  return pts.join(" ") + "Z";
}

function Unmask() {
  const cells = useMemo(() => Array.from({ length: 12 * 8 }, (_, i) => ({ i, d: (i * 37) % 96 })), []);
  return (
    <svg viewBox="0 0 200 150" className="h-full w-full">
      {cells.map(({ i, d }) => {
        const x = 22 + (i % 12) * 13;
        const y = 22 + Math.floor(i / 12) * 13;
        return (
          <motion.rect
            key={i} x={x} y={y} width="10" height="10"
            initial={{ fill: "var(--line)" }}
            animate={{ fill: ["var(--line)", "var(--line)", i % 7 === 0 ? "var(--blue)" : "var(--fg)", "var(--fg)", "var(--line)"] }}
            transition={{ duration: 6, times: [0, d / 140, d / 140 + 0.05, 0.85, 1], repeat: Infinity, ease: "linear" }}
            style={{ fillOpacity: 0.85 }}
          />
        );
      })}
    </svg>
  );
}

function Loop() {
  return (
    <svg viewBox="0 0 200 150" className="h-full w-full">
      <ellipse cx="100" cy="75" rx="58" ry="30" fill="none" stroke="var(--line)" strokeWidth="1" />
      <ellipse id="loop" cx="100" cy="75" rx="58" ry="30" fill="none" stroke="none" />
      <circle cx="42" cy="75" r="16" fill="var(--bg)" stroke="var(--fg)" />
      <circle cx="158" cy="75" r="16" fill="var(--blue)" />
      <text x="42" y="113" textAnchor="middle" style={{ font: "9px var(--font-mono)", letterSpacing: "0.12em", fill: "var(--mute)" }}>LEARNER</text>
      <text x="158" y="113" textAnchor="middle" style={{ font: "9px var(--font-mono)", letterSpacing: "0.12em", fill: "var(--mute)" }}>AI</text>
      {[0, 1, 2].map((i) => (
        <motion.circle
          key={i} r="2.5" fill={i === 1 ? "var(--blue)" : "var(--fg)"}
          animate={{ cx: [100, 158, 100, 42, 100], cy: [45, 75, 105, 75, 45] }}
          transition={{ duration: 4, repeat: Infinity, ease: "linear", delay: i * 1.33 }}
        />
      ))}
    </svg>
  );
}

/* ---------------- § 2 Publications ---------------- */

function Publications({ papers }: { papers: Paper[] }) {
  const { t } = useLanguage();
  const [topic, setTopic] = useState<"all" | Topic>("all");
  const [open, setOpen] = useState<string | null>(null);
  const [hover, setHover] = useState<Paper | null>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 300, damping: 30 });
  const sy = useSpring(my, { stiffness: 300, damping: 30 });

  const tabs: { id: "all" | Topic; label: string }[] = [
    { id: "all", label: t("All", "全部") },
    { id: "3d", label: t("3D vision", "三维视觉") },
    { id: "gen", label: t("Generative", "生成模型") },
  ];
  const list = papers.filter((p) => topic === "all" || p.topic === topic);

  return (
    <section className="pad py-20 md:py-28" onMouseMove={(e) => { mx.set(e.clientX); my.set(e.clientY); }}>
      <SectionHead
        n="2"
        title={t("Publications", "论文")}
        aside={
          <div className="flex gap-1">
            {tabs.map((tb) => (
              <button
                key={tb.id}
                onClick={() => setTopic(tb.id)}
                className={`label relative cursor-pointer px-3 py-1.5 transition-colors ${topic === tb.id ? "text-white" : "hover:text-[var(--fg)]"}`}
              >
                {topic === tb.id && <motion.span layoutId="pub-tab" className="absolute inset-0 bg-blue" transition={{ type: "spring", stiffness: 400, damping: 35 }} />}
                <span className="relative">{tb.label} {papers.filter((p) => tb.id === "all" || p.topic === tb.id).length}</span>
              </button>
            ))}
          </div>
        }
      />

      <ol>
        <AnimatePresence initial={false}>
          {list.map((p, i) => {
            const isOpen = open === p.name;
            return (
              <motion.li
                key={p.name}
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35 }}
                className="border-b border-line"
              >
                <button
                  onClick={() => setOpen(isOpen ? null : p.name)}
                  onMouseEnter={() => setHover(p)}
                  onMouseLeave={() => setHover(null)}
                  className="group grid w-full cursor-pointer grid-cols-[3.5rem_1fr_auto] items-baseline gap-4 py-6 text-left md:grid-cols-[4rem_10rem_1fr_7rem_2rem] md:gap-6"
                >
                  <span className="label">{String(i + 1).padStart(2, "0")}</span>
                  <span className="label hidden text-[var(--fg)] md:block">{p.venue} <span className="text-blue">{p.year}</span></span>
                  <span>
                    <span className="block font-serif text-2xl leading-tight transition-colors group-hover:text-blue md:text-3xl">{p.name}</span>
                    <span className="mt-1 block text-[14px] leading-snug text-mute">{p.title}</span>
                    <span className="label mt-2 block md:hidden">{p.venue} {p.year} · {p.status}</span>
                  </span>
                  <span className={`label hidden md:block ${p.year === "2026" ? "text-blue" : ""}`}>{p.status}</span>
                  <motion.span animate={{ rotate: isOpen ? 45 : 0 }} className="flex justify-end text-mute group-hover:text-blue">
                    <Plus className="h-4 w-4" />
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.5, ease: EASE }}
                      className="overflow-hidden"
                    >
                      <div className="grid gap-8 pb-10 md:grid-cols-[4rem_1fr_1fr] md:gap-6">
                        <span className="hidden md:block" />
                        <Figure paper={p} />
                        <div>
                          <p className="text-[15px] leading-relaxed">{p.summary}</p>
                          <p className="label mt-5">{p.tags.join(" · ")}</p>
                          <div className="mt-6 flex flex-wrap gap-5">
                            {p.links.length === 0 && <span className="label">{t("Links coming soon", "链接即将更新")}</span>}
                            {p.links.map((l) => (
                              <a key={l.name} href={l.url} target="_blank" rel="noopener noreferrer" className="label ul inline-flex items-center gap-1 text-blue">
                                {l.name} <ArrowUpRight className="h-3 w-3" />
                              </a>
                            ))}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.li>
            );
          })}
        </AnimatePresence>
      </ol>

      {/* Floating figure preview that follows the cursor (desktop) */}
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-40 hidden w-64 md:block"
        style={{ x: sx, y: sy, translateX: 24, translateY: -80 }}
        animate={{ opacity: hover && open !== hover.name ? 1 : 0, scale: hover && open !== hover.name ? 1 : 0.9 }}
        transition={{ duration: 0.25 }}
      >
        {hover && <Figure paper={hover} small />}
      </motion.div>
    </section>
  );
}

function Figure({ paper, small = false }: { paper: Paper; small?: boolean }) {
  const [broken, setBroken] = useState(false);
  const { t } = useLanguage();
  const has = paper.figure && !broken;
  return (
    <figure>
      <div className={`flex aspect-[16/10] items-center justify-center overflow-hidden border border-line ${has ? "bg-white" : "bg-blue"}`}>
        {has ? (
          <img src={paper.figure} alt={paper.name} referrerPolicy="no-referrer" onError={() => setBroken(true)} className="h-full w-full object-contain" />
        ) : (
          <div className="flex h-full w-full flex-col justify-between p-4 text-white">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] opacity-70">{paper.venue} {paper.year}</span>
            <span className={`font-serif leading-none ${small ? "text-3xl" : "text-5xl"}`}>{paper.name}</span>
          </div>
        )}
      </div>
      {!small && <figcaption className="label mt-2"><span className="text-blue">Fig.</span> {paper.name} — {has ? t("overview", "概览") : t("figure pending", "插图待补")}</figcaption>}
    </figure>
  );
}

/* ---------------- § 3 Education: a Gantt-like timeline ---------------- */

function Education() {
  const { t } = useLanguage();
  const stages = getEducation(t);
  const [active, setActive] = useState<string>("tum");
  const from = 2018, to = 2027;
  const pct = (y: number) => ((y - from) / (to - from)) * 100;
  const years = Array.from({ length: to - from + 1 }, (_, i) => from + i);
  const cur = stages.find((s) => s.id === active)!;

  return (
    <section className="pad py-20 md:py-28">
      <SectionHead n="3" title={t("Education", "教育")} />

      <Reveal className="mt-12">
        <div className="relative">
          {/* year grid */}
          <div className="relative h-6">
            {years.map((y) => (
              <span key={y} className="label absolute -translate-x-1/2" style={{ left: `${pct(y)}%` }}>{String(y).slice(2)}′</span>
            ))}
          </div>
          <div className="relative mt-2 border-t border-[var(--fg)]">
            {years.map((y) => (
              <span key={y} className="absolute top-0 h-[calc(100%+0px)] border-l border-line" style={{ left: `${pct(y)}%`, height: 4 * 52 }} />
            ))}
            {stages.map((s, i) => (
              <div key={s.id} className="relative h-[52px]">
                <motion.button
                  onMouseEnter={() => setActive(s.id)}
                  onFocus={() => setActive(s.id)}
                  onClick={() => setActive(s.id)}
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.1, delay: 0.2 + i * 0.15, ease: EASE }}
                  className={`absolute top-3 flex h-7 origin-left cursor-pointer items-center overflow-hidden px-2 transition-colors ${
                    active === s.id ? "bg-blue text-white" : "bg-[var(--fg)] text-[var(--bg)] opacity-80 hover:opacity-100"
                  }`}
                  style={{ left: `${pct(s.start)}%`, width: `${Math.max(pct(s.end) - pct(s.start), 3.5)}%` }}
                >
                  <span className="whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.12em]">{s.id === "tum-x" ? "↔" : s.school.split(" ").slice(-1)[0]}</span>
                </motion.button>
                {s.current && (
                  <span className="absolute top-[18px] flex h-3 w-3" style={{ left: `calc(${pct(s.end)}% + 4px)` }}>
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue opacity-60" />
                    <span className="relative inline-flex h-3 w-3 rounded-full bg-blue" />
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={cur.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35 }}
            className="mt-10 grid gap-6 border-t border-line pt-8 md:grid-cols-12"
          >
            <div className="md:col-span-3">
              <p className="label text-blue">{cur.period}{cur.current ? t("now", "至今") : ""}</p>
              <p className="label mt-1">{cur.city}</p>
            </div>
            <div className="md:col-span-9">
              <h3 className="font-serif text-4xl leading-tight md:text-5xl">{cur.school}</h3>
              <p className="mt-2 text-lg">{cur.degree}</p>
              <p className="mt-1 text-[15px] text-mute">{cur.details}</p>
            </div>
          </motion.div>
        </AnimatePresence>
      </Reveal>
    </section>
  );
}
