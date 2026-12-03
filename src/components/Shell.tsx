import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { Volume2, VolumeX } from "lucide-react";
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

/* ---------------- Top bar ---------------- */

export function TopBar() {
  const { pathname } = useLocation();
  const { language, setLanguage } = useLanguage();
  const names = useSectionNames();
  const [scrolled, setScrolled] = useState(false);
  const [playing, setPlaying] = useState(false);
  const audio = useRef<HTMLAudioElement>(null);
  const home = pathname === "/";

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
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

  return (
    <header
      className={`pad fixed inset-x-0 top-0 z-50 flex h-16 items-center justify-between transition-[background-color,border-color] duration-500 ${
        scrolled && !home ? "border-b border-line bg-[color-mix(in_srgb,var(--bg)_82%,transparent)] backdrop-blur-xl" : "border-b border-transparent"
      }`}
    >
      <audio ref={audio} loop src="merry-christmas-mr-lawrence.mp3" />
      <Link to="/" className={`font-display text-[15px] font-bold tracking-[-0.03em] transition-opacity duration-500 ${home ? "pointer-events-none opacity-0" : "opacity-100"}`}>
        Zeyu Chen<span className="text-blue">.</span>
      </Link>

      <nav className={`flex items-center gap-5 transition-opacity duration-500 md:gap-8 ${home ? "pointer-events-none opacity-0" : "opacity-100"}`}>
        {SECTIONS.map((s) => (
          <NavLink key={s.path} to={s.path} className={({ isActive }) => `label flex items-baseline gap-1.5 transition-colors hover:text-[var(--fg)] ${isActive ? "text-[var(--fg)]" : ""}`}>
            {({ isActive }) => (
              <>
                <span className={isActive ? "text-blue" : ""}>{s.n}</span>
                <span className="hidden sm:inline">{names[s.path]}</span>
                {isActive && <motion.span layoutId="nav-dot" className="ml-0.5 inline-block h-1 w-1 rounded-full bg-blue" />}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="flex items-center gap-1">
        <button onClick={() => setLanguage(language === "en" ? "zh" : "en")} className="label h-9 cursor-pointer px-2 transition-colors hover:text-[var(--fg)]">
          {language === "en" ? "EN" : "中"}
        </button>
        <button onClick={toggleSound} title={playing ? "Mute" : "Play score"} className="flex h-9 w-9 cursor-pointer items-center justify-center text-mute transition-colors hover:text-[var(--fg)]">
          {playing ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
        </button>
      </div>
    </header>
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
                    ? "font-display text-4xl font-bold tracking-tight md:text-6xl"
                    : "font-serif text-6xl md:text-8xl"
            }
          >
            {isHome ? "Zeyu Chen" : tone === "dark" ? `${names[shot.path]}_` : names[shot.path]}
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
  const { t } = useLanguage();
  const s = SECTIONS.find((x) => x.path === to)!;
  return (
    <Link to={to} className="pad group flex items-end justify-between gap-6 border-t border-line py-14 md:py-20">
      <span>
        <span className="label block">{t("Next", "下一章")} · {s.n}</span>
        <span className="mt-3 block font-serif text-6xl leading-none transition-transform duration-700 ease-out group-hover:translate-x-4 md:text-8xl">{names[to]}</span>
      </span>
      <span className="label text-blue">→</span>
    </Link>
  );
}
