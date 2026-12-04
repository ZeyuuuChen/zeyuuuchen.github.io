import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { AnimatePresence, motion, useInView } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { ComposableMap, Geographies, Geography, useMapContext } from "react-simple-maps";
import { NextSection, Page } from "../components/Shell";
import { SdfFigure } from "../components/SdfFigure";
import { CONTACT, getEducation, getPapers } from "../data/content";
import type { Paper } from "../data/content";
import { useLanguage } from "../contexts/LanguageContext";

const EASE = [0.22, 1, 0.36, 1] as const;

function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24, filter: "blur(10px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 1.2, delay, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function SectionHead({ title, aside }: { title: string; aside?: ReactNode }) {
  return (
    <Reveal className="flex flex-wrap items-end justify-between gap-6 pb-4">
      <div className="flex items-baseline gap-5">
        <h2 className="font-serif text-4xl leading-none md:text-5xl">{title}</h2>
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
          <motion.div
            initial={{ opacity: 0, y: 40, filter: "blur(18px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ delay: 0.25, duration: 1.6, ease: EASE }}
            className="relative"
          >
            <span aria-hidden className="pointer-events-none absolute inset-0 select-none font-serif text-[clamp(4.5rem,11vw,10rem)] leading-[0.85] tracking-[-0.02em] text-blue opacity-25 blur-[24px]">
              {t("Research", "研究")}.
            </span>
            <h1 className="relative font-serif text-[clamp(4.5rem,11vw,10rem)] leading-[0.85] tracking-[-0.02em]">
              {t("Research", "研究")}
              <span className="text-blue">.</span>
            </h1>
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 1, ease: EASE }}
            className="mt-8 max-w-xl text-lg font-light leading-relaxed text-mute md:text-xl"
          >
            {t(
              "3D vision, generative models, and AI for learning.",
              "三维视觉、生成模型，以及面向学习的 AI。"
            )}
          </motion.p>
          <motion.dl initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }} className="mt-10 flex max-w-xl gap-14 pt-2">
            {[
              { v: papers.length, k: t("Selected papers", "代表论文") },
              { v: "NeurIPS ×2", k: t("Top venues", "顶会") },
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
          initial={{ opacity: 0, filter: "blur(20px)" }}
          animate={{ opacity: 1, filter: "blur(0px)" }}
          transition={{ delay: 0.4, duration: 2.2, ease: EASE }}
          data-cursor="drag"
          className="relative aspect-square w-full cursor-grab active:cursor-grabbing lg:col-span-6"
        >
          <motion.div
            aria-hidden
            className="pointer-events-none absolute inset-[12%] rounded-full bg-blue blur-[90px]"
            animate={{ opacity: [0.08, 0.18, 0.08], scale: [0.95, 1.05, 0.95] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          />
          <SdfFigure />
        </motion.figure>
      </section>

      <Themes />
      <PublicationList papers={papers} />
      <Education />

      {/* ---------- Collaborate ---------- */}
      <section className="pad py-24 md:py-32">
        <Reveal>
          <a href={CONTACT.email} className="group inline-block font-serif text-5xl leading-tight md:text-7xl">
            {t("Let’s collaborate", "一起合作")}<span className="text-blue transition-transform duration-500 group-hover:translate-x-3 inline-block">&nbsp;→</span>
          </a>
        </Reveal>
      </section>

      <NextSection to="/lab" />
    </Page>
  );
}

/* ---------------- Research route: a flowchart of the work, left to right ---------------- */

type RouteNode = { name: string; sub: string; meta: string; col: number; paper?: boolean; now?: boolean; branch?: boolean };
type Lane = { n: string; title: string; body: string; nodes: RouteNode[] };

function jumpTo(name: string) {
  const el = document.getElementById(`pub-${name}`);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
}

function Themes() {
  const { t } = useLanguage();
  const lanes: Lane[] = [
    {
      n: "1.1",
      title: t("3D reconstruction & perception", "三维重建与感知"),
      body: t("From where an underwater robot is, to the surface it sees.", "从水下机器人在哪里，到它看见的表面。"),
      nodes: [
        { name: "ROV6D", sub: t("6D pose benchmark", "6D 位姿基准"), meta: "RA-L · 2023", col: 1, paper: true },
        { name: "FAFA", sub: t("self-supervised pose", "自监督位姿估计"), meta: "ECCV · 2024", col: 2, paper: true },
        { name: "UW-SDF", sub: t("neural SDF + UW3D data", "神经 SDF 与 UW3D 数据"), meta: "IROS · 2024", col: 3, paper: true },
        { name: "MonoGSDF", sub: t("SDF-guided Gaussians", "SDF 引导的高斯泼溅"), meta: "BMVC · 2025", col: 4, paper: true },
        { name: "AquaSim", sub: t("Unity3D simulator for 3D vision", "面向三维视觉的 Unity3D 仿真"), meta: "ICRA WS · 2025", col: 4, paper: true, branch: true },
      ],
    },
    {
      n: "1.2",
      title: t("Generative models", "生成模型"),
      body: t("Teaching generators to learn from reward and from themselves.", "让生成模型从奖励和自身中学习。"),
      nodes: [
        { name: "Mask-GRPO", sub: t("RL for masked image generation", "掩码图像生成的强化学习"), meta: "NeurIPS · 2025", col: 4, paper: true },
        { name: "Self-future", sub: t("self-distillation for dLLMs", "扩散语言模型自蒸馏"), meta: "NeurIPS · 2026", col: 5, paper: true },
      ],
    },
    {
      n: "1.3",
      title: t("Human-centered AI for learning", "以人为中心的学习技术"),
      body: t("AI that adapts to the learner, not the other way round.", "让 AI 适应学习者，而不是反过来。"),
      nodes: [{ name: t("PhD · TUM", "博士 · TUM"), sub: t("Human-Centered Technologies for Learning", "人类中心学习技术"), meta: t("since 2026", "2026 起"), col: 5, now: true }],
    },
  ];

  const Dot = ({ n }: { n: RouteNode }) => (
    <span
      className={`absolute left-0 top-1/2 size-[9px] -translate-y-1/2 ${
        n.now ? "bg-blue" : n.branch ? "border border-blue bg-[var(--bg)]" : "bg-blue"
      } rounded-full`}
    >
      {n.now && <span className="absolute inset-[-5px] animate-ping rounded-full border border-blue opacity-40" />}
    </span>
  );

  const Text = ({ n }: { n: RouteNode }) => {
    const inner = (
      <>
        <span className="block font-serif text-lg leading-tight md:text-[19px]">{n.name}</span>
        <span className="label mt-1 block">{n.meta}</span>
        <span className="mt-1 block text-[13px] leading-snug text-mute">{n.sub}</span>
      </>
    );
    return n.paper ? (
      <button type="button" onClick={() => jumpTo(n.name)} className="mt-3 block text-left transition-colors hover:text-blue">
        {inner}
      </button>
    ) : (
      <div className="mt-3 text-left">{inner}</div>
    );
  };

  return (
    <section className="pad pt-6 md:pt-10">
      <p className="label">{t("Research interests · route", "研究方向与路线")}</p>

      {/* desktop: a flowchart, one lane per direction, columns run left to right in time */}
      <div className="mt-4 hidden border-t border-[var(--line)] lg:block">
        {lanes.map((lane, li) => {
          const main = lane.nodes.filter((x) => !x.branch);
          const side = lane.nodes.filter((x) => x.branch);
          return (
            <Reveal key={lane.n} delay={li * 0.08} className="grid grid-cols-[13.5rem_1fr] gap-x-6 border-b border-[var(--line)] py-6 last:border-b-0">
              <div className="pr-2">
                <p className="flex items-baseline gap-3">
                  <span className="font-mono text-[11px] font-bold text-blue">{lane.n}</span>
                  <span className="font-serif text-xl leading-tight">{lane.title}</span>
                </p>
                <p className="mt-2 text-[13px] leading-relaxed text-mute">{lane.body}</p>
              </div>
              <div>
                <div className="grid grid-cols-5">
                  {main.map((n, i) => {
                    const hasNext = main[i + 1] && main[i + 1].col === n.col + 1;
                    const br = side.find((x) => x.col === n.col);
                    return (
                      <div key={n.name} style={{ gridColumnStart: n.col }} className="relative grid grid-cols-1 content-start pr-3">
                        {br && (
                          <span aria-hidden className="relative col-start-1 row-span-3 row-start-1 -ml-2 mb-[10px] mt-[10px] w-0 justify-self-start border-l border-dashed border-blue/60">
                            <span className="absolute bottom-0 left-0 w-[7px] border-t border-dashed border-blue/60" />
                          </span>
                        )}
                        <div className="relative col-start-1 row-start-1 h-5">
                          <Dot n={n} />
                          {hasNext && (
                            <motion.span
                              aria-hidden
                              initial={{ scaleX: 0 }}
                              whileInView={{ scaleX: 1 }}
                              viewport={{ once: true }}
                              transition={{ duration: 0.9, delay: 0.3 + i * 0.18, ease: EASE }}
                              className="absolute left-[15px] right-[-1px] top-1/2 h-px origin-left bg-[var(--fg)]/35"
                            >
                              <span className="absolute -right-px top-1/2 -translate-y-1/2 border-y-[3px] border-l-[5px] border-y-transparent border-l-[var(--fg)]/45" />
                            </motion.span>
                          )}
                        </div>
                        <div className="col-start-1 row-start-2"><Text n={n} /></div>
                        {br && (
                          <>
                            <div className="relative col-start-1 row-start-3 mt-3 h-5"><Dot n={br} /></div>
                            <div className="col-start-1 row-start-4"><Text n={br} /></div>
                          </>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>

      {/* phone / tablet: the same route, top to bottom */}
      <div className="mt-4 border-t border-[var(--line)] lg:hidden">
        {lanes.map((lane, li) => (
          <Reveal key={lane.n} delay={li * 0.06} className="border-b border-[var(--line)] py-5 last:border-b-0">
            <p className="flex items-baseline gap-3">
              <span className="font-mono text-[11px] font-bold text-blue">{lane.n}</span>
              <span className="font-serif text-xl leading-tight">{lane.title}</span>
            </p>
            <p className="mt-1.5 text-[14px] leading-relaxed text-mute">{lane.body}</p>
            <ol className="relative mt-4 ml-1 border-l border-[var(--fg)]/30 pl-5">
              {lane.nodes.map((n) => (
                <li key={n.name} className="relative pb-4 last:pb-0">
                  <span
                    className={`absolute -left-[26px] top-[7px] size-[9px] rounded-full ${n.branch ? "border border-blue bg-[var(--bg)]" : "bg-blue"}`}
                  />
                  <Text n={n} />
                </li>
              ))}
            </ol>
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

/* ---------------- Every publication, as a reference list ---------------- */

const ME = "Zeyu Chen";

/** A BibTeX entry from what the site knows; only for papers with a known author list. */
function bibtex(p: Paper) {
  if (!p.authors?.length) return null;
  const last = (n: string) => n.split(" ").slice(-1)[0];
  const first = (p.title.split(/[:\s]/)[0] || "paper").toLowerCase().replace(/[^a-z0-9]/g, "");
  const key = `${last(p.authors[0]).toLowerCase()}${p.year}${first}`;
  const authors = p.authors.map((n) => `${last(n)}, ${n.split(" ").slice(0, -1).join(" ")}`).join(" and ");
  const where = p.kind === "journal" ? `  journal   = {${p.venueFull?.replace(/ \(.*\)$/, "")}},` : `  booktitle = {${p.venueFull?.replace(/ \(.*\)$/, "")}},`;
  return [
    `@${p.kind === "journal" ? "article" : "inproceedings"}{${key},`,
    `  title     = {${p.title}},`,
    `  author    = {${authors}},`,
    where,
    `  year      = {${p.year}},`,
    "}",
  ].join("\n");
}

function BibButton({ p }: { p: Paper }) {
  const { t } = useLanguage();
  const [done, setDone] = useState(false);
  const text = bibtex(p);
  if (!text) return null;
  return (
    <button
      type="button"
      onClick={() => {
        navigator.clipboard?.writeText(text).catch(() => {});
        setDone(true);
        window.setTimeout(() => setDone(false), 1800);
      }}
      className="label ul cursor-pointer text-blue"
    >
      {done ? t("BibTeX copied ✓", "已复制 BibTeX ✓") : "BibTeX"}
    </button>
  );
}

function PublicationList({ papers }: { papers: Paper[] }) {
  const { t } = useLanguage();
  const [zoom, setZoom] = useState<Paper | null>(null);
  const years = [...new Set(papers.map((p) => p.year))].sort((a, b) => Number(b) - Number(a));
  // numbered like a CV: the oldest paper is [1]
  const num = (p: Paper) => papers.length - papers.indexOf(p);
  const hasEqual = papers.some((p) => p.equal?.length);

  useEffect(() => {
    if (!zoom) return;
    const on = (e: KeyboardEvent) => e.key === "Escape" && setZoom(null);
    window.addEventListener("keydown", on);
    return () => window.removeEventListener("keydown", on);
  }, [zoom]);

  return (
    <section className="pad py-12 md:py-16">
      <SectionHead title={t("Publications", "论文")} aside={<span className="font-serif text-2xl text-mute md:text-3xl">{papers.length}</span>} />
      {hasEqual && <p className="label mt-2">* {t("Equal contribution", "共同第一作者")}</p>}
      <div className="mt-6">
        {years.map((y) => (
          <Reveal key={y} className="grid gap-2 py-4 md:grid-cols-12 md:gap-6">
            <p className="font-serif text-3xl leading-none text-blue md:col-span-1 md:pt-1 md:text-4xl">{y}</p>
            <ol className="md:col-span-11">
              {papers.filter((p) => p.year === y).map((p) => (
                <li key={p.name} id={`pub-${p.name}`} className="-mx-3 grid gap-x-6 gap-y-3 border-b border-[var(--line)] px-3 py-6 last:border-b-0 md:grid-cols-[2.5rem_minmax(0,18rem)_1fr]">
                  <span className="hidden font-mono text-[12px] font-bold leading-[2.2] text-blue md:block">[{num(p)}]</span>

                  {/* the work itself: its main figure, click to enlarge */}
                  {p.figure ? (
                    <button
                      type="button"
                      onClick={() => setZoom(p)}
                      data-cursor="view"
                      aria-label={`${t("Enlarge figure", "放大图片")}: ${p.name}`}
                      className="group flex aspect-[4/3] w-full cursor-zoom-in items-center justify-center overflow-hidden bg-soft p-2"
                    >
                      <img src={p.figure} alt={p.title} loading="lazy" referrerPolicy="no-referrer" className="max-h-full max-w-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.03]" />
                    </button>
                  ) : (
                    <div className="flex aspect-[4/3] w-full items-center justify-center bg-soft">
                      <div className="h-full w-full opacity-70"><Contours /></div>
                    </div>
                  )}

                  <div className="min-w-0">
                    <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <span className="font-mono text-[12px] font-bold text-blue md:hidden">[{num(p)}]</span>
                      <span className="label text-[var(--fg)]">{p.name}</span>
                      <span className="label text-blue">{p.status}</span>
                    </p>
                    <p className="mt-2 font-serif text-[20px] leading-snug md:text-[24px]">{p.title}</p>
                    {p.authors && (
                      <p className="mt-2 text-[14px] leading-relaxed text-mute md:text-[15px]">
                        {p.authors.map((a, i) => (
                          <span key={a}>
                            <span className={a === ME ? "font-semibold text-[var(--fg)]" : ""}>{a}</span>
                            {p.equal?.includes(a) && <sup className="text-blue">*</sup>}
                            {i < p.authors!.length - 1 ? ", " : ""}
                          </span>
                        ))}
                      </p>
                    )}
                    <p className="mt-1 text-[14px] leading-relaxed text-mute md:text-[15px]">
                      <em>{p.venueFull ?? p.venue}</em>, {p.year}.
                    </p>
                    <p className="mt-3 max-w-[60ch] text-[14px] leading-relaxed">{p.summary}</p>
                    <div className="mt-4 flex flex-wrap gap-x-5 gap-y-1">
                      {p.links.map((l) => (
                        <a key={l.name} href={l.url} target="_blank" rel="noopener noreferrer" className="label ul inline-flex items-center gap-1 text-blue">
                          {l.name} <ArrowUpRight className="h-3 w-3" />
                        </a>
                      ))}
                      <BibButton p={p} />
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
        ))}
      </div>

      <AnimatePresence>
        {zoom && (
          <motion.div
            key="zoom"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setZoom(null)}
            role="dialog"
            aria-modal="true"
            aria-label={zoom.name}
            className="fixed inset-0 z-[120] flex cursor-zoom-out flex-col items-center justify-center gap-4 bg-[color-mix(in_srgb,var(--bg)_94%,transparent)] p-6 backdrop-blur-md md:p-12"
          >
            <img src={zoom.figure} alt={zoom.title} referrerPolicy="no-referrer" className="max-h-[78vh] max-w-full bg-soft object-contain p-3" />
            <p className="label max-w-3xl text-center">
              <span className="text-blue">{zoom.name}</span> · {zoom.venue} {zoom.year}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

/* ---------------- Education: the journey, on a map ---------------- */

const PLACES: Record<string, [number, number]> = {
  zju: [120.16, 30.27],
  thu: [116.33, 40.0],
  "tum-x": [11.58, 48.14],
  tum: [11.58, 48.14],
};

function Education() {
  const { t } = useLanguage();
  const stages = getEducation(t);
  const [active, setActive] = useState(0);
  const cur = stages[active]!;

  return (
    <section className="pad py-20 md:py-28">
      <SectionHead title={t("Education", "教育")} />

      <div className="mt-10 grid gap-10 md:grid-cols-12">
        {/* Sticky: city name and the route so far */}
        <div className="md:col-span-6">
          <div className="md:sticky md:top-24">
            <div className="relative h-[clamp(4rem,7.5vw,7rem)] overflow-hidden">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.p
                  key={cur.city}
                  initial={{ y: "100%", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: "-100%", opacity: 0 }}
                  transition={{ duration: 0.7, ease: EASE }}
                  className="absolute inset-0 font-serif text-[clamp(3.6rem,7vw,6.5rem)] italic leading-none"
                >
                  {cur.city}
                </motion.p>
              </AnimatePresence>
            </div>
            <div className="mt-4">
              <WorldRoute ids={stages.map((s) => s.id)} cities={stages.map((s) => s.city)} active={active} />
            </div>
          </div>
        </div>

        {/* Stages */}
        <ol className="md:col-span-6 md:pb-[22vh]">
          {stages.map((s, i) => (
            <Stage key={s.id} active={i === active} onEnter={() => setActive(i)}>
              <p className="label text-blue">{s.period}{s.current ? t("now", "至今") : ""}</p>
              <h3 className="mt-4 font-serif text-4xl leading-[1.05] md:text-5xl">{s.school}</h3>
              <p className="mt-4 text-lg">{s.degree}</p>
            </Stage>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** A quiet world map with my route drawn in blue, up to the stage being read. */
function WorldRoute({ ids, cities, active }: { ids: string[]; cities: string[]; active: number }) {
  return (
    <ComposableMap
      projection="geoEqualEarth"
      projectionConfig={{ rotate: [-62, 0, 0], center: [0, 36], scale: 250 }}
      width={600}
      height={380}
      style={{ width: "100%", height: "auto" }}
    >
      <Geographies geography="/countries-110m.json">
        {({ geographies }) =>
          geographies.map((g) => {
            const st = { fill: "color-mix(in srgb, var(--fg) 9%, transparent)", stroke: "var(--bg)", strokeWidth: 0.6, outline: "none" };
            return <Geography key={g.rsmKey} geography={g} style={{ default: st, hover: st, pressed: st }} />;
          })
        }
      </Geographies>
      <Route ids={ids} cities={cities} active={active} />
    </ComposableMap>
  );
}

function Route({ ids, cities, active }: { ids: string[]; cities: string[]; active: number }) {
  const { projection } = useMapContext();
  const pts = ids.map((id) => projection(PLACES[id]!) as [number, number]);

  // One leg between each pair of different places, drawn as a gentle arc.
  const legs: { d: string; upTo: number }[] = [];
  for (let k = 1; k < pts.length; k++) {
    const [a, b] = [pts[k - 1]!, pts[k]!];
    if (Math.hypot(b[0] - a[0], b[1] - a[1]) < 2) continue;
    const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2;
    const lift = Math.hypot(b[0] - a[0], b[1] - a[1]) * 0.28;
    legs.push({ d: `M${a[0]} ${a[1]} Q${mx} ${my - lift} ${b[0]} ${b[1]}`, upTo: k });
  }

  // Unique places, each with the first stage that reaches it.
  const seen = new Map<string, { p: [number, number]; first: number; name: string; last: number }>();
  ids.forEach((id, i) => {
    const key = PLACES[id]!.join(",");
    const prev = seen.get(key);
    if (prev) prev.last = i;
    else seen.set(key, { p: pts[i]!, first: i, name: cities[i]!, last: i });
  });

  return (
    <g>
      {legs.map((l, k) => (
        <g key={k}>
          <path d={l.d} fill="none" stroke="var(--line)" strokeWidth={1.2} strokeDasharray="3 4" />
          <motion.path
            d={l.d}
            fill="none"
            stroke="var(--blue)"
            strokeWidth={2.4}
            strokeLinecap="round"
            initial={false}
            animate={{ pathLength: active >= l.upTo ? 1 : 0 }}
            transition={{ duration: 1.2, ease: EASE }}
          />
        </g>
      ))}
      {[...seen.values()].map(({ p, first, last, name }) => {
        const reached = active >= first;
        const here = active >= first && active <= last;
        return (
          <g key={name} transform={`translate(${p[0]} ${p[1]})`}>
            {here && (
              <motion.rect x={-9} y={-9} width={18} height={18} fill="var(--blue)" initial={{ opacity: 0.4, scale: 0.6 }} animate={{ opacity: 0, scale: 1.8 }} transition={{ duration: 1.6, repeat: Infinity }} />
            )}
            <rect x={-4} y={-4} width={8} height={8} fill={reached ? "var(--blue)" : "var(--mute)"} style={{ transition: "fill .5s" }} />
            <text
              x={p[0] > 300 ? 10 : -10}
              y={name.length && p[1] < 150 ? -10 : 16}
              textAnchor={p[0] > 300 ? "start" : "end"}
              style={{ font: "600 11px var(--font-mono)", letterSpacing: "0.12em", textTransform: "uppercase", fill: here ? "var(--fg)" : "var(--mute)", transition: "fill .5s" }}
            >
              {name}
            </text>
          </g>
        );
      })}
    </g>
  );
}

function Stage({ active, onEnter, children }: { active: boolean; onEnter: () => void; children: ReactNode }) {
  const ref = useRef<HTMLLIElement>(null);
  const inView = useInView(ref, { margin: "-45% 0px -45% 0px" });
  useEffect(() => { if (inView) onEnter(); }, [inView]);
  return (
    <motion.li
      ref={ref}
      animate={{ opacity: active ? 1 : 0.22, x: active ? 0 : 12 }}
      transition={{ duration: 0.6, ease: EASE }}
      className="flex min-h-[40vh] flex-col justify-center py-8"
    >
      {children}
    </motion.li>
  );
}
