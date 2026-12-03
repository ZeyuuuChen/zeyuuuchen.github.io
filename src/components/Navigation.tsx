import { useEffect, useRef, useState } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { Moon, Sun, Menu, X, Volume2, VolumeX } from "lucide-react";
import { useTheme } from "../contexts/ThemeContext";
import { useLanguage } from "../contexts/LanguageContext";

export function Navigation() {
  const { theme, toggleTheme } = useTheme();
  const { language, setLanguage, t } = useLanguage();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const links = [
    { path: "/", label: t("Home", "首页") },
    { path: "/education", label: t("Education", "教育") },
    { path: "/research", label: t("Research", "科研") },
    { path: "/portfolio", label: t("Portfolio", "作品集") },
    { path: "/hackathons", label: t("Hackathons", "黑客松") },
    { path: "/games", label: t("Games", "游戏") },
  ];

  useEffect(() => {
    audioRef.current?.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const togglePlay = () => {
    if (playing) audioRef.current?.pause();
    else audioRef.current?.play();
    setPlaying(!playing);
  };

  const iconBtn =
    "flex h-9 w-9 items-center justify-center rounded-full text-[var(--color-ink-light)] transition-colors hover:text-[var(--color-ink)] cursor-pointer";

  return (
    <>
      <audio ref={audioRef} loop src="merry-christmas-mr-lawrence.mp3" />
      <header className="fixed inset-x-0 top-0 z-50 h-16 border-b border-[var(--color-line)] bg-[var(--color-bg)]/80 backdrop-blur-xl">
        <div className="page-pad flex h-full items-center justify-between">
          <Link to="/" className="font-display text-[15px] font-bold tracking-[-0.03em]">
            Zeyu Chen<span className="t-accent">.</span>
          </Link>

          <nav className="hidden items-center gap-8 lg:flex">
            {links.map((l) => (
              <NavLink
                key={l.path}
                to={l.path}
                end={l.path === "/"}
                className={({ isActive }) =>
                  `t-label relative py-1 transition-colors hover:text-[var(--color-ink)] ${isActive ? "t-label-ink font-bold" : ""}`
                }
              >
                {({ isActive }) => (
                  <>
                    {l.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute -bottom-[1px] left-0 right-0 h-px bg-[var(--accent)]"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-1">
            <button
              onClick={() => setLanguage(language === "en" ? "zh" : "en")}
              className="t-label flex h-9 items-center rounded-full px-3 transition-colors hover:text-[var(--color-ink)] cursor-pointer"
              title={language === "en" ? "切换至中文" : "Switch to English"}
            >
              {language === "en" ? "EN" : "中"}
            </button>
            <button onClick={togglePlay} className={iconBtn} title={playing ? "Pause music" : "Play music"}>
              {playing ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
            </button>
            <button onClick={toggleTheme} className={iconBtn} title={theme === "light" ? "Dark" : "Light"}>
              {theme === "light" ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
            </button>
            <button onClick={() => setOpen(true)} className={`${iconBtn} lg:hidden`} aria-label="Menu">
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[60] flex flex-col bg-[var(--color-bg)]"
          >
            <div className="page-pad flex h-16 items-center justify-between border-b border-[var(--color-line)]">
              <span className="font-display text-[15px] font-bold tracking-[-0.03em]">Zeyu Chen</span>
              <button onClick={() => setOpen(false)} className={iconBtn} aria-label="Close">
                <X className="h-5 w-5" />
              </button>
            </div>
            <ul className="page-pad flex flex-1 flex-col justify-center gap-1">
              {links.map((l, i) => (
                <motion.li
                  key={l.path}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * i + 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                >
                  <NavLink
                    to={l.path}
                    end={l.path === "/"}
                    className={({ isActive }) =>
                      `t-h1 block py-1 ${isActive ? "text-[var(--color-ink)]" : "text-[var(--color-ink-light)]"}`
                    }
                  >
                    {l.label}
                  </NavLink>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
