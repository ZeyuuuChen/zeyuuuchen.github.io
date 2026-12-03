import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { Page } from "../components/Shell";
import { CONTACT } from "../data/content";
import { useLanguage } from "../contexts/LanguageContext";

const EASE = [0.22, 1, 0.36, 1] as const;

type Door = "/academic" | "/lab" | "/life";

/**
 * The cover. Name and photo up top, a one-line intro whose three verbs
 * are the three ways in, and three big doors along the bottom.
 * Hovering a verb lights its door, and the other way round.
 */
export function Home() {
  const { t } = useLanguage();
  const [hot, setHot] = useState<Door | null>(null);
  const area = useRef<HTMLElement>(null);

  const doors: { to: Door; n: string; name: string; sub: string; face: string; icon: ReactNode }[] = [
    { to: "/academic", n: "01", name: t("Academic", "学术"), sub: t("Papers & research", "论文与研究"), face: "font-serif text-[2.4rem] md:text-[3rem]", icon: <SphereDoodle /> },
    { to: "/lab", n: "02", name: t("Lab", "创造"), sub: t("Hackathons & games", "黑客松与游戏"), face: "font-mono text-[1.6rem] font-bold uppercase tracking-[0.12em] md:text-[2rem]", icon: <BoltDoodle /> },
    { to: "/life", n: "03", name: t("Life", "生活"), sub: t("Photos & films", "摄影与影像"), face: "font-serif text-[2.4rem] italic md:text-[3rem]", icon: <CameraDoodle /> },
  ];

  const verb = (to: Door, word: string, n: string) => <Verb to={to} n={n} hot={hot === to} onHot={setHot}>{word}</Verb>;

  return (
    <Page>
      <section ref={area} className="pad relative flex min-h-[100svh] flex-col pb-5 pt-20 md:pb-6 md:pt-24">
        {/* ---------- name, intro, photo ---------- */}
        <div className="grid flex-1 items-center gap-8 md:grid-cols-12">
          <div className="md:col-span-8 lg:col-span-8">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2, duration: 1 }} className="flex flex-wrap items-center gap-x-5 gap-y-1">
              <span className="label text-[var(--fg)]">{t("PhD researcher · TU Munich", "博士研究生 · 慕尼黑工业大学")}</span>
              <Clock />
            </motion.div>

            <h1 className="mt-5 flex select-none flex-wrap items-baseline whitespace-nowrap font-display text-[clamp(3.6rem,11vw,11.5rem)] leading-[0.85] tracking-[-0.06em]">
              <Letters text="Zeyu" delay={0.15} />
              <span className="inline-block w-[0.22em]" />
              <Letters text="CHEN" delay={0.4} />
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.9, type: "spring", stiffness: 300, damping: 12 }}
                className="inline-block font-extrabold text-blue"
              >
                .
              </motion.span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 1, ease: EASE }}
              className="mt-7 max-w-[38rem] text-[clamp(1.2rem,1.9vw,1.7rem)] font-light leading-[1.45]"
            >
              {t("I ", "我")}
              {verb("/academic", t("research", "研究"), "01")}
              {t(" how machines see in 3D, ", "机器如何看见三维世界，在 48 小时里")}
              {verb("/lab", t("build", "创造"), "02")}
              {t(" things in 48 hours, and ", "产品，带着相机去")}
              {verb("/life", t("wander", "漫游"), "03")}
              {t(" with a camera.", "。")}
            </motion.p>

            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1, duration: 1 }} className="mt-6 flex flex-wrap gap-x-5 gap-y-1">
              {[
                ["Email", CONTACT.email],
                ["GitHub", CONTACT.github],
                ["LinkedIn", CONTACT.linkedin],
                ["Scholar", CONTACT.scholar],
              ].map(([n, u]) => (
                <a key={n} href={u} target={u.startsWith("mailto") ? undefined : "_blank"} rel="noopener noreferrer" className="label ul transition-colors hover:text-[var(--fg)]">
                  {n}
                </a>
              ))}
            </motion.div>
          </div>

          {/* photo: tilted, draggable */}
          <div className="absolute right-5 top-16 md:relative md:right-auto md:top-auto md:col-span-4 md:flex md:justify-center">
            <motion.div
              drag
              dragConstraints={area}
              dragElastic={0.15}
              whileDrag={{ scale: 1.04, rotate: 0, cursor: "grabbing" }}
              initial={{ opacity: 0, y: 50, rotate: 0 }}
              animate={{ opacity: 1, y: 0, rotate: 5 }}
              transition={{ delay: 0.5, duration: 1.2, ease: EASE }}
              className="relative w-[clamp(92px,19vw,280px)] cursor-grab"
            >
              <img src="/Photo.jpg" alt="Zeyu Chen" draggable={false} className="aspect-[3/4] w-full object-cover grayscale shadow-[0_30px_60px_-25px_rgba(0,0,0,0.45)]" />
              <span className="absolute -top-3 left-1/2 h-5 w-14 -translate-x-1/2 -rotate-3 bg-[color-mix(in_srgb,var(--blue)_22%,transparent)] md:h-6 md:w-16" />
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2 }}
                className="pointer-events-none absolute -left-28 bottom-6 hidden -rotate-6 font-hand text-[26px] leading-none text-blue lg:block"
              >
                {t("hi, that's me", "嗨，这是我")}
                <svg viewBox="0 0 120 60" className="ml-8 mt-1 block w-20 overflow-visible" aria-hidden>
                  <DrawPath d="M6 6 C 22 34, 60 50, 108 40 M 96 30 L 110 40 L 96 50" delay={1.8} width={2.6} />
                </svg>
              </motion.span>
            </motion.div>
          </div>
        </div>

        {/* ---------- three doors ---------- */}
        <nav className="mt-10 grid gap-2 md:grid-cols-3 md:gap-3" onMouseLeave={() => setHot(null)}>
          {doors.map((d, i) => {
            const on = hot === d.to;
            return (
              <motion.div
                key={d.to}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 + i * 0.1, duration: 0.9, ease: EASE }}
              >
                <Link
                  to={d.to}
                  onMouseEnter={() => setHot(d.to)}
                  onFocus={() => setHot(d.to)}
                  className={`group relative flex h-24 items-center justify-between gap-4 overflow-hidden px-5 transition-colors duration-500 md:h-[clamp(9rem,22vh,13rem)] md:flex-col md:items-stretch md:px-6 md:py-5 ${on ? "bg-blue text-white" : "bg-soft"}`}
                >
                  <div className="flex items-center gap-4 md:items-start md:justify-between">
                    <span className={`label transition-colors duration-500 ${on ? "text-white/70" : "text-blue"}`}>{d.n}</span>
                    <span className={`hidden text-xl transition-transform duration-500 md:block ${on ? "translate-x-0 opacity-100" : "-translate-x-3 opacity-0"}`}>→</span>
                  </div>
                  <div className="flex flex-1 items-center justify-between gap-4 md:items-end">
                    <div>
                      <span className={`block leading-none ${d.face}`}>{d.name}</span>
                      <span className={`label mt-2 hidden transition-colors duration-500 md:block ${on ? "text-white/70" : ""}`}>{d.sub}</span>
                    </div>
                    <motion.div
                      animate={on ? { rotate: [0, -6, 6, 0], scale: 1.08 } : { rotate: 0, scale: 1 }}
                      transition={{ duration: 0.6 }}
                      className={`h-14 w-14 shrink-0 transition-colors duration-500 md:h-20 md:w-20 ${on ? "text-white" : "text-blue"}`}
                    >
                      {d.icon}
                    </motion.div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </nav>
      </section>
    </Page>
  );
}

/* ---------- pieces ---------- */

/** Letters rise in one by one; hovering thins a letter and turns it blue. */
function Letters({ text, delay }: { text: string; delay: number }) {
  return (
    <span className="flex">
      {text.split("").map((ch, i) => (
        <motion.span
          key={i}
          initial={{ y: "60%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: delay + i * 0.05, duration: 1, ease: EASE }}
          className="inline-block cursor-default font-extrabold transition-[font-weight,color] duration-500 ease-out hover:font-extralight hover:text-blue"
        >
          {ch}
        </motion.span>
      ))}
    </span>
  );
}

/** A verb in the intro that is also a way in: numbered, underlined by hand, linked to its door. */
function Verb({ to, n, hot, onHot, children }: { to: Door; n: string; hot: boolean; onHot: (d: Door | null) => void; children: string }) {
  return (
    <Link
      to={to}
      onMouseEnter={() => onHot(to)}
      onMouseLeave={() => onHot(null)}
      className={`relative inline-block whitespace-nowrap font-medium transition-colors duration-300 ${hot ? "text-blue" : ""}`}
    >
      {children}
      <sup className="ml-0.5 font-mono text-[0.45em] font-bold text-blue">{n}</sup>
      <svg viewBox="0 0 200 20" preserveAspectRatio="none" className="pointer-events-none absolute -bottom-1.5 left-0 h-2.5 w-[calc(100%-0.9em)] overflow-visible text-blue" aria-hidden>
        <DrawPath d="M2 12 C 50 5, 130 5, 198 10" delay={1.4 + Number(n) * 0.15} width={hot ? 5 : 3} />
      </svg>
    </Link>
  );
}

/** A stroke in the current colour that draws itself in. */
function DrawPath({ d, delay = 0, width = 3 }: { d: string; delay?: number; width?: number }) {
  return (
    <motion.path
      d={d}
      fill="none"
      stroke="currentColor"
      strokeWidth={width}
      strokeLinecap="round"
      strokeLinejoin="round"
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ delay, duration: 1.1, ease: "easeInOut" }}
      style={{ transition: "stroke-width .3s" }}
    />
  );
}

function SphereDoodle() {
  return (
    <svg viewBox="0 0 120 120" className="h-full w-full overflow-visible" aria-hidden>
      <DrawPath d="M60 18 C 86 16, 104 38, 102 61 C 101 86, 81 104, 58 102 C 34 101, 16 82, 18 58 C 20 35, 38 19, 63 18" delay={1.3} width={4} />
      <DrawPath d="M60 18 C 43 36, 42 84, 58 102" delay={1.5} width={3} />
      <DrawPath d="M61 18 C 78 37, 78 83, 59 101" delay={1.6} width={3} />
      <DrawPath d="M18 58 C 40 70, 80 71, 102 60" delay={1.7} width={3} />
      <DrawPath d="M6 76 C 26 50, 96 38, 115 46 C 124 52, 98 72, 70 81 C 40 90, 2 92, 6 76" delay={1.8} width={3.2} />
    </svg>
  );
}

function BoltDoodle() {
  return (
    <svg viewBox="0 0 120 120" className="h-full w-full overflow-visible" aria-hidden>
      <DrawPath d="M68 8 L 34 64 L 58 63 L 44 112 L 90 48 L 63 49 L 79 9 Z" delay={1.4} width={4} />
      <DrawPath d="M98 22 L 108 12 M102 40 L 116 38 M22 30 L 10 20" delay={1.9} width={3} />
    </svg>
  );
}

function CameraDoodle() {
  return (
    <svg viewBox="0 0 120 120" className="h-full w-full overflow-visible" aria-hidden>
      <DrawPath d="M14 42 C 13 35, 18 32, 25 33 L 40 32 L 47 21 L 74 22 L 80 32 L 97 33 C 104 32, 107 37, 106 43 L 106 88 C 107 95, 102 97, 95 96 L 24 97 C 17 97, 13 93, 14 86 Z" delay={1.5} width={4} />
      <DrawPath d="M60 44 C 74 43, 83 54, 82 65 C 82 77, 72 85, 59 84 C 46 84, 37 75, 38 63 C 39 52, 48 44, 62 44" delay={1.9} width={4} />
      <DrawPath d="M89 43 L 97 43" delay={2.2} width={3} />
    </svg>
  );
}

function Clock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 15000);
    return () => window.clearInterval(id);
  }, []);
  const time = now.toLocaleTimeString("en-GB", { timeZone: "Europe/Berlin", hour: "2-digit", minute: "2-digit" });
  return (
    <span className="label flex items-center gap-2">
      <span className="relative flex h-1.5 w-1.5">
        <span className="absolute inline-flex h-full w-full animate-ping bg-blue opacity-60" />
        <span className="relative inline-flex h-1.5 w-1.5 bg-blue" />
      </span>
      Munich · {time}
    </span>
  );
}
