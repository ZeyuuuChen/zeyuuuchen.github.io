import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { MouseEvent as ReactMouseEvent } from "react";
import { AnimatePresence, animate, motion, useInView, useMotionValue, useScroll, useSpring, useTransform } from "motion/react";
import { ArrowUpRight, Maximize2, Minimize2, RotateCcw, X } from "lucide-react";
import { NextSection, Page } from "../components/Shell";
import { ParticleText } from "../components/ParticleText";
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
      {/* ---------- Hero: particles ---------- */}
      <section className="relative h-[100svh] min-h-[560px] overflow-hidden">
        <div className="absolute inset-0 pt-16">
          <ParticleText words={["BUILD", "SHIP", "WIN", "48H"]} />
        </div>
        <div className="pad pointer-events-none absolute inset-x-0 top-20 flex justify-between">
          <span className="label"><span className="text-blue">02</span> — {t("Lab / hackathons & creative builds", "创造 / 黑客松与创意项目")}</span>
          <span className="label hidden md:block">{t("move the cursor through the letters", "用鼠标拨动字母")}</span>
        </div>
        <div className="pad pointer-events-none absolute inset-x-0 bottom-8 grid grid-cols-3 gap-4 md:flex md:gap-16">
          <Counter value={all.length} label={t("Builds", "作品")} />
          <Counter value={wins.length} label={t("Wins", "获奖")} blue />
          <Counter value={events} label={t("Events", "赛事")} />
          <p className="col-span-3 mt-2 max-w-sm text-[15px] leading-relaxed text-mute md:ml-auto md:mt-0 md:text-right">
            {t("Forty-eight hours, a team, one idea. Everything here was built against a clock in 2026.", "四十八小时，一支团队，一个想法。这里的一切都是 2026 年在倒计时里做出来的。")}
          </p>
        </div>
      </section>

      {/* ---------- Marquee ---------- */}
      <div className="overflow-hidden border-y border-line py-5">
        <div className="marquee flex w-max gap-12 whitespace-nowrap">
          {[...EVENTS, ...EVENTS].map((e, i) => (
            <span key={i} className="flex items-center gap-12 font-display text-2xl font-bold tracking-tight md:text-4xl">
              <span className={i % 3 === 1 ? "text-blue" : "text-transparent [-webkit-text-stroke:1px_var(--fg)]"}>{e}</span>
              <span className="h-2 w-2 rounded-full bg-blue" />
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
      <span ref={ref} className={`block font-display text-5xl font-extrabold tracking-[-0.04em] md:text-7xl ${blue ? "text-blue" : ""}`}>00</span>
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
  const wrap = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [dist, setDist] = useState(0);
  const { scrollYProgress } = useScroll({ target: wrap, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -dist]);
  const sx = useSpring(x, { stiffness: 120, damping: 30, mass: 0.4 });
  const bar = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  useLayoutEffect(() => {
    const measure = () => { if (track.current) setDist(Math.max(0, track.current.scrollWidth - window.innerWidth)); };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [items.length]);

  return (
    <section ref={wrap} style={{ height: `calc(100svh + ${dist}px)` }} className="relative">
      <div className="sticky top-0 flex h-[100svh] flex-col overflow-hidden pt-16">
        <div className="pad flex items-end justify-between py-6">
          <h2 className="font-display text-4xl font-extrabold tracking-[-0.04em] md:text-6xl">
            {t("Wins", "获奖")}<span className="text-blue">.</span>
          </h2>
          <span className="label">{t("scroll →", "向下滚动 →")}</span>
        </div>
        <motion.div ref={track} style={{ x: sx }} className="pad flex min-h-0 flex-1 gap-5 pb-8 md:gap-8">
          {items.map((p, i) => <WinCard key={p.name} p={p} i={i} n={items.length} />)}
        </motion.div>
        <div className="pad pb-6">
          <div className="h-px w-full bg-[var(--line)]">
            <motion.div className="h-px origin-left bg-blue" style={{ scaleX: bar }} />
          </div>
        </div>
      </div>
    </section>
  );
}

function WinCard({ p, i, n }: { p: Project; i: number; n: number }) {
  const r = rank(p.award);
  return (
    <article className="group relative grid h-full w-[86vw] shrink-0 grid-rows-[1fr_auto] overflow-hidden border border-line bg-[var(--soft)] md:w-[62vw] md:grid-cols-[1.3fr_1fr] md:grid-rows-1 lg:w-[54vw]">
      <div className="relative min-h-0 overflow-hidden">
        {p.thumb ? <Duotone src={p.thumb} alt={p.name} /> : <Placeholder name={p.name} />}
        <span className="absolute left-4 top-4 bg-blue px-2.5 py-1 font-mono text-xs font-bold tracking-[0.15em] text-white">{r}</span>
      </div>
      <div className="flex flex-col justify-between gap-5 p-6 md:p-8">
        <div>
          <span className="label">{String(i + 1).padStart(2, "0")} / {String(n).padStart(2, "0")} · {p.date}</span>
          <h3 className="mt-4 font-display text-4xl font-extrabold leading-[0.95] tracking-[-0.04em] md:text-5xl">{p.name}</h3>
          <p className="label mt-4 text-blue">{p.award}</p>
          <p className="label mt-1">{p.event}</p>
        </div>
        <p className="text-[15px] leading-relaxed text-mute">{p.desc}</p>
        <div className="flex flex-wrap gap-5">
          {p.links.map((l) => (
            <a key={l.name} href={l.url} target={l.url.includes("zeyuuuchen.github.io") ? undefined : "_blank"} rel="noopener noreferrer" className="label ul inline-flex items-center gap-1 text-[var(--fg)]">
              {l.name} <ArrowUpRight className="h-3 w-3" />
            </a>
          ))}
        </div>
      </div>
    </article>
  );
}

/** Blue duotone image that reveals its real colours on hover. */
function Duotone({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-blue">
      <img src={src} alt={alt} loading="lazy" className="h-full w-full object-cover grayscale contrast-125 mix-blend-multiply transition-all duration-700 group-hover:scale-[1.04] group-hover:mix-blend-normal group-hover:grayscale-0 group-hover:contrast-100" />
    </div>
  );
}

function Placeholder({ name }: { name: string }) {
  return (
    <div className="relative flex h-full w-full items-end overflow-hidden bg-blue p-5">
      <div className="absolute inset-0 opacity-40" style={{ backgroundImage: "radial-gradient(circle, rgba(255,255,255,.7) 1px, transparent 1.5px)", backgroundSize: "16px 16px" }} />
      <span className="relative font-display text-6xl font-extrabold leading-none tracking-[-0.05em] text-white md:text-8xl">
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
        <h2 className="font-display text-4xl font-extrabold tracking-[-0.04em] md:text-6xl">
          {t("Every build", "全部作品")}<span className="text-blue">.</span>
        </h2>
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

      <motion.ul layout className="mt-10 grid gap-px bg-[var(--line)] sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {list.map((p) => (
            <motion.li
              key={p.name}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.4, ease: EASE }}
              className="bg-[var(--bg)]"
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
    <article onMouseMove={onMove} onMouseLeave={() => { mx.set(-200); my.set(-200); }} className="group relative flex h-full flex-col p-5">
      <motion.div className="pointer-events-none absolute inset-0" style={{ background: bg }} />
      <div className="relative aspect-[16/10] overflow-hidden">
        {p.thumb ? <Duotone src={p.thumb} alt={p.name} /> : <Placeholder name={p.name} />}
        {p.award && <span className="absolute left-3 top-3 bg-[var(--bg)] px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-blue">{p.award}</span>}
      </div>
      <div className="relative mt-5 flex flex-1 flex-col">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-2xl font-bold tracking-[-0.03em]">{p.name}</h3>
          {main && (
            <a href={main.url} target={main.url.includes("zeyuuuchen.github.io") ? undefined : "_blank"} rel="noopener noreferrer" aria-label={main.name} className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center border border-line transition-colors hover:border-blue hover:bg-blue hover:text-white">
              <ArrowUpRight className="h-4 w-4" />
            </a>
          )}
        </div>
        <p className="label mt-1">{p.date} · {label}</p>
        <p className="mt-3 text-[14px] leading-relaxed text-mute">{p.desc}</p>
        <p className="label mt-auto pt-4">{p.event}</p>
      </div>
    </article>
  );
}

/* ---------- Playable ---------- */

function Playable() {
  const { t } = useLanguage();
  const [game, setGame] = useState<null | { title: string; src: string; how: string }>(null);
  const [full, setFull] = useState(false);
  const [session, setSession] = useState(0);
  const games = [
    { title: "HalloWelt", src: "/HalloWelt/index.html", cover: "/thumbs/hallowelt.jpg", badge: t("1st place · Claude Builders Club @ TUM", "第一名 · Claude Builders Club @ TUM"), how: t("Point and click", "点击交互"), blurb: t("Learn German by exploring maps and talking to NPCs.", "在地图中探索、与 NPC 对话来学德语。") },
    { title: "Spectrum · 光谱", src: "/Spectrum/index.html", cover: "/thumbs/spectrum.jpg", badge: "Game Jam Munich", how: t("Drag to turn · scroll to zoom · tap a lens", "拖动旋转 · 滚轮缩放 · 点击透镜"), blurb: t("A puzzle game about light, lenses and a prism.", "关于光、透镜与棱镜的解谜游戏。") },
  ];

  useEffect(() => {
    if (!game) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { if (full) setFull(false); else setGame(null); } };
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", onKey); };
  }, [game, full]);

  return (
    <section className="pad pb-24 md:pb-32">
      <div className="flex items-end justify-between border-t border-line pt-10">
        <h2 className="font-display text-4xl font-extrabold tracking-[-0.04em] md:text-6xl">
          {t("Play", "试玩")}<span className="text-blue">.</span>
        </h2>
        <span className="label">{t("runs right here", "直接在页面里运行")}</span>
      </div>
      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {games.map((g) => (
          <button key={g.title} onClick={() => { setSession((s) => s + 1); setGame(g); }} className="group relative aspect-[16/10] cursor-pointer overflow-hidden text-left">
            <Duotone src={g.cover} alt={g.title} />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 text-white">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-white/70">{g.badge}</p>
                <h3 className="mt-2 font-display text-4xl font-extrabold tracking-[-0.04em] md:text-5xl">{g.title}</h3>
                <p className="mt-2 text-sm text-white/75">{g.blurb}</p>
              </div>
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-blue transition-transform duration-500 group-hover:scale-110">
                <span className="ml-1 h-0 w-0 border-y-[9px] border-l-[14px] border-y-transparent border-l-white" />
              </span>
            </div>
          </button>
        ))}
      </div>

      <AnimatePresence>
        {game && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[120] flex items-center justify-center bg-black/85 p-0 backdrop-blur-sm md:p-8"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.45, ease: EASE }}
              className={`flex flex-col overflow-hidden border border-[var(--line)] bg-[#050506] ${full ? "fixed inset-0" : "h-full w-full max-w-7xl md:h-[86vh]"}`}
            >
              <div className="flex items-center justify-between border-b border-[var(--line)] px-4 py-2.5 text-white">
                <span className="font-mono text-xs uppercase tracking-[0.14em]"><span className="text-blue">▶</span> {game.title}</span>
                <span className="hidden font-mono text-[11px] uppercase tracking-[0.12em] text-white/50 md:block">{game.how}</span>
                <div className="flex items-center gap-1">
                  <button onClick={() => setSession((s) => s + 1)} className="flex h-8 w-8 cursor-pointer items-center justify-center text-white/60 hover:text-white" title="Restart"><RotateCcw className="h-4 w-4" /></button>
                  <button onClick={() => setFull((f) => !f)} className="flex h-8 w-8 cursor-pointer items-center justify-center text-white/60 hover:text-white" title="Full screen">{full ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}</button>
                  <button onClick={() => { setFull(false); setGame(null); }} className="flex h-8 w-8 cursor-pointer items-center justify-center text-white/60 hover:text-white" title="Close"><X className="h-4 w-4" /></button>
                </div>
              </div>
              <iframe key={session} src={game.src} title={game.title} allow="fullscreen; autoplay" className="min-h-0 w-full flex-1 border-0 bg-black" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
