import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowUpRight, Maximize2, Minimize2, RotateCcw } from "lucide-react";
import { PageTransition } from "../components/PageTransition";
import { PageHead } from "../components/ui";
import { useLanguage } from "../contexts/LanguageContext";

interface Game {
  id: string;
  n: string;
  title: string;
  badge: string;
  blurb: string;
  how: string;
  src: string;
  cover?: string;
  color: string;
  tags: string[];
  github: string;
}

export function Games() {
  const { t } = useLanguage();
  const [active, setActive] = useState<Game | null>(null);
  const [expanded, setExpanded] = useState(false);
  const [session, setSession] = useState(0);
  const [hover, setHover] = useState<string | null>(null);

  const games: Game[] = [
    {
      id: "hallowelt",
      n: "01",
      title: "HalloWelt",
      badge: t("1st place · Claude Builders Club @ TUM", "第一名 · Claude Builders Club @ TUM"),
      blurb: t(
        "Learn German by exploring maps. Click objects to learn words with their articles and talk to NPCs to pick up everyday sentences in context.",
        "在地图中探索学德语：点击物体学习单词和词性冠词，与 NPC 对话，在情境中掌握日常句子。"
      ),
      how: t("Mouse or touch · point and click", "鼠标或触屏 · 点击交互"),
      src: "/HalloWelt/index.html",
      cover: "/thumbs/hallowelt.jpg",
      color: "#ff4d6d",
      tags: ["Education", "Exploration", "German"],
      github: "https://github.com/ZeyuuuChen/HalloWelt",
    },
    {
      id: "spectrum",
      n: "02",
      title: "Spectrum · 光谱",
      badge: t("Game Jam Munich · Nov 2026", "Game Jam Munich · 2026 年 11 月"),
      blurb: t(
        "A puzzle game about light. Turn the room until scattered strokes become a shape, look through coloured lenses, and finish with a beam of light through a prism.",
        "关于光的解谜游戏：旋转房间让散落的笔画拼成图形，透过彩色透镜观察，最后让光束穿过棱镜。"
      ),
      how: t("Drag to turn the room · scroll to zoom · tap a lens to look through it", "拖动旋转房间 · 滚轮缩放 · 点击透镜观察"),
      src: "/Spectrum/index.html",
      cover: "/thumbs/spectrum.jpg",
      color: "#00a6d6",
      tags: ["Puzzle", "three.js", "Light"],
      github: "https://github.com/ZeyuuuChen/spectrum-source",
    },
  ];

  const open = (g: Game) => { setSession((s) => s + 1); setActive(g); };
  const close = () => { setExpanded(false); setActive(null); };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (expanded) setExpanded(false);
      else if (active) close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [expanded, active]);

  return (
    <PageTransition>
      <AnimatePresence mode="wait">
        {!active ? (
          <motion.section
            key="select"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="screen page-pad flex flex-col gap-6 py-8"
          >
            <PageHead
              index="05"
              label={t("Games", "游戏")}
              title={t("Games", "游戏")}
              lead={t("Two projects you can play right here. Pick one.", "两个可以直接在这里玩的项目，选一个吧。")}
            />
            <div className="grid min-h-0 flex-1 gap-4 md:grid-cols-2 md:gap-6">
              {games.map((g) => (
                <button
                  key={g.id}
                  onClick={() => open(g)}
                  onMouseEnter={() => setHover(g.id)}
                  onMouseLeave={() => setHover(null)}
                  className={`group flex min-h-[420px] cursor-pointer flex-col overflow-hidden border text-left transition-all duration-500 md:min-h-0 ${
                    hover && hover !== g.id ? "opacity-50" : "opacity-100"
                  }`}
                  style={{ borderColor: g.color }}
                >
                  <div className="relative min-h-0 flex-1 overflow-hidden" style={{ background: g.color }}>
                    {g.cover && <img src={g.cover} alt="" className="zoom-img h-full w-full object-cover" />}
                    <span className="t-label absolute left-4 top-4 bg-[var(--color-bg)] px-2 py-1 font-bold" style={{ color: g.color }}>{g.n}</span>
                    <span className="t-label absolute right-4 top-4 bg-[var(--color-bg)] px-2 py-1 text-[var(--color-ink)]">{g.badge}</span>
                  </div>
                  <div className="p-5 md:p-6">
                    <div className="flex items-end justify-between gap-4">
                      <h2 className="t-h1" style={{ fontSize: "clamp(2rem, 4vw, 3.75rem)" }}>{g.title}</h2>
                      <span className="t-label inline-flex shrink-0 items-center gap-2 px-4 py-2 font-bold text-white transition-transform duration-300 group-hover:translate-x-1" style={{ background: g.color }}>
                        {t("Play", "开始")} <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                    <p className="t-body mt-3 max-w-xl text-[13px] leading-relaxed">{g.blurb}</p>
                    <div className="mt-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
                      <div className="flex flex-wrap gap-x-4">
                        {g.tags.map((tag) => <span key={tag} className="t-label" style={{ color: g.color }}>#{tag}</span>)}
                      </div>
                      <span className="t-label">{g.how}</span>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </motion.section>
        ) : (
          <motion.section
            key={`play-${active.id}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className={expanded ? "fixed inset-0 z-[100] flex flex-col bg-[var(--color-bg)]" : "flex h-[calc(100svh-4rem)] flex-col"}
            style={{ ["--accent" as string]: active.color }}
          >
            <div className="page-pad flex items-center justify-between gap-4 border-b border-[var(--color-line)] py-3">
              <button onClick={close} className="t-label t-label-ink inline-flex cursor-pointer items-center gap-2 link-line">
                <ArrowLeft className="h-3.5 w-3.5" /> {t("All games", "全部游戏")}
              </button>
              <span className="t-h3 t-accent hidden md:block">{active.title}</span>
              <div className="flex items-center gap-1">
                <button onClick={() => setSession((s) => s + 1)} title={t("Restart", "重新开始")} className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-[var(--color-ink-light)] hover:text-[var(--color-ink)]">
                  <RotateCcw className="h-4 w-4" />
                </button>
                <button onClick={() => setExpanded((e) => !e)} title={expanded ? t("Exit full screen", "退出全屏") : t("Full screen", "全屏")} className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-[var(--color-ink-light)] hover:text-[var(--color-ink)]">
                  {expanded ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
                </button>
                <a href={active.github} target="_blank" rel="noopener noreferrer" className="t-label t-label-ink link-line ml-3 hidden md:inline">GitHub ↗</a>
              </div>
            </div>
            <iframe
              key={session}
              src={active.src}
              title={active.title}
              allow="fullscreen; autoplay"
              className="min-h-0 w-full flex-1 border-0 bg-black"
            />
            <div className="page-pad border-t border-[var(--color-line)] py-3">
              <span className="t-label">{active.how}</span>
            </div>
          </motion.section>
        )}
      </AnimatePresence>
    </PageTransition>
  );
}
