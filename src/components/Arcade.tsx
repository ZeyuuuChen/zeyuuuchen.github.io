import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { AnimatePresence, animate, motion, useMotionValue, useSpring, useTransform } from "motion/react";
import type { MotionValue } from "motion/react";
import { Maximize2, Minimize2, RotateCcw, X } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";

const EASE = [0.22, 1, 0.36, 1] as const;

type Game = { id: string; title: string; src: string; badge: string; how: string };

/**
 * The playable games: two big cabinets, each with its own drawn, living mark.
 * Clicking a cabinet grows it into the player.
 */
export function Playable() {
  const { t } = useLanguage();
  const [game, setGame] = useState<Game | null>(null);
  const [full, setFull] = useState(false);
  const [session, setSession] = useState(0);

  const games: (Game & { art: ReactNode; name: ReactNode; panel: string })[] = [
    {
      id: "hallowelt",
      title: "HalloWelt",
      src: "/HalloWelt/index.html",
      badge: t("1st place · Claude Builders Club", "第一名 · Claude Builders Club"),
      how: t("Point and click", "点击交互"),
      panel: "bg-blue",
      art: <HalloArt />,
      name: <span className="font-display font-extrabold tracking-[-0.05em] text-white">HalloWelt</span>,
    },
    {
      id: "spectrum",
      title: "Spectrum · 光谱",
      src: "/Spectrum/index.html",
      badge: "Game Jam Munich",
      how: t("Drag to turn · scroll to zoom · tap a lens", "拖动旋转 · 滚轮缩放 · 点击透镜"),
      panel: "bg-[#030306]",
      art: <PrismArt />,
      name: (
        <span className="bg-gradient-to-r from-[#a5f3fc] via-[#5b7bff] to-[#b46cff] bg-clip-text font-display font-extrabold uppercase tracking-[0.02em] text-transparent">
          Spectrum
        </span>
      ),
    },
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
      <motion.h2 initial={{ opacity: 0, filter: "blur(12px)" }} whileInView={{ opacity: 1, filter: "blur(0px)" }} viewport={{ once: true }} transition={{ duration: 1.4, ease: EASE }} className="pt-10 font-display text-4xl font-extrabold tracking-[-0.04em] md:text-6xl">
        {t("Play", "试玩")}<span className="text-blue">.</span>
      </motion.h2>

      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {games.map((g, i) => (
          <motion.button
            key={g.id}
            layoutId={`cab-${g.id}`}
            onClick={() => { setSession((s) => s + 1); setGame(g); }}
            data-cursor="play"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 1, delay: i * 0.12, ease: EASE }}
            className={`group relative h-[72svh] min-h-[460px] cursor-pointer overflow-hidden text-left ${g.panel}`}
          >
            {g.art}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 md:p-8">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/60">{g.badge}</p>
                <h3 className="mt-2 text-5xl leading-none md:text-6xl">{g.name}</h3>
              </div>
              <PlayChip dark={g.id === "hallowelt"} />
            </div>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {game && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            data-native-cursor
            className="fixed inset-0 z-[120] flex items-center justify-center bg-black/85 backdrop-blur-sm md:p-8"
          >
            <motion.div
              layoutId={`cab-${game.id}`}
              transition={{ duration: 0.6, ease: EASE }}
              className={`flex flex-col overflow-hidden bg-[#050506] ${full ? "fixed inset-0" : "h-full w-full max-w-7xl md:h-[86vh]"}`}
            >
              <div className="flex items-center justify-between px-4 py-2.5 text-white">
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

/** Square play button that stretches open to say PLAY on hover. */
function PlayChip({ dark }: { dark: boolean }) {
  return (
    <span className={`flex h-14 shrink-0 items-center overflow-hidden ${dark ? "bg-[#050506]" : "bg-blue"} text-white`}>
      <span className="flex h-14 w-14 items-center justify-center">
        <span className="ml-1 h-0 w-0 border-y-[9px] border-l-[14px] border-y-transparent border-l-white" />
      </span>
      <span className="max-w-0 overflow-hidden whitespace-nowrap font-mono text-xs font-bold tracking-[0.2em] transition-all duration-500 ease-out group-hover:max-w-[5rem] group-hover:pr-5">
        PLAY
      </span>
    </span>
  );
}

/* ================= HalloWelt: a pixel world that talks ================= */

const GLYPHS: Record<string, string[]> = {
  H: ["1001", "1001", "1111", "1001", "1001"],
  A: ["0110", "1001", "1111", "1001", "1001"],
  L: ["1000", "1000", "1000", "1000", "1111"],
  O: ["0110", "1001", "1001", "1001", "0110"],
};

const WORDS = [
  { art: "der", w: "Baum", x: "10%", d: 0 },
  { art: "die", w: "Tür", x: "64%", d: 1.4 },
  { art: "das", w: "Haus", x: "34%", d: 2.8 },
  { art: "der", w: "Hund", x: "76%", d: 4.2 },
  { art: "die", w: "Uhr", x: "18%", d: 5.6 },
];

function HalloArt() {
  const C = 10; // pixel size in viewBox units
  return (
    <div className="absolute inset-0">
      {/* pixel grid */}
      <div className="absolute inset-0 opacity-25" style={{ backgroundImage: "radial-gradient(circle, #fff 1px, transparent 1.5px)", backgroundSize: "20px 20px" }} />
      <PixelTrail />

      {/* vocabulary drifting up */}
      {WORDS.map((v) => (
        <motion.span
          key={v.w}
          className="pointer-events-none absolute bottom-[30%] bg-white px-2 py-1 font-mono text-[12px] text-[#050506]"
          style={{ left: v.x }}
          initial={{ opacity: 0, y: 0 }}
          animate={{ opacity: [0, 1, 1, 0], y: [0, -60, -180, -240] }}
          transition={{ duration: 7, delay: v.d, repeat: Infinity, repeatDelay: 0, ease: "linear", times: [0, 0.15, 0.75, 1] }}
        >
          <b className="text-blue">{v.art}</b> {v.w}
        </motion.span>
      ))}

      <svg viewBox="0 0 400 400" className="pointer-events-none absolute left-1/2 top-[40%] w-[min(78%,440px)] -translate-x-1/2 -translate-y-1/2 overflow-visible" aria-hidden>
        {/* speech bubble, stepped like pixels */}
        <motion.g
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 260, damping: 14, delay: 0.2 }}
          style={{ originX: "90px", originY: "270px" }}
        >
          <g fill="#fff">
            <rect x="60" y="120" width="280" height="110" />
            <rect x="50" y="130" width="300" height="90" />
            <rect x="90" y="230" width="40" height="10" />
            <rect x="90" y="240" width="30" height="10" />
            <rect x="90" y="250" width="20" height="10" />
            <rect x="90" y="260" width="10" height="10" />
          </g>
          {"HALLO".split("").map((ch, li) => (
            <motion.g
              key={li}
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 0.5, delay: 1 + li * 0.1, repeat: Infinity, repeatDelay: 2.4, ease: "easeOut" }}
            >
              {GLYPHS[ch]!.flatMap((row, r) =>
                row.split("").map((bit, c) =>
                  bit === "1" ? <rect key={`${r}-${c}`} x={80 + li * 50 + c * C} y={150 + r * C} width={C} height={C} fill="var(--blue)" /> : null,
                ),
              )}
            </motion.g>
          ))}
        </motion.g>

        {/* a little NPC pacing the ground */}
        <motion.g animate={{ x: [150, 300, 150] }} transition={{ duration: 9, repeat: Infinity, ease: "linear" }}>
          <rect x="5" y="292" width="10" height="10" fill="#fff" />
          <rect x="0" y="304" width="20" height="14" fill="#fff" />
          <motion.rect x="2" y="318" width="6" fill="#fff" initial={{ height: 8 }} animate={{ height: [8, 3, 8] }} transition={{ duration: 0.4, repeat: Infinity }} />
          <motion.rect x="12" y="318" width="6" fill="#fff" initial={{ height: 3 }} animate={{ height: [3, 8, 3] }} transition={{ duration: 0.4, repeat: Infinity }} />
        </motion.g>
        <rect x="40" y="326" width="320" height="4" fill="#fff" opacity="0.5" />
      </svg>
    </div>
  );
}

/** Pixels light up under the cursor and fade, like a CRT trail. */
function PixelTrail() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const ctx = cv.getContext("2d")!;
    const S = 20;
    const cells = new Map<string, number>();
    let raf = 0;
    const fit = () => { const r = cv.getBoundingClientRect(); cv.width = r.width * devicePixelRatio; cv.height = r.height * devicePixelRatio; ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0); };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(cv);
    const draw = () => {
      const now = performance.now();
      ctx.clearRect(0, 0, cv.width, cv.height);
      for (const [k, t0] of cells) {
        const a = 1 - (now - t0) / 700;
        if (a <= 0) { cells.delete(k); continue; }
        const [x, y] = k.split(",").map(Number) as [number, number];
        ctx.fillStyle = `rgba(255,255,255,${a * 0.55})`;
        ctx.fillRect(x * S + 2, y * S + 2, S - 4, S - 4);
      }
      raf = cells.size ? requestAnimationFrame(draw) : 0;
    };
    const host = cv.parentElement!.parentElement!;
    const move = (e: PointerEvent) => {
      const r = cv.getBoundingClientRect();
      const x = Math.floor((e.clientX - r.left) / S), y = Math.floor((e.clientY - r.top) / S);
      for (const [dx, dy] of [[0, 0], [1, 0], [0, 1], [-1, 0], [0, -1]] as const) cells.set(`${x + dx},${y + dy}`, performance.now() - (dx || dy ? 250 : 0));
      if (!raf) raf = requestAnimationFrame(draw);
    };
    host.addEventListener("pointermove", move);
    return () => { host.removeEventListener("pointermove", move); ro.disconnect(); cancelAnimationFrame(raf); };
  }, []);
  return <canvas ref={ref} className="pointer-events-none absolute inset-0 h-full w-full" />;
}

/* ================= Spectrum: a prism you aim with the cursor ================= */

const BANDS = ["#e0f7ff", "#a5f3fc", "#5fd4f5", "#5b8cff", "#3d63ff", "#6a4dff", "#b46cff"];
const ENTRY = { x: 155, y: 187.5 };
const EXIT = { x: 245, y: 187.5 };

function PrismArt() {
  const raw = useMotionValue(200);
  const y = useSpring(raw, { stiffness: 80, damping: 18 });
  const idle = useRef<ReturnType<typeof animate> | null>(null);

  const startIdle = () => {
    idle.current?.stop();
    idle.current = animate(raw, [150, 290], { duration: 3.6, repeat: Infinity, repeatType: "mirror", ease: "easeInOut" });
  };
  useEffect(() => { startIdle(); return () => idle.current?.stop(); }, []);

  const beam = useTransform(y, (v) => `M-20 ${v} L${ENTRY.x} ${ENTRY.y}`);

  return (
    <div
      className="absolute inset-0"
      onPointerEnter={() => idle.current?.stop()}
      onPointerLeave={startIdle}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        raw.set(90 + ((e.clientY - r.top) / r.height) * 240);
      }}
    >
      {/* stars */}
      <div className="absolute inset-0 opacity-40" style={{ backgroundImage: "radial-gradient(circle, rgba(255,255,255,.5) 0.6px, transparent 1px)", backgroundSize: "28px 28px" }} />
      <svg viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden>
        <defs>
          <filter id="glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="7" /></filter>
          <linearGradient id="glass" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#fff" stopOpacity="0.14" />
            <stop offset="1" stopColor="#fff" stopOpacity="0.02" />
          </linearGradient>
        </defs>

        {/* glow layer */}
        <g filter="url(#glow)" opacity="0.9">
          <motion.path d={beam} stroke="#fff" strokeWidth="6" />
          {BANDS.map((c, k) => <Band key={k} y={y} k={k} color={c} />)}
        </g>
        {/* crisp layer */}
        <motion.path d={beam} stroke="#fff" strokeWidth="2.5" />
        <g style={{ mixBlendMode: "screen" }}>
          {BANDS.map((c, k) => <Band key={k} y={y} k={k} color={c} />)}
        </g>
        <line x1={ENTRY.x} y1={ENTRY.y} x2={EXIT.x} y2={EXIT.y} stroke="#fff" strokeOpacity="0.55" strokeWidth="2" />

        {/* the prism */}
        <motion.path
          d="M200 108 L292 267 L108 267 Z"
          fill="url(#glass)"
          stroke="#fff"
          strokeWidth="2.5"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.6, ease: EASE }}
        />
        <motion.path d="M200 108 L292 267 L108 267 Z" fill="none" stroke="#a5f3fc" strokeWidth="1" animate={{ opacity: [0.1, 0.6, 0.1] }} transition={{ duration: 3, repeat: Infinity }} />
      </svg>
    </div>
  );
}

/** One colour of the fanned-out light; its angle follows the incoming beam. */
function Band({ y, k, color }: { y: MotionValue<number>; k: number; color: string }) {
  const d = useTransform(y, (v) => {
    const bend = (v - 200) * -0.55 + 30;
    const w = 13;
    const a = EXIT.y + bend + (k - BANDS.length / 2) * w * 2.2;
    return `M${EXIT.x} ${EXIT.y} L440 ${a} L440 ${a + w * 2.2} Z`;
  });
  return <motion.path d={d} fill={color} opacity={0.85} />;
}
