import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { Page } from "../components/Shell";
import type { Tone } from "../components/Shell";
import { CONTACT } from "../data/content";
import { useLanguage } from "../contexts/LanguageContext";

type Door = "/academic" | "/lab" | "/life";
const EASE = [0.22, 1, 0.36, 1] as const;

export function Home() {
  const { t } = useLanguage();
  const [preview, setPreview] = useState<Door | null>(null);
  const tone: Tone = preview === "/lab" ? "dark" : preview === "/life" ? "film" : "light";

  const doors: { to: Door; n: string; name: string; note: string; font: string }[] = [
    { to: "/academic", n: "01", name: t("Academic", "学术"), note: t("Papers & research", "论文与研究"), font: "font-serif text-[2rem] leading-none md:text-[2.5rem]" },
    { to: "/lab", n: "02", name: t("Lab", "创造"), note: t("Hackathons & creative builds", "黑客松与创意项目"), font: "font-mono text-[1.35rem] font-bold uppercase tracking-[0.18em] leading-none md:text-[1.6rem]" },
    { to: "/life", n: "03", name: t("Life", "生活"), note: t("Photography & film", "摄影与影像"), font: "font-serif italic text-[2rem] leading-none md:text-[2.5rem]" },
  ];

  return (
    <Page>
      <section
        data-tone={tone}
        className={`relative flex min-h-[100svh] flex-col overflow-hidden bg-[var(--bg)] text-[var(--fg)] transition-colors duration-700 ${preview === "/life" ? "grain" : ""}`}
      >
        <Backdrop preview={preview} />

        {/* Centre column */}
        <div className="relative z-10 mx-auto flex w-full max-w-3xl flex-1 flex-col items-center justify-center px-6 pb-10 pt-24 text-center">
          <Portrait />

          <h1 className="mt-10 font-display text-[clamp(3rem,7.5vw,6rem)] font-bold leading-[0.95] tracking-[-0.05em]">
            {"Zeyu Chen".split("").map((ch, i) => (
              <motion.span
                key={i}
                className="inline-block"
                initial={{ opacity: 0, y: "0.5em" }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + i * 0.04, duration: 0.9, ease: EASE }}
              >
                {ch === " " ? " " : ch}
              </motion.span>
            ))}
            <motion.span className="text-blue inline-block" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 1.0, type: "spring", stiffness: 400, damping: 14 }}>
              .
            </motion.span>
          </h1>

          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.0, duration: 1 }} className="label mt-5">
            {t("PhD researcher · Technical University of Munich", "博士研究生 · 慕尼黑工业大学")}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.15, duration: 1, ease: EASE }}
            className="mt-6 max-w-[34rem] text-[17px] font-light leading-relaxed text-mute"
          >
            {t(
              "I study how machines see and rebuild the world in 3D, how generative models learn, and how AI can help people learn. Between papers I build things in 48 hours and walk around with a camera.",
              "我研究机器如何以三维方式看见并重建世界、生成模型如何学习，以及 AI 如何帮助人学习。论文之外，我在 48 小时里做产品，也带着相机四处走走。"
            )}
          </motion.p>

          {/* Doors */}
          <motion.nav
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.4, duration: 1 }}
            className="mt-14 grid w-full grid-cols-1 border-y border-line sm:grid-cols-3 sm:divide-x sm:divide-[var(--line)]"
            onMouseLeave={() => setPreview(null)}
          >
            {doors.map((d) => (
              <Link
                key={d.to}
                to={d.to}
                onMouseEnter={() => setPreview(d.to)}
                onFocus={() => setPreview(d.to)}
                className="group relative flex flex-col items-center gap-3 px-4 py-7"
              >
                <Glyph kind={d.to} active={preview === d.to} />
                <span className="label text-blue">{d.n}</span>
                <span className={`${d.font} transition-transform duration-500 group-hover:-translate-y-0.5`}>{d.name}</span>
                <span className="label">{d.note}</span>
                <span className="absolute bottom-0 left-1/2 h-[2px] w-0 -translate-x-1/2 bg-blue transition-all duration-500 group-hover:w-full" />
              </Link>
            ))}
          </motion.nav>
        </div>

        {/* Bottom rail */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.8 }} className="pad relative z-10 flex flex-wrap items-center justify-between gap-3 pb-6">
          <Clock />
          <div className="flex gap-6">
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
      </section>
    </Page>
  );
}

/* Portrait with a blue orbit that draws itself, then keeps a dot circling. */
function Portrait() {
  return (
    <div className="relative h-40 w-40 md:h-44 md:w-44">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2, duration: 1.2, ease: EASE }}
        className="absolute inset-3 overflow-hidden rounded-full bg-soft"
      >
        <img src="/Photo.jpg" alt="Zeyu Chen" className="h-full w-full object-cover grayscale" />
      </motion.div>
      <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full -rotate-90">
        <motion.circle
          cx="100" cy="100" r="97" fill="none" stroke="var(--blue)" strokeWidth="1"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.3, duration: 1.6, ease: EASE }}
        />
      </svg>
      <motion.div
        className="absolute inset-0"
        initial={{ rotate: 0, opacity: 0 }}
        animate={{ rotate: 360, opacity: 1 }}
        transition={{ rotate: { duration: 14, repeat: Infinity, ease: "linear", delay: 1.9 }, opacity: { delay: 1.9 } }}
      >
        <span className="absolute left-1/2 top-0 h-2.5 w-2.5 -translate-x-1/2 -translate-y-[3px] rounded-full bg-blue" />
      </motion.div>
    </div>
  );
}

/* Tiny line drawings that hint at each section. */
function Glyph({ kind, active }: { kind: Door; active: boolean }) {
  const stroke = active ? "var(--blue)" : "var(--mute)";
  const common = { fill: "none", stroke, strokeWidth: 1.2, style: { transition: "stroke .4s" } };
  return (
    <svg viewBox="0 0 48 32" className="h-8 w-12" aria-hidden>
      {kind === "/academic" && (
        <motion.g animate={active ? { rotate: 360 } : { rotate: 0 }} transition={{ duration: 6, repeat: active ? Infinity : 0, ease: "linear" }} style={{ originX: "24px", originY: "16px" }}>
          <circle cx="24" cy="16" r="13" {...common} />
          <ellipse cx="24" cy="16" rx="13" ry="5" {...common} />
          <ellipse cx="24" cy="16" rx="5" ry="13" {...common} />
        </motion.g>
      )}
      {kind === "/lab" &&
        [0, 1, 2, 3, 4].map((x) =>
          [0, 1, 2].map((y) => (
            <motion.rect
              key={`${x}-${y}`}
              x={8 + x * 7} y={6 + y * 8} width="4" height="4"
              fill={stroke}
              animate={active ? { opacity: [0.2, 1, 0.2] } : { opacity: 0.6 }}
              transition={{ duration: 1.2, repeat: active ? Infinity : 0, delay: (x + y) * 0.1 }}
            />
          )),
        )}
      {kind === "/life" && (
        <g>
          <rect x="6" y="4" width="36" height="24" rx="1" {...common} />
          {[0, 1, 2, 3, 4].map((i) => (
            <g key={i}>
              <rect x={9 + i * 7} y="6" width="3" height="2" fill={stroke} />
              <rect x={9 + i * 7} y="24" width="3" height="2" fill={stroke} />
            </g>
          ))}
          <motion.circle cx="24" cy="16" r="5" {...common} animate={active ? { r: [3, 6, 3] } : { r: 5 }} transition={{ duration: 2, repeat: active ? Infinity : 0 }} />
        </g>
      )}
    </svg>
  );
}

/* Background preview of the section the cursor is pointing at. */
function Backdrop({ preview }: { preview: Door | null }) {
  return (
    <div className="pointer-events-none absolute inset-0">
      {/* Academic: fine blue graph paper */}
      <motion.div
        className="absolute inset-0"
        initial={false}
        animate={{ opacity: preview === "/academic" ? 1 : 0 }}
        transition={{ duration: 0.7 }}
        style={{
          backgroundImage:
            "linear-gradient(to right, color-mix(in srgb, var(--blue) 10%, transparent) 1px, transparent 1px), linear-gradient(to bottom, color-mix(in srgb, var(--blue) 10%, transparent) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
          maskImage: "radial-gradient(ellipse at center, black 30%, transparent 75%)",
        }}
      />
      {/* Lab: blue dot matrix */}
      <motion.div
        className="absolute inset-0"
        initial={false}
        animate={{ opacity: preview === "/lab" ? 1 : 0 }}
        transition={{ duration: 0.7 }}
        style={{
          backgroundImage: "radial-gradient(circle, color-mix(in srgb, var(--blue) 55%, transparent) 1px, transparent 1.5px)",
          backgroundSize: "22px 22px",
          maskImage: "radial-gradient(ellipse at center, black 20%, transparent 70%)",
        }}
      />
      {/* Life: letterbox bars slide in */}
      <AnimatePresence>
        {preview === "/life" && (
          <>
            <motion.div key="top" className="absolute inset-x-0 top-0 h-[9vh] bg-black" initial={{ y: "-100%" }} animate={{ y: 0 }} exit={{ y: "-100%" }} transition={{ duration: 0.6, ease: EASE }} />
            <motion.div key="bot" className="absolute inset-x-0 bottom-0 h-[9vh] bg-black" initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }} transition={{ duration: 0.6, ease: EASE }} />
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

function Clock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000 * 15);
    return () => window.clearInterval(id);
  }, []);
  const time = now.toLocaleTimeString("en-GB", { timeZone: "Europe/Berlin", hour: "2-digit", minute: "2-digit" });
  return (
    <span className="label flex items-center gap-2">
      <span className="relative flex h-1.5 w-1.5">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue opacity-60" />
        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-blue" />
      </span>
      Munich · {time}
    </span>
  );
}
