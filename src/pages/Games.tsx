import { useCallback, useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import { ArrowUpRight, Maximize2, Minimize2, RotateCcw, X } from "lucide-react";
import { PageTransition } from "../components/PageTransition";
import { HackArt } from "../components/HackArt";
import { useLanguage } from "../contexts/LanguageContext";

type Phase = "select" | "boot" | "play";

interface Game {
  id: string;
  title: string;
  badge: string;
  blurb: string;
  how: string;
  src: string;
  color: string;
  cover?: string;
  art?: "prism";
  tags: string[];
  github: string;
}

export function Games() {
  const { t } = useLanguage();
  const still = !!useReducedMotion();
  const [phase, setPhase] = useState<Phase>("select");
  const [selected, setSelected] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const [session, setSession] = useState(0);
  const bootTimer = useRef<number | undefined>(undefined);

  const games: Game[] = [
    {
      id: "hallowelt",
      title: "HalloWelt",
      badge: t("1st place · Claude Builders Club @ TUM", "第一名 · Claude Builders Club @ TUM"),
      blurb: t(
        "Learn German by exploring maps. Click objects to learn words with their articles and talk to NPCs to pick up everyday sentences in context.",
        "在地图中探索学德语：点击物体学习单词和词性冠词，与 NPC 对话，在情境中掌握日常句子。"
      ),
      how: t("Mouse or touch · point and click", "鼠标或触屏 · 点击交互"),
      src: "/HalloWelt/index.html",
      color: "#ff2a6d",
      cover: "/HalloWelt/Pics/1.png",
      tags: ["Education", "Exploration", "German"],
      github: "https://github.com/ZeyuuuChen/HalloWelt",
    },
    {
      id: "spectrum",
      title: "Spectrum · 光谱",
      badge: t("Game Jam Munich · Nov 2026", "Game Jam Munich · 2026 年 11 月"),
      blurb: t(
        "A puzzle game about light. Turn the room until scattered strokes become a shape, look through coloured lenses, and finish with a beam of light through a prism.",
        "关于光的解谜游戏：旋转房间让散落的笔画拼成图形，透过彩色透镜观察，最后让光束穿过棱镜。"
      ),
      how: t("Drag to turn the room · scroll to zoom · tap a lens to look through it", "拖动旋转房间 · 滚轮缩放 · 点击透镜观察"),
      src: "/Spectrum/index.html",
      color: "#05d9e8",
      art: "prism",
      tags: ["Puzzle", "three.js", "Light"],
      github: "https://github.com/ZeyuuuChen/spectrum-source",
    },
  ];

  const game = games[selected] as Game;

  const start = useCallback(
    (index: number) => {
      setSelected(index);
      setSession((s) => s + 1);
      setPhase("boot");
      window.clearTimeout(bootTimer.current);
      bootTimer.current = window.setTimeout(() => setPhase("play"), still ? 150 : 1300);
    },
    [still],
  );

  const back = useCallback(() => {
    window.clearTimeout(bootTimer.current);
    setExpanded(false);
    setPhase("select");
  }, []);

  useEffect(() => () => window.clearTimeout(bootTimer.current), []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (phase === "select") {
        if (e.key === "ArrowLeft") setSelected(0);
        if (e.key === "ArrowRight") setSelected(1);
        if (e.key === "Enter") start(selected);
      } else if (e.key === "Escape") {
        if (expanded) setExpanded(false);
        else back();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [phase, selected, expanded, start, back]);

  const accent = game.color;

  return (
    <PageTransition>
      <div className="relative w-full h-full overflow-y-auto bg-[#07050f] text-white font-body">
        <Backdrop color={accent} />
        <div className="relative min-h-full px-6 md:px-14 py-10 md:py-14 flex flex-col">
          <header className="flex flex-wrap items-end justify-between gap-6 mb-10">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-[#05d9e8] mb-3">
                {t("Arcade / 2 games", "游戏厅 / 两款游戏")}
              </p>
              <h1
                className="arcade-glitch font-display font-extrabold uppercase tracking-tighter leading-none text-[clamp(2.6rem,8vw,6.5rem)]"
                style={{ textShadow: "2px 0 #ff2a6d, -2px 0 #05d9e8" }}
              >
                {t("Press start", "按下开始")}
              </h1>
            </div>
            <Switcher games={games} selected={selected} phase={phase} onPick={(i) => (phase === "select" ? setSelected(i) : start(i))} />
          </header>

          <AnimatePresence mode="wait">
            {phase === "select" ? (
              <motion.section
                key="select"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="grid gap-6 md:grid-cols-2 flex-1"
              >
                {games.map((g, i) => (
                  <Cartridge key={g.id} game={g} active={i === selected} still={still} onHover={() => setSelected(i)} onStart={() => start(i)} playLabel={t("Insert coin", "投币开始")} />
                ))}
                <p className="md:col-span-2 text-center font-mono text-[11px] uppercase tracking-[0.3em] text-white/40">
                  <span className="arcade-blink text-[#ff2a6d]">&#9646;</span> {t("Arrow keys to choose · Enter to start", "方向键选择 · 回车开始")}
                </p>
              </motion.section>
            ) : (
              <motion.section
                key="stage"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col gap-6"
              >
                <Stage game={game} phase={phase} expanded={expanded} session={session} onExpand={() => setExpanded((v) => !v)} onRestart={() => start(selected)} onBack={back} still={still} />
                <Info game={game} />
              </motion.section>
            )}
          </AnimatePresence>
        </div>
      </div>
    </PageTransition>
  );
}

function Backdrop({ color }: { color: string }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div
        className="absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[500px] rounded-full blur-3xl opacity-30 transition-colors duration-700"
        style={{ background: color }}
      />
      <div
        className="absolute inset-x-0 bottom-0 h-[55%] origin-bottom opacity-30 [mask-image:linear-gradient(to_top,black,transparent)]"
        style={{ transform: "perspective(420px) rotateX(62deg)" }}
      >
        <div className="arcade-grid absolute inset-[-50%]" />
      </div>
    </div>
  );
}

function Switcher({ games, selected, phase, onPick }: { games: Game[]; selected: number; phase: Phase; onPick: (i: number) => void }) {
  return (
    <div className="relative inline-flex p-1 rounded-full border border-white/20 bg-black/40 backdrop-blur" role="tablist">
      {games.map((g, i) => (
        <button
          key={g.id}
          role="tab"
          aria-selected={i === selected}
          onClick={() => onPick(i)}
          className="relative z-10 px-5 py-2 rounded-full font-mono text-[11px] uppercase tracking-[0.2em] transition-colors"
          style={{ color: i === selected ? "#000" : "rgba(255,255,255,0.7)" }}
        >
          {i === selected && (
            <motion.span
              layoutId="switch-pill"
              className="absolute inset-0 rounded-full -z-10"
              style={{ background: g.color }}
              transition={{ type: "spring", stiffness: 380, damping: 32 }}
            />
          )}
          P{i + 1} {g.title.split(" ")[0]}
          {phase !== "select" && i !== selected ? " ↗" : ""}
        </button>
      ))}
    </div>
  );
}

function Cartridge({ game, active, still, onHover, onStart, playLabel }: { game: Game; active: boolean; still: boolean; onHover: () => void; onStart: () => void; playLabel: string }) {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-12, 12]), { stiffness: 200, damping: 20 });
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [10, -10]), { stiffness: 200, damping: 20 });

  return (
    <div style={{ perspective: 1000 }} className="h-full">
      <motion.button
        onClick={onStart}
        onMouseEnter={onHover}
        onFocus={onHover}
        onMouseMove={(e) => {
          if (still) return;
          const r = e.currentTarget.getBoundingClientRect();
          mx.set((e.clientX - r.left) / r.width - 0.5);
          my.set((e.clientY - r.top) / r.height - 0.5);
        }}
        onMouseLeave={() => {
          mx.set(0);
          my.set(0);
        }}
        whileTap={{ scale: 0.98 }}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d", borderColor: active ? game.color : "rgba(255,255,255,0.15)", boxShadow: active ? `0 0 0 1px ${game.color}, 0 0 40px -6px ${game.color}` : "none" }}
        className="group relative w-full h-full min-h-[380px] text-left rounded-3xl border-2 bg-black/50 backdrop-blur overflow-hidden transition-[border-color,box-shadow] duration-500 flex flex-col"
      >
        <div className="relative flex-1 min-h-[220px] overflow-hidden">
          {game.cover ? (
            <img
              src={game.cover}
              alt=""
              className="absolute inset-0 w-full h-full object-cover grayscale contrast-125 transition-all duration-700 group-hover:grayscale-0 group-hover:scale-110"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center p-10 bg-[#0b0820]">
              <div className="w-full max-w-[260px] aspect-square transition-transform duration-700 group-hover:scale-110 group-hover:rotate-6">
                <HackArt kind="prism" color={game.color} still={still} />
              </div>
            </div>
          )}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0)_50%,rgba(0,0,0,0.35)_50%)] bg-[length:100%_4px] mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#07050f] via-transparent to-transparent" />
          <span className="absolute top-4 left-4 font-mono text-[10px] uppercase tracking-[0.25em] rounded-full px-3 py-1 text-black" style={{ background: game.color }}>
            {game.badge}
          </span>
        </div>
        <div className="relative p-6" style={{ transform: "translateZ(40px)" }}>
          <h2 className="font-display font-extrabold uppercase tracking-tighter text-3xl md:text-4xl leading-none" style={{ textShadow: `0 0 24px ${game.color}` }}>
            {game.title}
          </h2>
          <p className="mt-3 text-sm text-white/70 leading-relaxed max-w-md">{game.blurb}</p>
          <div className="mt-5 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.25em]" style={{ color: game.color }}>
            <span className="arcade-blink">&#9654;</span> {playLabel}
          </div>
        </div>
      </motion.button>
    </div>
  );
}

function Stage({ game, phase, expanded, session, onExpand, onRestart, onBack, still }: { game: Game; phase: Phase; expanded: boolean; session: number; onExpand: () => void; onRestart: () => void; onBack: () => void; still: boolean }) {
  const { t } = useLanguage();
  const frame = expanded ? "fixed inset-0 z-[100] bg-black p-3 md:p-5 flex flex-col" : "relative";

  return (
    <div className={frame}>
      <div className="flex items-center justify-between gap-3 mb-3 font-mono text-[11px] uppercase tracking-[0.2em]">
        <span style={{ color: game.color }}>
          {t("Now playing", "正在游玩")} / {game.title}
        </span>
        <div className="flex items-center gap-2">
          <ToolButton label={t("Restart", "重新开始")} onClick={onRestart} icon={<RotateCcw className="w-3.5 h-3.5" />} />
          <ToolButton label={expanded ? t("Shrink", "还原") : t("Expand", "放大")} onClick={onExpand} icon={expanded ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />} />
          <ToolButton label={t("Menu", "返回菜单")} onClick={onBack} icon={<X className="w-3.5 h-3.5" />} />
        </div>
      </div>
      <div
        className={`relative overflow-hidden rounded-2xl border-2 bg-black ${expanded ? "flex-1" : "aspect-[16/10] md:aspect-video"}`}
        style={{ borderColor: game.color, boxShadow: `0 0 0 1px ${game.color}, 0 0 60px -8px ${game.color}` }}
      >
        {phase === "play" && (
          <iframe key={`${game.id}-${session}`} src={game.src} title={game.title} allow="autoplay; fullscreen; gamepad" className="absolute inset-0 w-full h-full border-0 bg-white" />
        )}
        <AnimatePresence>
          {phase === "boot" && (
            <motion.div
              key="boot"
              initial={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="absolute inset-0 z-10 bg-[#07050f] flex flex-col items-center justify-center gap-5"
            >
              <p className="font-mono text-xs uppercase tracking-[0.35em]" style={{ color: game.color }}>
                {t("Loading", "加载中")} {game.title}
              </p>
              <div className="w-64 h-2 rounded-full bg-white/10 overflow-hidden">
                <motion.div
                  className="h-full rounded-full"
                  style={{ background: game.color, boxShadow: `0 0 12px ${game.color}` }}
                  initial={{ width: still ? "100%" : "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 1.1, ease: "easeInOut" }}
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0)_50%,rgba(0,0,0,0.12)_50%)] bg-[length:100%_3px]" />
      </div>
    </div>
  );
}

function ToolButton({ label, icon, onClick }: { label: string; icon: ReactNode; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="inline-flex items-center gap-1.5 rounded-full border border-white/25 px-3 py-1.5 text-white/80 hover:text-black hover:bg-white hover:border-white transition-colors"
    >
      {icon}
      <span className="hidden sm:inline">{label}</span>
    </button>
  );
}

function Info({ game }: { game: Game }) {
  const { t } = useLanguage();
  return (
    <div className="grid gap-6 md:grid-cols-[1fr_auto] items-start border-t border-white/15 pt-6">
      <div>
        <h2 className="font-display font-extrabold uppercase tracking-tighter text-2xl" style={{ color: game.color }}>
          {game.title}
        </h2>
        <p className="mt-2 text-sm md:text-base text-white/70 max-w-2xl leading-relaxed">{game.blurb}</p>
        <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.2em] text-white/40">{game.how}</p>
        <div className="mt-4 flex flex-wrap gap-4">
          {game.tags.map((tag) => (
            <span key={tag} className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">
              #{tag}
            </span>
          ))}
        </div>
      </div>
      <a
        href={game.github}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.18em] border border-white/25 rounded-full px-4 py-2 hover:text-black hover:bg-white transition-colors"
      >
        {t("Source", "源码")} <ArrowUpRight className="w-3.5 h-3.5" />
      </a>
    </div>
  );
}
