import { useEffect, useRef, useState } from "react";
import type { ReactNode, RefObject } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { Page } from "../components/Shell";
import { CONTACT } from "../data/content";
import { useLanguage } from "../contexts/LanguageContext";
import { PlaneEgg } from "../components/PlaneEgg";

const EASE = [0.22, 1, 0.36, 1] as const;

type Door = "/academic" | "/lab" | "/life";

/**
 * The cover: a collage. Giant name bleeding off the bottom, a tilted photo,
 * and three hand-drawn stickers that are the ways in. The intro's verbs
 * point at the same three places: hover one and its sticker lights up.
 */
export function Home() {
  const { t } = useLanguage();
  const area = useRef<HTMLElement>(null);
  const [hot, setHot] = useState<Door | null>(null);

  // The collage leans a little towards the cursor, in two depths.
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const px = useSpring(mx, { stiffness: 60, damping: 20 });
  const py = useSpring(my, { stiffness: 60, damping: 20 });
  const farX = useTransform(px, (v) => v * 22);
  const farY = useTransform(py, (v) => v * 14);
  const nearX = useTransform(px, (v) => v * -12);
  const nearY = useTransform(py, (v) => v * -8);

  const verb = (to: Door, word: string, n: string) => (
    <Verb to={to} n={n} hot={hot === to} onHot={setHot}>{word}</Verb>
  );

  return (
    <Page>
      <section
        ref={area}
        onMouseMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          mx.set((e.clientX - r.left) / r.width - 0.5);
          my.set((e.clientY - r.top) / r.height - 0.5);
        }}
        className="relative h-[100svh] min-h-[640px] overflow-hidden"
      >
        {/* ---------- blue haze: two soft pools of light, drifting slowly ---------- */}
        <motion.div aria-hidden style={{ x: farX, y: farY }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4, duration: 2.4 }} className="pointer-events-none absolute inset-0 z-0">
          <motion.div
            className="absolute right-[-18vmax] top-[-22vmax] h-[80vmax] w-[80vmax] will-change-transform"
            style={{ background: "radial-gradient(closest-side, color-mix(in srgb, var(--blue) 13%, transparent) 0%, color-mix(in srgb, var(--blue) 6%, transparent) 45%, color-mix(in srgb, var(--blue) 2%, transparent) 70%, transparent 100%)" }}
            animate={{ opacity: [0.75, 1, 0.75], x: ["0%", "-6%", "0%"], y: ["0%", "5%", "0%"] }}
            transition={{ opacity: { duration: 12, repeat: Infinity, ease: "easeInOut" }, x: { duration: 30, repeat: Infinity, ease: "easeInOut" }, y: { duration: 24, repeat: Infinity, ease: "easeInOut" } }}
          />
          <motion.div
            className="absolute bottom-[-30vmax] left-[-20vmax] h-[70vmax] w-[70vmax] will-change-transform"
            style={{ background: "radial-gradient(closest-side, color-mix(in srgb, var(--blue) 9%, transparent) 0%, color-mix(in srgb, var(--blue) 4%, transparent) 50%, transparent 100%)" }}
            animate={{ opacity: [0.6, 1, 0.6], x: ["0%", "8%", "0%"] }}
            transition={{ opacity: { duration: 14, repeat: Infinity, ease: "easeInOut" }, x: { duration: 34, repeat: Infinity, ease: "easeInOut" } }}
          />
        </motion.div>

        {/* ---------- meta ---------- */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 1 }}
          data-egg
          className="pad absolute left-0 top-6 z-20 flex flex-col gap-1 md:flex-row md:gap-5"
        >
          <span className="label text-[var(--fg)]">{t("PhD researcher · TU Munich", "博士研究生 · 慕尼黑工业大学")}</span>
          <Clock />
        </motion.div>

        {/* ---------- intro: three verbs, three ways in ---------- */}
        <motion.div
          initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ delay: 0.9, duration: 1.4, ease: EASE }}
          data-egg
          className="pad absolute left-0 top-[21%] z-20 max-w-[33rem] md:top-[20%]"
        >
          <p className="-rotate-2 font-hand text-[22px] leading-none text-blue md:text-[26px]">
            {t("three things about me —", "关于我的三件事：")}
          </p>
          <ul className="mt-4 space-y-2.5 text-pretty text-[17px] font-light leading-[1.5] md:mt-5 md:space-y-3 md:text-[21px]">
            <li>
              {t("I ", "我")}
              {verb("/academic", t("research", "研究"), "01")}
              {t(" how AI sees\u00a0— lately, through vision\u2011language\u00a0models.", " AI 如何看懂世界，最近在做视觉语言模型。")}
            </li>
            <li>
              {t("I ", "我爱 ")}
              {verb("/lab", "hack", "02")}
              {t(" odd ideas into real things, often in 48\u00a0hours.", "，把新奇的点子在 48\u00a0小时里变成真东西。")}
            </li>
            <li>
              {t("I ", "我背着包、带着相机")}
              {verb("/life", t("wander", "漫游"), "03")}
              {t(" the world with a backpack and a\u00a0camera.", "世界。")}
            </li>
          </ul>
          <div className="mt-6 flex flex-wrap gap-x-5 gap-y-1">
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
        <motion.div style={{ x: nearX, y: nearY }} className="absolute right-[6%] top-[8%] z-20 md:right-[9%] md:top-[19%] lg:right-[15%]">
          <motion.div
            drag
            dragConstraints={area}
            dragElastic={0.15}
            whileDrag={{ scale: 1.04, rotate: 0 }}
            data-cursor="drag"
            initial={{ opacity: 0, y: 60, rotate: 0, filter: "blur(16px)" }}
            animate={{ opacity: 1, y: 0, rotate: 5, filter: "blur(0px)" }}
            transition={{ delay: 0.55, duration: 1.2, ease: EASE, filter: { delay: 0.55, duration: 2.2, ease: EASE } }}
            className="relative w-[clamp(86px,17vw,270px)] cursor-grab"
          >
            <img
              src="/Photo.jpg"
              alt="Zeyu Chen"
              draggable={false}
              className="aspect-[3/4] w-full object-cover grayscale shadow-[0_30px_60px_-25px_rgba(0,0,0,0.45)]"
            />
            <span className="absolute -top-3 left-1/2 h-5 w-12 -translate-x-1/2 -rotate-3 bg-[color-mix(in_srgb,var(--blue)_22%,transparent)] md:h-6 md:w-16" />
            <div data-egg className="pointer-events-none absolute -left-36 bottom-10 hidden lg:block">
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2.4 }}
                className="block -rotate-6 font-hand text-[26px] leading-none text-blue"
              >
                {t("hi, that's me", "嗨，这是我")}
              </motion.span>
              <svg viewBox="0 0 120 60" className="ml-10 mt-1 w-24 overflow-visible text-blue" aria-hidden>
                <DrawPath d="M6 6 C 22 34, 60 50, 108 40 M 96 30 L 110 40 L 96 50" delay={2.1} width={2.6} />
              </svg>
            </div>
          </motion.div>
        </motion.div>

        {/* ---------- stickers: the three ways in (far layer) ---------- */}
        <motion.div style={{ x: farX, y: farY }} className="pointer-events-none absolute inset-0 z-30">
          <Sticker area={area} to="/academic" n="01" name={t("Academic", "学术")} face="font-serif text-[26px] md:text-[32px]" hot={hot === "/academic"} onHot={setHot}
            className="left-[4%] top-[53%] md:left-[44%] md:top-[9%]" rotate={-8} delay={1.3}>
            <SphereDoodle />
          </Sticker>
          <Sticker area={area} to="/lab" n="02" name={t("Lab", "创造")} face="font-mono text-[18px] font-bold uppercase tracking-[0.14em] md:text-[22px]" hot={hot === "/lab"} onHot={setHot}
            className="left-[62%] top-[57%] md:left-auto md:right-[3%] md:top-[50%]" rotate={10} delay={1.5}>
            <BoltDoodle />
          </Sticker>
          <Sticker area={area} to="/life" n="03" name={t("Life", "生活")} face="font-serif text-[26px] italic md:text-[32px]" hot={hot === "/life"} onHot={setHot}
            className="left-[32%] top-[67%] md:left-[43%] md:top-[46%]" rotate={-4} delay={1.7}>
            <CameraDoodle />
          </Sticker>
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.8 }}
            data-egg
            className="absolute left-[57%] top-[8%] hidden -rotate-3 font-hand text-xl text-mute md:block"
          >
            {t("(click us — or drag us around)", "（点我们进入，也可以拖着玩）")}
          </motion.span>
          <svg data-egg viewBox="0 0 40 40" className="absolute left-[33%] top-[9%] hidden w-7 text-blue md:block" aria-hidden>
            <DrawPath d="M20 3 L 23 16 L 37 20 L 23 24 L 20 37 L 17 24 L 3 20 L 17 16 Z" delay={2.6} width={2.2} />
          </svg>
        </motion.div>

        {/* ---------- giant name, bleeding off the bottom ---------- */}
        <h1 className="absolute inset-x-0 bottom-0 z-10 flex translate-y-[4%] select-none items-baseline justify-center whitespace-nowrap font-display text-[clamp(3.6rem,16.5vw,20rem)] leading-[0.8] tracking-[-0.06em]">
          <Letters text="ZEYU" delay={0.15} />
          <span className="inline-block w-[0.2em]" />
          <Letters text="CHEN" delay={0.4} />
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.9, type: "spring", stiffness: 300, damping: 12 }}
            data-cursor="fly"
            onClick={(e) => window.dispatchEvent(new CustomEvent("egg:plane", { detail: e.currentTarget.getBoundingClientRect().toJSON() }))}
            className="inline-block font-extrabold text-blue"
          >
            .
          </motion.span>
        </h1>
      </section>
      <PlaneEgg />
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
          initial={{ y: "70%", opacity: 0, filter: "blur(18px)" }}
          animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
          transition={{ delay: delay + i * 0.06, duration: 1.1, ease: EASE }}
          data-egg
          className="inline-block cursor-default font-extrabold transition-[font-weight,color] duration-500 ease-out hover:font-extralight hover:text-blue"
        >
          {ch}
        </motion.span>
      ))}
    </span>
  );
}

/** A verb in the intro that is also a way in: numbered, underlined by hand. */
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

/**
 * A draggable, floating doodle that is also a door. It nudges now and then to
 * say "click me"; on hover (or when its verb is hovered) a blue marker swipes
 * behind its name. A tap that isn't a drag opens the section.
 */
function Sticker({
  area, to, n, name, face, hot, onHot, className, rotate, delay, children,
}: {
  area: RefObject<HTMLElement | null>;
  to: Door;
  n: string;
  name: string;
  face: string;
  hot: boolean;
  onHot: (d: Door | null) => void;
  className: string;
  rotate: number;
  delay: number;
  children: ReactNode;
}) {
  const navigate = useNavigate();
  const dragged = useRef(false);
  const idx = Number(n) - 1;
  return (
    <motion.div
      drag
      dragConstraints={area}
      dragElastic={0.2}
      onDragStart={() => { dragged.current = true; }}
      onDragEnd={() => { window.setTimeout(() => { dragged.current = false; }, 60); }}
      onTap={() => { if (!dragged.current) navigate(to); }}
      onHoverStart={() => onHot(to)}
      onHoverEnd={() => onHot(null)}
      whileDrag={{ scale: 1.1, cursor: "grabbing" }}
      initial={{ opacity: 0, scale: 0.5, rotate, filter: "blur(10px)" }}
      animate={{ opacity: 1, scale: hot ? 1.1 : 1, rotate: hot ? rotate * 0.3 : rotate, filter: "blur(0px)" }}
      transition={{ delay: hot ? 0 : delay, type: "spring", stiffness: 260, damping: 14, filter: { delay, duration: 1.2, ease: EASE } }}
      role="link"
      data-cursor="open"
      tabIndex={0}
      aria-label={name}
      onKeyDown={(e) => { if (e.key === "Enter") navigate(to); }}
      onFocus={() => onHot(to)}
      onBlur={() => onHot(null)}
      className={`pointer-events-auto absolute flex cursor-pointer touch-none flex-col items-center outline-none ${className}`}
    >
      <motion.div
        animate={{ y: [0, -7, 0], rotate: [0, 0, -12, 10, -6, 0] }}
        transition={{
          y: { duration: 2.6 + delay, repeat: Infinity, ease: "easeInOut" },
          rotate: { duration: 0.9, delay: 3 + idx * 0.5, repeat: Infinity, repeatDelay: 5, ease: "easeInOut" },
        }}
        className="h-[clamp(70px,8.5vw,124px)] w-[clamp(70px,8.5vw,124px)] text-blue"
      >
        {children}
      </motion.div>
      <span className="relative mt-1 inline-flex items-baseline gap-1.5 px-2 py-0.5">
        <span className={`absolute inset-0 origin-left bg-blue transition-transform duration-500 ease-out ${hot ? "scale-x-100" : "scale-x-0"}`} />
        <span className={`relative font-mono text-[10px] font-bold transition-colors duration-300 ${hot ? "text-white/80" : "text-blue"}`}>{n}</span>
        <span className={`relative whitespace-nowrap leading-none transition-colors duration-300 ${face} ${hot ? "text-white" : ""}`}>
          {name}<span className={`inline-block transition-all duration-500 ${hot ? "ml-1.5 opacity-100" : "ml-0 w-0 opacity-0"}`}>→</span>
        </span>
      </span>
    </motion.div>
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
