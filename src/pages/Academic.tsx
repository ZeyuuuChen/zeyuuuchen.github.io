import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { AnimatePresence, motion, useInView } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { ComposableMap, Geographies, Geography, useMapContext } from "react-simple-maps";
import { NextSection, Page } from "../components/Shell";
import { ResearchMap } from "../components/ResearchMap";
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
      <section className="pad grid items-center gap-8 pb-12 pt-24 min-[1280px]:min-h-[100svh] min-[1280px]:grid-cols-[21rem_minmax(0,1fr)] min-[1280px]:gap-10 min-[1280px]:pb-16 min-[1280px]:pt-28">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 40, filter: "blur(18px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ delay: 0.25, duration: 1.6, ease: EASE }}
            className="relative"
          >
            <span aria-hidden className="pointer-events-none absolute inset-0 select-none font-serif text-[clamp(4.5rem,11vw,8rem)] min-[820px]:text-[clamp(3.75rem,7vw,5rem)] min-[1280px]:text-[5rem] leading-[0.85] tracking-[-0.02em] text-blue opacity-25 blur-[24px]">
              {t("Research", "研究")}.
            </span>
            <h1 className="relative font-serif text-[clamp(4.5rem,11vw,8rem)] min-[820px]:text-[clamp(3.75rem,7vw,5rem)] min-[1280px]:text-[5rem] leading-[0.85] tracking-[-0.02em]">
              {t("Research", "研究")}
              <span className="text-blue">.</span>
            </h1>
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 1, ease: EASE }}
            className="mt-5 max-w-xl text-lg font-light leading-relaxed text-mute md:text-xl min-[1280px]:mt-8"
          >
            {t(
              "3D vision, generative models, and AI for learning.",
              "三维视觉、生成模型，以及面向学习的 AI。"
            )}
          </motion.p>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }} className="mt-6 flex flex-wrap gap-x-5 gap-y-2.5 min-[1280px]:mt-10">
            <a href={CONTACT.scholar} target="_blank" rel="noopener noreferrer" className="label ul text-blue">Google Scholar ↗</a>
            <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer" className="label ul text-blue">LinkedIn ↗</a>
            <a href={CONTACT.github} target="_blank" rel="noopener noreferrer" className="label ul text-blue">GitHub ↗</a>
            <a href={CONTACT.group} target="_blank" rel="noopener noreferrer" className="label ul text-blue">{t("Research group", "课题组")} ↗</a>
            <a href={CONTACT.email} className="label ul text-[var(--fg)]">{t("Collaborate", "合作联系")} →</a>
          </motion.div>
        </div>

        <motion.figure
          initial={{ opacity: 0, filter: "blur(16px)" }}
          animate={{ opacity: 1, filter: "blur(0px)" }}
          transition={{ delay: 0.3, duration: 1.8, ease: EASE }}
          className="relative w-full"
        >
          <ResearchMap />
        </motion.figure>
      </section>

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
            <div className="relative h-[clamp(4.5rem,8.75vw,8.2rem)] overflow-hidden">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.p
                  key={cur.city}
                  initial={{ y: "100%", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: "-100%", opacity: 0 }}
                  transition={{ duration: 0.7, ease: EASE }}
                  className="absolute inset-0 flex items-center gap-[0.3em] font-serif text-[clamp(3.6rem,7vw,6.5rem)] italic leading-[1.25]"
                >
                  {cur.city}
                  <Landmark id={cur.id} />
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
              <div className="flex items-center gap-4">
                <img src={s.logo} alt="" loading="lazy" className="h-14 w-auto" />
                <p className="label text-blue">{s.period}{s.current ? t("now", "至今") : ""}</p>
              </div>
              <h3 className="mt-4 font-serif text-4xl leading-[1.05] md:text-5xl">{s.school}</h3>
              <p className="mt-4 text-lg">{s.degree}</p>
            </Stage>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** One landmark per city, drawn as a small line icon: Leifeng Pagoda, Temple of Heaven, Frauenkirche. */
const LANDMARKS: Record<string, { d: string; blue?: boolean }[]> = {
  zju: [
    { d: "M22 88 H58 V92 H22 Z" },
    ...[0, 1, 2, 3, 4].flatMap((j) => {
      const w = [28, 24, 20, 16, 12][j]!;
      const yb = 86 - j * 15, yt = yb - 10;
      const x0 = 40 - w / 2, x1 = 40 + w / 2;
      return [
        { d: `M${x0} ${yb} V${yt} H${x1} V${yb}` },
        { d: `M${x0 - 6} ${yt} L${x0} ${yt - 4} H${x1} L${x1 + 6} ${yt} Z` },
      ];
    }),
    { d: "M40 12 V4", blue: true },
  ],
  thu: [
    { d: "M4 80 V54 H24 V80 Z" },
    { d: "M4 54 V50 H8 V54 M12 54 V50 H16 V54 M20 54 V50 H24 V54" },
    { d: "M11 80 V73 Q14 68 17 73 V80" },
    { d: "M24 62 L56 38 M24 80 L56 56" },
    { d: "M30 57.5 V53.5 M36 53 V49 M42 48.5 V44.5 M48 44 V40" },
    { d: "M56 56 V30 H76 V56 Z" },
    { d: "M56 30 V26 H60 V30 M64 30 V26 H68 V30 M72 30 V26 H76 V30", blue: true },
    { d: "M63 42 H69 V48 H63 Z" },
  ],
  tum: [
    { d: "M14 44 V88 H36 V44 M44 44 V88 H66 V44" },
    { d: "M36 70 H44" },
    { d: "M14 44 C8 36 18 28 25 14 C32 28 42 36 36 44 Z M44 44 C38 36 48 28 55 14 C62 28 72 36 66 44 Z" },
    { d: "M25 14 V4 M55 14 V4", blue: true },
    { d: "M22 56 H28 V66 H22 Z M52 56 H58 V66 H52 Z" },
  ],
};

function Landmark({ id }: { id: string }) {
  const parts = LANDMARKS[id === "tum-x" ? "tum" : id]!;
  return (
    <svg viewBox={id === "thu" ? "0 22 80 62" : "0 0 80 96"} className="h-[0.95em] w-auto shrink-0" fill="none" strokeLinejoin="round" strokeLinecap="round" aria-hidden>
      {parts.map((p, i) => (
        <motion.path
          key={i}
          d={p.d}
          stroke={p.blue ? "var(--blue)" : "var(--fg)"}
          strokeOpacity={p.blue ? 1 : 0.7}
          strokeWidth={1.4}
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ delay: 0.3 + i * 0.05, duration: 0.9, ease: EASE }}
        />
      ))}
    </svg>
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
