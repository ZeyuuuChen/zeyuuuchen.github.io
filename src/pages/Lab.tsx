import { useEffect, useRef, useState } from "react";
import type { MouseEvent as ReactMouseEvent, ReactNode } from "react";
import { AnimatePresence, animate, motion, useInView, useMotionValue, useTransform } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { NextSection, Page } from "../components/Shell";
import { Playable } from "../components/Arcade";
import { CAT_ORDER, EVENTS, catLabels, getProjects } from "../data/content";
import type { CatId, Project } from "../data/content";
import { useLanguage } from "../contexts/LanguageContext";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Lab() {
  const { t } = useLanguage();
  const { wins, placed, all } = getProjects(t);
  const events = new Set(all.map((p) => p.event)).size;

  return (
    <Page>
      <LabHero wins={wins} placed={placed} all={all} events={events} />

      {/* ---------- Marquee ---------- */}
      <div className="overflow-hidden py-6">
        <div className="marquee flex w-max gap-12 whitespace-nowrap">
          {[...EVENTS, ...EVENTS].map((e, i) => (
            <span key={i} className="flex items-center gap-12 font-display text-2xl font-bold tracking-tight md:text-4xl">
              <span className={i % 3 === 1 ? "text-blue" : `text-transparent [-webkit-text-stroke:1px_var(--fg)] ${i % 3 === 2 ? "opacity-50 blur-[2.5px]" : ""}`}>{e}</span>
              <span className="h-2 w-2 bg-blue" />
            </span>
          ))}
        </div>
      </div>

      <Wins items={[...wins, ...placed]} />
      <AllBuilds items={all} />
      <Playable />
      <NextSection to="/life" />
    </Page>
  );
}

/* ---------- Hero: what the Lab is, and the season at a glance ---------- */

const slug = (n: string) => n.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const MONTH_IDX = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function goTo(name: string) {
  const el = document.getElementById(`proj-${slug(name)}`) ?? document.getElementById(`all-${slug(name)}`);
  el?.scrollIntoView({ behavior: "smooth", block: "center" });
}

/** One small line icon per category (24-unit grid, blue marks the idea). */
const CAT_ICON: Record<CatId, { d: string; blue?: boolean; dot?: [number, number] }[]> = {
  impact: [
    { d: "M3 6 C6 5 9 5 12 7 C15 5 18 5 21 6 V19 C18 18 15 18 12 20 C9 18 6 18 3 19 Z" },
    { d: "M12 7 V20", blue: true },
  ],
  agents: [
    { d: "M6.6 7.3 L10.3 9.8 M17.4 7.3 L13.7 9.8 M12 13.4 V17" },
    { d: "M3 6 a2 2 0 1 0 4 0 a2 2 0 1 0 -4 0 M17 6 a2 2 0 1 0 4 0 a2 2 0 1 0 -4 0 M10 19 a2 2 0 1 0 4 0 a2 2 0 1 0 -4 0" },
    { d: "M9.6 11 a2.4 2.4 0 1 0 4.8 0 a2.4 2.4 0 1 0 -4.8 0", blue: true },
  ],
  humanai: [
    { d: "M3 12 a4 4 0 1 0 8 0 a4 4 0 1 0 -8 0" },
    { d: "M14 8 H22 V16 H14 Z" },
    { d: "M11 12 H14", blue: true },
  ],
  creative: [
    { d: "M7 8 H17 C20 8 22 11 22 14 C22 16 21 17 19.5 17 C18 17 17.5 16 16.5 15 H7.5 C6.5 16 6 17 4.5 17 C3 17 2 16 2 14 C2 11 4 8 7 8 Z" },
    { d: "M7 10.5 V13.5 M5.5 12 H8.5" },
    { d: "M15.2 11 a0.9 0.9 0 1 0 1.8 0 a0.9 0.9 0 1 0 -1.8 0 M17.2 13 a0.9 0.9 0 1 0 1.8 0 a0.9 0.9 0 1 0 -1.8 0", blue: true },
  ],
  science: [
    { d: "M9 3 H15 M10 3 V9 L4.5 19 C4 20 4.6 21 5.7 21 H18.3 C19.4 21 20 20 19.5 19 L14 9 V3" },
    { d: "M7.5 15 H16.5", blue: true },
  ],
};

function CatIcon({ id }: { id: CatId }) {
  return (
    <svg viewBox="0 0 24 24" className="h-9 w-9 shrink-0" fill="none" strokeWidth={1.2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {CAT_ICON[id].map((p, i) => (
        <path key={i} d={p.d} stroke={p.blue ? "var(--blue)" : "var(--fg)"} strokeOpacity={p.blue ? 1 : 0.7} />
      ))}
    </svg>
  );
}

function LabHero({ wins, placed, all, events }: { wins: Project[]; placed: Project[]; all: Project[]; events: number }) {
  const { t } = useLanguage();
  const winIds = new Set(wins.map((p) => p.name));
  const placedIds = new Set(placed.map((p) => p.name));

  // Group the builds by category; wins lead each group, then the rest newest first.
  const labels = catLabels(t);
  const when = (d: string) => { const [m, y] = d.split(" "); return Number(y) * 12 + MONTH_IDX.indexOf(m!); };
  const groups = CAT_ORDER.map((id) => ({
    id,
    label: labels[id],
    items: all
      .filter((p) => p.category === id)
      .sort((a, b) => Number(winIds.has(b.name)) - Number(winIds.has(a.name)) || Number(placedIds.has(b.name)) - Number(placedIds.has(a.name)) || when(b.date) - when(a.date)),
  })).filter((g) => g.items.length > 0);

  const reveal = (i: number) => ({
    initial: { opacity: 0, y: 24, filter: "blur(12px)" },
    animate: { opacity: 1, y: 0, filter: "blur(0px)" },
    transition: { duration: 1.2, delay: 0.15 + i * 0.12, ease: EASE },
  });

  return (
    <section className="pad relative flex min-h-[100svh] flex-col justify-between overflow-hidden pb-10 pt-24 md:pb-12">
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -right-[10vmin] top-[8%] h-[60vmin] w-[70vmin] rounded-full bg-blue blur-[130px]"
        animate={{ opacity: [0.1, 0.22, 0.1], scale: [0.92, 1.06, 0.92] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="relative">
        <motion.p {...reveal(0)} className="label">{t("Lab · hackathon builds", "Lab · 黑客松作品")}</motion.p>
        <motion.h1 {...reveal(1)} className="mt-5 max-w-5xl font-display text-[clamp(3rem,8.4vw,7.5rem)] font-extrabold leading-[0.95] tracking-[-0.05em]">
          {t("Built in 48 hours", "48 小时，做出来")}<span className="text-blue">.</span>
        </motion.h1>
        <motion.p {...reveal(2)} className="mt-6 max-w-2xl text-lg font-light leading-relaxed text-mute md:text-xl">
          {t(
            "Hackathon projects from Munich and beyond: AI agents, education, human–AI trust and creative tech. Each one is a working demo.",
            "来自慕尼黑及其他城市的黑客松作品：AI Agent、教育、人机信任与创意科技，每个都是能跑起来的 demo。"
          )}
        </motion.p>
        <motion.div {...reveal(3)} className="mt-8 flex gap-10 md:gap-14">
          <Counter value={all.length} label={t("Builds", "作品")} />
          <Counter value={wins.length} label={t("Wins", "获奖")} blue />
          <Counter value={events} label={t("Events", "赛事")} />
        </motion.div>
      </div>

      {/* every build, grouped by what it is about */}
      <motion.div {...reveal(5)} className="relative mt-10">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3">
          <p className="label">{t("By category", "按类别")}</p>
          <p className="label flex items-center gap-4">
            <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 bg-blue" />{t("won", "获奖")}</span>
            <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 border border-blue" />{t("placed", "名次")}</span>
            <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 border border-[var(--fg)]/40" />{t("built", "作品")}</span>
          </p>
        </div>
        <div className="grid grid-cols-1 gap-x-6 gap-y-8 border-t border-[var(--fg)]/20 pt-4 min-[700px]:grid-cols-3 min-[1180px]:grid-cols-5">
          {groups.map((m) => (
            <div key={m.id}>
              <p className="flex items-start justify-between font-mono text-[11px] font-bold uppercase tracking-[0.12em]">
                <CatIcon id={m.id} />
                <span className="text-mute">{String(m.items.length).padStart(2, "0")}</span>
              </p>
              <p className="mt-2 font-mono text-[11px] font-bold uppercase leading-snug tracking-[0.12em]">{m.label}</p>
              <ul className="mt-3 flex flex-col items-start gap-1.5">
                {m.items.map((p) => {
                  const won = winIds.has(p.name), pl = placedIds.has(p.name);
                  return (
                    <li key={p.name}>
                      <button
                        type="button"
                        onClick={() => goTo(p.name)}
                        className={`flex cursor-pointer items-center gap-2 px-2.5 py-1 text-left font-display text-[13px] font-bold tracking-[-0.01em] transition-transform duration-300 hover:-translate-y-0.5 md:text-sm ${
                          won ? "bg-blue text-white" : pl ? "border border-blue text-[var(--fg)]" : "border border-[var(--fg)]/30 text-mute hover:text-[var(--fg)]"
                        }`}
                      >
                        {p.name}
                        {(won || pl) && <span className="font-mono text-[9px] tracking-[0.14em] opacity-80">{rank(p.award)}</span>}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

function Counter({ value, label, blue = false }: { value: number; label: string; blue?: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  useEffect(() => {
    if (!inView || !ref.current) return;
    const c = animate(0, value, { duration: 1.6, ease: "easeOut", onUpdate: (v) => { if (ref.current) ref.current.textContent = String(Math.round(v)).padStart(2, "0"); } });
    return () => c.stop();
  }, [inView, value]);
  return (
    <div>
      <span ref={ref} className={`block font-display text-4xl font-extrabold tracking-[-0.04em] md:text-5xl ${blue ? "text-blue" : ""}`}>00</span>
      <span className="label">{label}</span>
    </div>
  );
}

/* ---------- Wins: pinned horizontal scroll ---------- */

function rank(award: string) {
  const a = award.toLowerCase();
  if (a.includes("1st") || a.includes("第一")) return "1ST";
  if (a.includes("4th") || a.includes("第四")) return "4TH";
  return "WIN";
}

function Wins({ items }: { items: Project[] }) {
  const { t } = useLanguage();
  return (
    <section className="pad py-20 md:py-28">
      <motion.h2 initial={{ opacity: 0, filter: "blur(12px)" }} whileInView={{ opacity: 1, filter: "blur(0px)" }} viewport={{ once: true }} transition={{ duration: 1.4, ease: EASE }} className="font-display text-4xl font-extrabold tracking-[-0.04em] md:text-6xl">
        {t("Wins", "获奖")}<span className="text-blue">.</span>
      </motion.h2>
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
        {items.map((p, i) => <WinCard key={p.name} p={p} i={i} />)}
      </div>
    </section>
  );
}

function WinCard({ p, i }: { p: Project; i: number }) {
  const r = rank(p.award);
  const blue = i % 2 === 0;
  return (
    <motion.article
      initial={{ opacity: 0, y: 30, filter: "blur(12px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-8% 0px" }}
      transition={{ duration: 1.3, delay: (i % 3) * 0.12, ease: EASE }}
      id={`proj-${slug(p.name)}`}
      className="group flex scroll-mt-24 flex-col bg-[var(--soft)]"
    >
      <div className={`relative flex h-52 items-center justify-center overflow-hidden md:h-60 ${blue ? "bg-blue" : "bg-[var(--fg)]"}`}>
        <div aria-hidden className="absolute aspect-square h-[74%] scale-110 opacity-0 blur-[18px] transition-opacity duration-700 group-hover:opacity-70">
          <Emblem name={p.name} ink={blue ? "#ffffff" : "#050506"} acc={blue ? "#ffffff" : "var(--blue)"} />
        </div>
        <div className="relative aspect-square h-[74%] transition-transform duration-700 ease-out group-hover:scale-[1.08]">
          <Emblem name={p.name} ink={blue ? "#ffffff" : "#050506"} acc={blue ? "#ffffff" : "var(--blue)"} />
        </div>
        <span className="absolute left-4 top-4 bg-[#050506] px-2.5 py-1 font-mono text-xs font-bold tracking-[0.15em] text-white">{r}</span>
      </div>
      <div className="flex flex-1 flex-col p-5 md:p-6">
        <h3 className="font-display text-3xl font-extrabold leading-[0.95] tracking-[-0.04em] md:text-[2.1rem]">{p.name}</h3>
        <p className="label mt-3 text-blue">{p.award}</p>
        <p className="label mt-1">{p.event} · {p.date}</p>
        <p className="mt-4 line-clamp-3 text-[14px] leading-relaxed text-mute">{p.desc}</p>
        {p.links.length > 0 && (
          <div className="mt-auto flex flex-wrap gap-5 pt-5">
            {p.links.map((l) => (
              <a key={l.name} href={l.url} target={l.url.includes("zeyuuuchen.github.io") ? undefined : "_blank"} rel="noopener noreferrer" className="label ul inline-flex items-center gap-1 text-[var(--fg)]">
                {l.name} <ArrowUpRight className="h-3 w-3" />
              </a>
            ))}
          </div>
        )}
      </div>
    </motion.article>
  );
}

/* ---------- Emblems: one drawn mark per winning project ---------- */

type Ink = { ink: string; acc: string };

/** A bold stroke that draws itself when the card scrolls into view. */
function Ln({ d, c, w = 7, delay = 0 }: { d: string; c: string; w?: number; delay?: number }) {
  return (
    <motion.path
      d={d} fill="none" stroke={c} strokeWidth={w} strokeLinecap="square" strokeLinejoin="miter"
      initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 1.2, delay, ease: EASE }}
    />
  );
}

const loop = (duration: number, delay = 0) => ({ duration, delay, repeat: Infinity, ease: "easeInOut" as const });

const EMBLEMS: Record<string, (c: Ink) => ReactNode> = {
  // A globe that is also a speech bubble: "Hallo, Welt".
  HalloWelt: ({ ink, acc }) => (
    <>
      <Ln c={ink} d="M50.5 149.5 L26 176 L36.6 129.6 A70 70 0 1 1 50.5 149.5" />
      <Ln c={ink} d="M30 100 H170" w={5} delay={0.3} />
      <motion.ellipse cx="100" cy="100" ry="70" fill="none" stroke={acc} strokeWidth="5" initial={{ rx: 58 }} animate={{ rx: [58, 8, 58] }} transition={loop(5)} />
    </>
  ),
  // A knowledge graph with a pulsing hub.
  CogniSell: ({ ink, acc }) => {
    const nodes = [[42, 56], [150, 40], [172, 128], [64, 162], [112, 176]];
    return (
      <>
        {nodes.map(([x, y], k) => <Ln key={k} c={ink} w={5} delay={k * 0.1} d={`M100 100 L${x} ${y}`} />)}
        <Ln c={ink} w={5} delay={0.5} d="M42 56 L150 40 M172 128 L112 176 L64 162" />
        {nodes.map(([x, y], k) => <rect key={k} x={x! - 9} y={y! - 9} width="18" height="18" fill={ink} />)}
        <motion.rect x="84" y="84" width="32" height="32" fill={acc} style={{ originX: "100px", originY: "100px" }} animate={{ scale: [1, 1.25, 1], rotate: [0, 45, 90] }} transition={loop(3)} />
      </>
    );
  },
  // Building blocks; one keeps lifting off into the cloud.
  "Cloud Readiness Challenge": ({ ink, acc }) => (
    <>
      <Ln c={ink} d="M58 74 C52 52 80 40 96 54 C104 32 144 34 146 60 C168 60 170 92 146 92 H64 C42 92 40 72 58 74 Z" />
      <Ln c={ink} d="M58 138 H96 V176 H58 Z M104 138 H142 V176 H104 Z" delay={0.3} />
      <motion.rect x="81" y="98" width="38" height="38" fill={acc} animate={{ y: [98, 58, 98] }} transition={loop(3.6)} />
    </>
  ),
  // A steering wheel that plays music.
  "Zero Note": ({ ink, acc }) => (
    <>
      <Ln c={ink} d="M100 30 A70 70 0 1 1 99.9 30" />
      <Ln c={ink} d="M30 112 H84 M116 112 H170 M100 128 V170" w={6} delay={0.3} />
      <circle cx="100" cy="112" r="14" fill={ink} />
      {[0, 1, 2, 3, 4].map((k) => (
        <motion.rect key={k} x={66 + k * 15} width="9" fill={acc} initial={{ height: 10, y: 80 }}
          animate={{ height: [10, 34 - (k % 2) * 14, 18, 10], y: [80, 56 + (k % 2) * 14, 72, 80] }}
          transition={loop(1.1 + k * 0.15, k * 0.1)} />
      ))}
    </>
  ),
  // Two rooms: the meeting, and the room after it, with its door open.
  "SECOND ROOM": ({ ink, acc }) => (
    <>
      <Ln c={ink} d="M34 40 H124 V130 H34 Z" />
      <motion.g animate={{ x: [0, 8, 0], y: [0, 8, 0] }} transition={loop(4)}>
        <Ln c={acc} d="M106 166 H74 V76 H164 V166 H138" delay={0.4} />
        <motion.path d="M138 166 L116 146" stroke={acc} strokeWidth="7" strokeLinecap="square" style={{ originX: "138px", originY: "166px" }} animate={{ rotate: [0, -30, 0] }} transition={loop(4)} />
      </motion.g>
    </>
  ),
  // An interferometer: laser, beam splitter, two mirrored arms. 92x faster.
  "Faster Physics": ({ ink, acc }) => (
    <>
      <rect x="14" y="110" width="18" height="24" fill={ink} />
      {["M32 122 H100", "M100 122 H168", "M100 122 V44"].map((d, k) => (
        <motion.path key={k} d={d} stroke={acc} strokeWidth="5" strokeDasharray="10 8" animate={{ strokeDashoffset: [0, -36] }} transition={{ duration: 0.6, repeat: Infinity, ease: "linear" }} />
      ))}
      <Ln c={ink} d="M174 102 V142 M80 38 H120" />
      <rect x="91" y="113" width="18" height="18" fill={ink} transform="rotate(45 100 122)" />
      <text x="176" y="186" textAnchor="end" fill={ink} style={{ font: "700 26px var(--font-mono)" }}>92×</text>
    </>
  ),
};

function Emblem({ name, ink, acc }: { name: string } & Ink) {
  const draw = EMBLEMS[name];
  return (
    <svg viewBox="0 0 200 200" className="h-full w-full overflow-visible" aria-hidden>
      {draw ? draw({ ink, acc }) : (
        <text x="100" y="128" textAnchor="middle" fill={ink} style={{ font: "800 84px var(--font-display)", letterSpacing: "-0.05em" }}>
          {name.split(" ").map((w) => w[0]).join("").slice(0, 2)}
        </text>
      )}
    </svg>
  );
}

/** Project image in its own colours, with a slow zoom on hover. */
function Duotone({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-soft">
      <img src={src} alt={alt} loading="lazy" className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.05]" />
    </div>
  );
}

function Placeholder({ name }: { name: string }) {
  return (
    <div className="relative flex h-full w-full items-end overflow-hidden bg-[#141418] p-5">
      <div className="absolute inset-0 opacity-30" style={{ backgroundImage: "radial-gradient(circle, rgba(255,255,255,.5) 1px, transparent 1.5px)", backgroundSize: "16px 16px" }} />
      <span className="relative font-display text-6xl font-extrabold leading-none tracking-[-0.05em] text-blue md:text-8xl">
        {name.split(" ").map((w) => w[0]).join("").slice(0, 2)}
      </span>
    </div>
  );
}

/* ---------- All builds with filter and spotlight cards ---------- */

function AllBuilds({ items }: { items: Project[] }) {
  const { t } = useLanguage();
  const labels = catLabels(t);
  const [cat, setCat] = useState<"all" | CatId>("all");
  const list = items.filter((p) => cat === "all" || p.category === cat);
  const tabs: { id: "all" | CatId; label: string }[] = [{ id: "all", label: t("All", "全部") }, ...CAT_ORDER.map((id) => ({ id, label: labels[id] }))];

  return (
    <section className="pad py-24 md:py-32">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <motion.h2 initial={{ opacity: 0, filter: "blur(12px)" }} whileInView={{ opacity: 1, filter: "blur(0px)" }} viewport={{ once: true }} transition={{ duration: 1.4, ease: EASE }} className="font-display text-4xl font-extrabold tracking-[-0.04em] md:text-6xl">
          {t("Every build", "全部作品")}<span className="text-blue">.</span>
        </motion.h2>
        <div className="no-scrollbar -mx-1 flex max-w-full gap-1 overflow-x-auto">
          {tabs.map((tb) => {
            const n = tb.id === "all" ? items.length : items.filter((p) => p.category === tb.id).length;
            const on = cat === tb.id;
            return (
              <button key={tb.id} onClick={() => setCat(tb.id)} className={`label relative shrink-0 cursor-pointer whitespace-nowrap px-3 py-2 transition-colors ${on ? "text-white" : "hover:text-[var(--fg)]"}`}>
                {on && <motion.span layoutId="lab-tab" className="absolute inset-0 bg-blue" transition={{ type: "spring", stiffness: 400, damping: 34 }} />}
                <span className="relative">{tb.label} {n}</span>
              </button>
            );
          })}
        </div>
      </div>

      <motion.ul layout className="mt-10 grid gap-x-6 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {list.map((p) => (
            <motion.li
              key={p.name}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.4, ease: EASE }}
              id={`all-${slug(p.name)}`}
              className="scroll-mt-24 bg-[var(--bg)]"
            >
              <Spotlight p={p} label={labels[p.category]} />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </section>
  );
}

function Spotlight({ p, label }: { p: Project; label: string }) {
  const mx = useMotionValue(-200);
  const my = useMotionValue(-200);
  const bg = useTransform([mx, my], ([x, y]) => `radial-gradient(260px circle at ${x}px ${y}px, color-mix(in srgb, var(--blue) 22%, transparent), transparent 70%)`);
  const onMove = (e: ReactMouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set(e.clientX - r.left); my.set(e.clientY - r.top);
  };
  const main = p.links[0];
  return (
    <article onMouseMove={onMove} onMouseLeave={() => { mx.set(-200); my.set(-200); }} className="group relative flex h-full flex-col p-4">
      <motion.div className="pointer-events-none absolute inset-0" style={{ background: bg }} />
      <div className="relative aspect-[16/10] overflow-hidden">
        {p.thumb ? <Duotone src={p.thumb} alt={p.name} /> : <Placeholder name={p.name} />}
        {p.award && <span className="absolute left-3 top-3 bg-[var(--bg)] px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-blue">{p.award}</span>}
      </div>
      <div className="relative mt-5 flex flex-1 flex-col">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-2xl font-bold tracking-[-0.03em]">{p.name}</h3>
          {main && (
            <a href={main.url} target={main.url.includes("zeyuuuchen.github.io") ? undefined : "_blank"} rel="noopener noreferrer" aria-label={main.name} className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center text-mute transition-colors hover:bg-blue hover:text-white">
              <ArrowUpRight className="h-4 w-4" />
            </a>
          )}
        </div>
        <p className="label mt-1">{label}</p>
        <p className="mt-3 line-clamp-2 text-[14px] leading-relaxed text-mute">{p.desc}</p>
      </div>
    </article>
  );
}
