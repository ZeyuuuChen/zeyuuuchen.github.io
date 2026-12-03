import { useEffect, useRef, useState } from "react";
import type { ReactNode, RefObject } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { Page } from "../components/Shell";
import { CONTACT } from "../data/content";
import { useLanguage } from "../contexts/LanguageContext";

const EASE = [0.22, 1, 0.36, 1] as const;
const BLUE = "var(--blue)";

/**
 * The cover: a collage rather than a centred stack.
 * Giant name bleeding off the bottom, a tilted photo, and hand-drawn stickers
 * you can drag around; tap a sticker to enter its section.
 */
export function Home() {
  const { t } = useLanguage();
  const area = useRef<HTMLElement>(null);

  // The collage leans a little towards the cursor, in two depths.
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const px = useSpring(mx, { stiffness: 60, damping: 20 });
  const py = useSpring(my, { stiffness: 60, damping: 20 });
  const farX = useTransform(px, (v) => v * 22);
  const farY = useTransform(py, (v) => v * 14);
  const nearX = useTransform(px, (v) => v * -12);
  const nearY = useTransform(py, (v) => v * -8);

  return (
    <Page>
      <section
        ref={area}
        onMouseMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          mx.set((e.clientX - r.left) / r.width - 0.5);
          my.set((e.clientY - r.top) / r.height - 0.5);
        }}
        className="relative h-[100svh] min-h-[620px] overflow-hidden"
      >
        {/* ---------- meta, top-left ---------- */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 1 }}
          className="pad absolute left-0 top-5 z-20 flex flex-col gap-1"
        >
          <span className="label text-[var(--fg)]">Zeyu Chen — Vol. 2026</span>
          <Clock />
        </motion.div>

        {/* ---------- bio + index ---------- */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 1, ease: EASE }}
          className="pad absolute left-0 top-[15%] z-20 max-w-[31rem] md:top-[21%]"
        >
          <p className="label">{t("PhD researcher · TU Munich", "博士研究生 · 慕尼黑工业大学")}</p>
          <p className="mt-3 text-[16px] font-light leading-relaxed md:text-[19px]">
            {t("I study how machines ", "我研究机器如何")}
            <Scribble>{t("see in 3D", "看见三维世界")}</Scribble>
            {t(
              ", how generative models learn, and how AI can help people learn. Between papers I build things in 48 hours and walk around with a camera.",
              "、生成模型如何学习，以及 AI 如何帮助人学习。论文之外，我在 48 小时里做产品，也带着相机四处走走。",
            )}
          </p>
          <nav className="mt-6 flex items-baseline gap-6">
            <Link to="/academic" className="ul font-serif text-xl">{t("Academic", "学术")}</Link>
            <Link to="/lab" className="ul font-mono text-[12px] font-bold uppercase tracking-[0.16em]">{t("Lab", "创造")}</Link>
            <Link to="/life" className="ul font-serif text-xl italic">{t("Life", "生活")}</Link>
          </nav>
          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-1">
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
          </div>
        </motion.div>

        {/* ---------- photo (near layer) ---------- */}
        <motion.div style={{ x: nearX, y: nearY }} className="absolute right-[7%] top-[49%] z-20 md:right-[9%] md:top-[19%] lg:right-[15%]">
          <motion.div
            drag
            dragConstraints={area}
            dragElastic={0.15}
            whileDrag={{ scale: 1.04, rotate: 0, cursor: "grabbing" }}
            initial={{ opacity: 0, y: 60, rotate: 0 }}
            animate={{ opacity: 1, y: 0, rotate: 5 }}
            transition={{ delay: 0.55, duration: 1.2, ease: EASE }}
            className="relative w-[clamp(118px,17vw,270px)] cursor-grab"
          >
            <img
              src="/Photo.jpg"
              alt="Zeyu Chen"
              draggable={false}
              className="aspect-[3/4] w-full object-cover grayscale shadow-[0_30px_60px_-25px_rgba(0,0,0,0.45)]"
            />
            {/* tape */}
            <span className="absolute -top-3 left-1/2 h-6 w-16 -translate-x-1/2 -rotate-3 bg-[color-mix(in_srgb,var(--blue)_22%,transparent)]" />
            <div className="pointer-events-none absolute -left-36 bottom-10 hidden md:block">
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2.4 }}
                className="block -rotate-6 font-hand text-[26px] leading-none text-blue"
              >
                {t("hi, that's me", "嗨，这是我")}
              </motion.span>
              <svg viewBox="0 0 120 60" className="ml-10 mt-1 w-24 overflow-visible" aria-hidden>
                <DrawPath d="M6 6 C 22 34, 60 50, 108 40 M 96 30 L 110 40 L 96 50" delay={2.1} width={2.6} />
              </svg>
            </div>
          </motion.div>
        </motion.div>

        {/* ---------- stickers (far layer) ---------- */}
        <motion.div style={{ x: farX, y: farY }} className="pointer-events-none absolute inset-0 z-30">
          <Sticker area={area} to="/academic" label={t("research →", "学术 →")} className="left-[6%] top-[57%] md:left-[44%] md:top-[11%]" rotate={-8} delay={1.3}>
            <SphereDoodle />
          </Sticker>
          <Sticker area={area} to="/lab" label={t("the lab", "创造")} className="left-[8%] top-[74%] md:left-auto md:right-[3%] md:top-[50%]" rotate={10} delay={1.5}>
            <BoltDoodle />
          </Sticker>
          <Sticker area={area} to="/life" label={t("life, on film", "生活与胶片")} className="left-[36%] top-[66%] md:left-[45%] md:top-[47%]" rotate={-4} delay={1.7}>
            <CameraDoodle />
          </Sticker>
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.8 }}
            className="absolute left-[56%] top-[9%] hidden -rotate-3 font-hand text-xl text-mute md:block"
          >
            {t("(drag us around)", "（拖拖看）")}
          </motion.span>
          <svg viewBox="0 0 40 40" className="absolute left-[33%] top-[8%] hidden w-7 md:block" aria-hidden>
            <DrawPath d="M20 3 L 23 16 L 37 20 L 23 24 L 20 37 L 17 24 L 3 20 L 17 16 Z" delay={2.6} width={2.2} />
          </svg>
        </motion.div>

        {/* ---------- giant name, bleeding off the bottom ---------- */}
        <h1 className="absolute inset-x-0 bottom-0 z-10 flex translate-y-[3%] select-none justify-center whitespace-nowrap font-display text-[clamp(4.2rem,18.5vw,22rem)] leading-[0.8] tracking-[-0.06em]">
          {"Zeyu Chen".split("").map((ch, i) =>
            ch === " " ? (
              <span key={i} className="inline-block w-[0.2em]" />
            ) : (
              <motion.span
                key={i}
                initial={{ y: "70%", opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.15 + i * 0.05, duration: 1.1, ease: EASE }}
                className="inline-block cursor-default font-extrabold transition-[font-weight,color] duration-500 ease-out hover:font-extralight hover:text-blue"
              >
                {ch}
              </motion.span>
            ),
          )}
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.9, type: "spring", stiffness: 300, damping: 12 }}
            className="inline-block font-extrabold text-blue"
          >
            .
          </motion.span>
        </h1>
      </section>
    </Page>
  );
}

/* ---------- pieces ---------- */

/** A draggable, gently floating doodle. A tap (not a drag) opens its section. */
function Sticker({
  area, to, label, className, rotate, delay, children,
}: {
  area: RefObject<HTMLElement | null>;
  to: string;
  label: string;
  className: string;
  rotate: number;
  delay: number;
  children: ReactNode;
}) {
  const navigate = useNavigate();
  const dragged = useRef(false);
  return (
    <motion.div
      drag
      dragConstraints={area}
      dragElastic={0.2}
      onDragStart={() => { dragged.current = true; }}
      onDragEnd={() => { window.setTimeout(() => { dragged.current = false; }, 60); }}
      onTap={() => { if (!dragged.current) navigate(to); }}
      whileHover={{ scale: 1.08, rotate: rotate * 0.3 }}
      whileDrag={{ scale: 1.12, cursor: "grabbing" }}
      initial={{ opacity: 0, scale: 0.5, rotate }}
      animate={{ opacity: 1, scale: 1, rotate }}
      transition={{ delay, type: "spring", stiffness: 220, damping: 13 }}
      role="link"
      tabIndex={0}
      aria-label={label}
      onKeyDown={(e) => { if (e.key === "Enter") navigate(to); }}
      className={`pointer-events-auto absolute flex cursor-grab touch-none flex-col items-center outline-none ${className}`}
    >
      <motion.div
        animate={{ y: [0, -7, 0] }}
        transition={{ duration: 2.6 + delay, repeat: Infinity, ease: "easeInOut" }}
        className="h-[clamp(72px,8.5vw,124px)] w-[clamp(72px,8.5vw,124px)]"
      >
        {children}
      </motion.div>
      <span className="-mt-1 whitespace-nowrap font-hand text-xl text-blue md:text-2xl">{label}</span>
    </motion.div>
  );
}

/** A stroke that draws itself in. */
function DrawPath({ d, delay = 0, width = 3 }: { d: string; delay?: number; width?: number }) {
  return (
    <motion.path
      d={d}
      fill="none"
      stroke={BLUE}
      strokeWidth={width}
      strokeLinecap="round"
      strokeLinejoin="round"
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ delay, duration: 1.1, ease: "easeInOut" }}
    />
  );
}

function SphereDoodle() {
  return (
    <svg viewBox="0 0 120 120" className="h-full w-full overflow-visible" aria-hidden>
      <DrawPath d="M60 18 C 86 16, 104 38, 102 61 C 101 86, 81 104, 58 102 C 34 101, 16 82, 18 58 C 20 35, 38 19, 63 18" delay={1.4} />
      <DrawPath d="M60 18 C 43 36, 42 84, 58 102" delay={1.7} width={2.2} />
      <DrawPath d="M61 18 C 78 37, 78 83, 59 101" delay={1.8} width={2.2} />
      <DrawPath d="M18 58 C 40 70, 80 71, 102 60" delay={1.9} width={2.2} />
      <DrawPath d="M6 76 C 26 50, 96 38, 115 46 C 124 52, 98 72, 70 81 C 40 90, 2 92, 6 76" delay={2.0} width={2.4} />
      <DrawPath d="M104 8 L 107 18 L 117 21 L 107 24 L 104 34 L 101 24 L 91 21 L 101 18 Z" delay={2.3} width={2} />
    </svg>
  );
}

function BoltDoodle() {
  return (
    <svg viewBox="0 0 120 120" className="h-full w-full overflow-visible" aria-hidden>
      <DrawPath d="M68 8 L 34 64 L 58 63 L 44 112 L 90 48 L 63 49 L 79 9 Z" delay={1.6} />
      <DrawPath d="M98 22 L 108 12" delay={2.1} width={2.4} />
      <DrawPath d="M102 40 L 116 38" delay={2.2} width={2.4} />
      <DrawPath d="M22 30 L 10 20" delay={2.3} width={2.4} />
      <DrawPath d="M18 86 C 10 90, 8 98, 14 102" delay={2.4} width={2.4} />
    </svg>
  );
}

function CameraDoodle() {
  return (
    <svg viewBox="0 0 120 120" className="h-full w-full overflow-visible" aria-hidden>
      <DrawPath d="M14 42 C 13 35, 18 32, 25 33 L 40 32 L 47 21 L 74 22 L 80 32 L 97 33 C 104 32, 107 37, 106 43 L 106 88 C 107 95, 102 97, 95 96 L 24 97 C 17 97, 13 93, 14 86 Z" delay={1.8} />
      <DrawPath d="M60 44 C 74 43, 83 54, 82 65 C 82 77, 72 85, 59 84 C 46 84, 37 75, 38 63 C 39 52, 48 44, 62 44" delay={2.2} />
      <DrawPath d="M60 55 C 66 55, 70 59, 70 65" delay={2.5} width={2.2} />
      <DrawPath d="M89 43 L 97 43" delay={2.6} width={2.4} />
    </svg>
  );
}

/** Words with a hand-drawn blue underline. */
function Scribble({ children }: { children: ReactNode }) {
  return (
    <span className="relative inline-block whitespace-nowrap">
      {children}
      <svg viewBox="0 0 200 20" preserveAspectRatio="none" className="pointer-events-none absolute -bottom-2 left-0 h-3 w-full overflow-visible" aria-hidden>
        <DrawPath d="M2 12 C 50 4, 120 4, 198 10 M 20 17 C 80 12, 140 13, 180 16" delay={1.6} width={2.5} />
      </svg>
    </span>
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
