import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { useLanguage } from "../contexts/LanguageContext";

export type Tone = "light" | "dark" | "film";

export const SECTIONS = [
  { path: "/academic", n: "01", tone: "light" as Tone },
  { path: "/lab", n: "02", tone: "dark" as Tone },
  { path: "/life", n: "03", tone: "film" as Tone },
];

export function toneFor(pathname: string): Tone {
  return SECTIONS.find((s) => pathname.startsWith(s.path))?.tone ?? "light";
}

export function useSectionNames() {
  const { t } = useLanguage();
  return {
    "/academic": t("Academic", "学术"),
    "/lab": t("Lab", "创造"),
    "/life": t("Life", "生活"),
  } as Record<string, string>;
}

/** Page wrapper: fades in, fades out. The curtain does the dramatic part. */
export function Page({ children }: { children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, transition: { duration: 0.4 } }}
      // Exit slowly so the swap happens behind the curtain.
      exit={{ opacity: 0, transition: { duration: 0.55 } }}
    >
      {children}
    </motion.div>
  );
}

/** The name: "Zeyu CHEN." in the display face, surname in capitals. */
export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-baseline whitespace-nowrap ${className}`}>
      <span className="mr-[0.22em] font-display font-extrabold uppercase tracking-[-0.04em]">Zeyu</span>
      <span className="font-display font-extrabold uppercase tracking-[-0.04em]">Chen</span>
      <span className="font-display font-extrabold text-blue">.</span>
    </span>
  );
}

/* ---------------- Top bar ---------------- */

export function TopBar() {
  const { pathname } = useLocation();
  const { language, setLanguage } = useLanguage();
  const names = useSectionNames();
  const [hidden, setHidden] = useState(false);
  const [playing, setPlaying] = useState(false);
  const audio = useRef<HTMLAudioElement>(null);
  const home = pathname === "/";

  // Tuck away while reading downwards, come back on any upward scroll.
  useEffect(() => {
    let last = window.scrollY;
    setHidden(false);
    const on = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) < 6) return;
      setHidden(y > last && y > 160);
      last = y;
    };
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, [pathname]);

  const toggleSound = () => {
    const a = audio.current;
    if (!a) return;
    if (a.paused) a.play().catch(() => {});
    else a.pause();
  };

  // The Life page can toggle the score too; keep everyone in sync.
  useEffect(() => {
    const a = audio.current;
    if (!a) return;
    const sync = () => {
      setPlaying(!a.paused);
      window.dispatchEvent(new CustomEvent("score:state", { detail: !a.paused }));
    };
    const toggle = () => { if (a.paused) a.play().catch(() => {}); else a.pause(); };
    a.addEventListener("play", sync);
    a.addEventListener("pause", sync);
    window.addEventListener("score:toggle", toggle);
    return () => {
      a.removeEventListener("play", sync);
      a.removeEventListener("pause", sync);
      window.removeEventListener("score:toggle", toggle);
    };
  }, []);

  // Each section's name is set in that section's own typeface.
  const face: Record<string, string> = {
    "/academic": "font-serif text-[16px] leading-none",
    "/lab": "font-mono text-[10.5px] font-bold uppercase tracking-[0.16em] leading-none",
    "/life": "font-serif italic text-[16px] leading-none",
  };

  const utilities = (
    <div className="flex items-center gap-4">
      <button
        onClick={() => setLanguage(language === "en" ? "zh" : "en")}
        title={language === "en" ? "切换至中文" : "Switch to English"}
        className="relative flex h-6 w-6 cursor-pointer items-center justify-center overflow-hidden font-mono text-[10.5px] font-bold tracking-[0.08em] text-mute transition-colors hover:text-[var(--fg)]"
      >
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span key={language} initial={{ y: 14, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -14, opacity: 0 }} transition={{ duration: 0.3 }}>
            {language === "en" ? "EN" : "中"}
          </motion.span>
        </AnimatePresence>
      </button>
      <button onClick={toggleSound} title={playing ? "Mute score" : "Play score"} aria-label={playing ? "Mute score" : "Play score"} className="group flex h-6 w-6 cursor-pointer items-center justify-center">
        <Equalizer on={playing} />
      </button>
    </div>
  );

  return (
    <>
      <audio ref={audio} loop src="merry-christmas-mr-lawrence.mp3" />
      <motion.header
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: hidden ? -40 : 0, opacity: hidden ? 0 : 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="pad fixed inset-x-0 top-0 z-50 flex h-16 items-center justify-between"
      >
        {/* soft fade instead of a bar: no edge, no border */}
        <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-24 bg-gradient-to-b from-[var(--bg)] via-[color-mix(in_srgb,var(--bg)_70%,transparent)] to-transparent" />

        <Link to="/" className={`text-[15px] transition-opacity duration-500 ${home ? "pointer-events-none opacity-0" : ""}`}>
          <Wordmark />
        </Link>

        <nav className={`absolute left-1/2 flex -translate-x-1/2 items-baseline gap-7 transition-opacity duration-500 md:gap-10 ${home ? "pointer-events-none opacity-0" : ""}`}>
          {SECTIONS.map((s) => (
            <NavLink key={s.path} to={s.path} className="group relative flex flex-col items-center">
              {({ isActive }) => (
                <>
                  <span className={`${face[s.path]} transition-colors duration-300 ${isActive ? "text-[var(--fg)]" : "text-mute group-hover:text-[var(--fg)]"}`}>
                    {names[s.path]}
                  </span>
                  {isActive && (
                    <motion.span layoutId="nav-mark" className="absolute -bottom-2.5 h-[3px] w-[3px] bg-blue" transition={{ type: "spring", stiffness: 420, damping: 34 }} />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {utilities}
      </motion.header>
    </>
  );
}

/** Four bars that dance while the score plays and lie flat when muted. */
function Equalizer({ on }: { on: boolean }) {
  const heights = [[4, 12, 6], [10, 4, 12], [6, 13, 5], [12, 6, 9]];
  return (
    <span className="flex h-3.5 items-end gap-[2.5px]">
      {heights.map((h, i) => (
        <motion.span
          key={i}
          className={`w-[2px] ${on ? "bg-blue" : "bg-[var(--mute)] group-hover:bg-[var(--fg)]"}`}
          animate={{ height: on ? h : [3, 6, 4, 7][i] }}
          transition={on ? { duration: 0.9 + i * 0.12, repeat: Infinity, repeatType: "mirror", ease: "easeInOut" } : { duration: 0.3 }}
        />
      ))}
    </span>
  );
}

/* ---------------- Curtain transition between sections ---------------- */

export function Curtain() {
  const { pathname } = useLocation();
  const names = useSectionNames();
  const first = useRef(true);
  const [shot, setShot] = useState<{ key: number; path: string } | null>(null);

  useEffect(() => {
    if (first.current) { first.current = false; return; }
    setShot({ key: Date.now(), path: pathname });
  }, [pathname]);

  const tone = shot ? toneFor(shot.path) : "light";
  const isHome = shot?.path === "/";
  const bg = isHome ? "#ffffff" : tone === "light" ? "var(--curtain-blue, #1f4bff)" : tone === "dark" ? "#050506" : "#0c0c0b";
  const fg = isHome ? "#0b0b0c" : tone === "dark" ? "#3d63ff" : tone === "film" ? "#ebe7df" : "#ffffff";

  return (
    <AnimatePresence>
      {shot && (
        <motion.div
          key={shot.key}
          className="pointer-events-none fixed inset-0 z-[200] flex items-center justify-center"
          style={{ background: bg, color: fg }}
          initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
          animate={{ clipPath: ["inset(100% 0% 0% 0%)", "inset(0% 0% 0% 0%)", "inset(0% 0% 0% 0%)", "inset(0% 0% 100% 0%)"] }}
          transition={{ duration: 1.25, times: [0, 0.32, 0.62, 1], ease: [0.76, 0, 0.24, 1] }}
          onAnimationComplete={() => setShot(null)}
        >
          <motion.span
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: [0, 1, 1, 0], y: [30, 0, 0, -30] }}
            transition={{ duration: 1.25, times: [0.15, 0.38, 0.6, 0.8] }}
            className={
              tone === "dark" && !isHome
                ? "font-mono text-4xl font-bold uppercase tracking-[0.2em] md:text-6xl"
                : tone === "film"
                  ? "font-serif text-6xl italic md:text-8xl"
                  : isHome
                    ? "text-4xl md:text-6xl"
                    : "font-serif text-6xl md:text-8xl"
            }
          >
            {isHome ? <Wordmark /> : tone === "dark" ? `${names[shot.path]}_` : names[shot.path]}
          </motion.span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/** Scroll to top while the curtain covers the screen. */
export function ScrollReset() {
  const { pathname } = useLocation();
  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    const id = window.setTimeout(() => window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior }), 600);
    return () => window.clearTimeout(id);
  }, [pathname]);
  return null;
}

/* ---------------- Small shared bits ---------------- */

export function NextSection({ to }: { to: string }) {
  const names = useSectionNames();
  return (
    <Link to={to} className="pad group flex items-end justify-between gap-6 py-20 md:py-28">
      <span>
        <span className="block font-serif text-6xl leading-none transition-transform duration-700 ease-out group-hover:translate-x-4 md:text-8xl">{names[to]}</span>
      </span>
      <span className="label text-blue">→</span>
    </Link>
  );
}
