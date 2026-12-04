import { useEffect, useMemo, useRef, useState } from "react";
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
      <Exhibition papers={papers} />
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

/* ---------------- § 1 Themes ---------------- */

function Themes() {
  const { t } = useLanguage();
  const items = [
    {
      n: "1.1",
      title: t("3D reconstruction & perception", "三维重建与感知"),
      body: t(
        "Surfaces from one or few views, and seeing underwater.",
        "从单目或少量视角重建表面，以及水下视觉。"
      ),
      papers: "UW-SDF · MonoGSDF · FAFA · ROV6D · AquaSim",
      art: <Contours />,
    },
    {
      n: "1.2",
      title: t("Generative models", "生成模型"),
      body: t(
        "Teaching image and language generators to learn better.",
        "让图像与语言生成模型学得更好。"
      ),
      papers: "Mask-GRPO · Self-future",
      art: <Unmask />,
    },
    {
      n: "1.3",
      title: t("Human-centered AI for learning", "以人为中心的学习技术"),
      body: t(
        "AI that adapts to the learner, not the other way round.",
        "让 AI 适应学习者，而不是反过来。"
      ),
      papers: t("PhD, since 2026", "博士课题，2026 年起"),
      art: <Loop />,
    },
  ];

  return (
    <section className="pad py-20 md:py-28">
      <SectionHead title={t("Themes", "方向")} />
      <div className="grid md:grid-cols-3">
        {items.map((it, i) => (
          <Reveal key={it.n} delay={i * 0.1} className={`flex flex-col py-10 md:px-6 ${i === 0 ? "md:pl-0" : ""} ${i === 2 ? "md:pr-0" : ""}`}>
            <div className="aspect-[4/3] w-full bg-soft">{it.art}</div>
            <h3 className="mt-6 font-serif text-3xl leading-tight">{it.title}</h3>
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

/* ---------------- Exhibition: selected papers hung as plates ---------------- */

const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII"];

function Exhibition({ papers }: { papers: Paper[] }) {
  const { t } = useLanguage();
  const featured = papers.filter((p) => p.figure).slice(0, 4);
  return (
    <section className="pad py-20 md:py-28">
      <SectionHead title={t("Exhibition", "展览")} />
      <div className="mt-12 flex flex-col gap-24 md:mt-16 md:gap-36">
        {featured.map((p, i) => <Plate key={p.name} p={p} i={i} />)}
      </div>
    </section>
  );
}

function Plate({ p, i }: { p: Paper; i: number }) {
  const { t } = useLanguage();
  const flip = i % 2 === 1;
  const main = p.links[0];
  return (
    <article className="grid items-center gap-8 md:grid-cols-12 md:gap-14">
      {/* the figure, on a mat, wiping in from the top */}
      <motion.figure
        initial={{ clipPath: "inset(0% 0% 100% 0%)", filter: "blur(14px)" }}
        whileInView={{ clipPath: "inset(0% 0% 0% 0%)", filter: "blur(0px)" }}
        viewport={{ once: true, margin: "-15% 0px" }}
        transition={{ duration: 1.4, ease: [0.76, 0, 0.24, 1], filter: { duration: 2, delay: 0.5, ease: EASE } }}
        className={`group md:col-span-7 ${flip ? "md:order-2" : ""}`}
      >
        <div className="flex items-center justify-center bg-soft p-4 md:p-10">
          <img
            src={p.figure}
            alt={p.title}
            loading="lazy"
            referrerPolicy="no-referrer"
            className="max-h-[62vh] w-full object-contain transition-transform duration-[1200ms] ease-out group-hover:scale-[1.02]"
          />
        </div>
        <figcaption className="label mt-3">
          <span className="text-blue">{t("Plate", "图版")} {ROMAN[i]}</span> · {p.name}
        </figcaption>
      </motion.figure>

      {/* the wall text */}
      <Reveal delay={0.2} className={`relative md:col-span-5 ${flip ? "md:order-1" : ""}`}>
        <span aria-hidden className="pointer-events-none absolute -top-16 right-0 select-none font-serif text-[9rem] leading-none text-[color-mix(in_srgb,var(--fg)_6%,transparent)] md:-top-24 md:text-[13rem]">
          {ROMAN[i]}
        </span>
        <p className="label relative"><span className="text-blue">{p.venue} {p.year}</span> · {p.status}</p>
        <h3 className="relative mt-4 font-serif text-5xl leading-[0.95] md:text-7xl">{p.name}</h3>
        <p className="relative mt-5 text-[15px] leading-snug">{p.title}</p>
        <p className="relative mt-4 text-[15px] leading-relaxed text-mute">{p.summary}</p>
        {p.links.length > 0 && (
          <div className="relative mt-6 flex flex-wrap gap-5">
            {p.links.map((l) => (
              <a key={l.name} href={l.url} target="_blank" rel="noopener noreferrer" className="label ul inline-flex items-center gap-1 text-blue">
                {l.name} <ArrowUpRight className="h-3 w-3" />
              </a>
            ))}
          </div>
        )}
        {!main && <span className="sr-only">no links</span>}
      </Reveal>
    </article>
  );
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
  const years = [...new Set(papers.map((p) => p.year))].sort((a, b) => Number(b) - Number(a));
  // numbered like a CV: the oldest paper is [1]
  const num = (p: Paper) => papers.length - papers.indexOf(p);
  const hasEqual = papers.some((p) => p.equal?.length);
  return (
    <section className="pad py-20 md:py-28">
      <SectionHead title={t("Publications", "论文")} aside={<span className="font-serif text-3xl text-mute md:text-4xl">{papers.length}</span>} />
      {hasEqual && <p className="label mt-2">* {t("Equal contribution", "共同第一作者")}</p>}
      <div className="mt-8">
        {years.map((y) => (
          <Reveal key={y} className="grid gap-2 py-5 md:grid-cols-12 md:gap-6">
            <p className="font-serif text-4xl leading-none text-blue md:col-span-2 md:pt-1 md:text-5xl">{y}</p>
            <ol className="md:col-span-10">
              {papers.filter((p) => p.year === y).map((p) => (
                <li key={p.name} className="-mx-3 grid gap-x-5 px-3 py-5 transition-colors duration-300 hover:bg-soft md:grid-cols-[3rem_1fr]">
                  <span className="font-mono text-[12px] font-bold leading-[2.2] text-blue">[{num(p)}]</span>
                  <div>
                    {p.authors && (
                      <p className="text-[14px] leading-relaxed text-mute md:text-[15px]">
                        {p.authors.map((a, i) => (
                          <span key={a}>
                            <span className={a === ME ? "font-semibold text-[var(--fg)]" : ""}>{a}</span>
                            {p.equal?.includes(a) && <sup className="text-blue">*</sup>}
                            {i < p.authors!.length - 1 ? ", " : ""}
                          </span>
                        ))}
                      </p>
                    )}
                    <p className="mt-1 font-serif text-[19px] leading-snug md:text-[22px]">{p.title}</p>
                    <p className="mt-1.5 text-[14px] leading-relaxed text-mute md:text-[15px]">
                      <em>{p.venueFull ?? p.venue}</em>, {p.year}.{" "}
                      <span className="label text-blue">{p.status}</span>
                    </p>
                    <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1">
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
