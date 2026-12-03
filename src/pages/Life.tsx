import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import type { MotionValue } from "motion/react";
import type { ReactNode } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { Page } from "../components/Shell";
import { CONTACT, FILMS, PHOTOS } from "../data/content";
import { useLanguage } from "../contexts/LanguageContext";

const EASE = [0.22, 1, 0.36, 1] as const;
const frameNo = (i: number) => `${String(i + 1).padStart(2, "0")}${i % 2 ? "A" : ""}`;

export function Life() {
  const { t } = useLanguage();
  const [photo, setPhoto] = useState<number | null>(null);
  const [film, setFilm] = useState<(typeof FILMS)[number] | null>(null);

  return (
    <Page>
      <OpeningTitles />

      {/* ---------- Programme: both films play, muted, on loop ---------- */}
      <section className="pad py-24 md:py-36">
        <Heading kicker={t("Programme", "放映单")} title={t("Screenings", "放映")} />
        <div className="mt-16 grid gap-14 md:grid-cols-2 md:gap-8">
          {FILMS.map((f, i) => (
            <motion.article
              key={f.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 1.2, delay: i * 0.15, ease: EASE }}
            >
              <button onClick={() => setFilm(f)} className="group relative block aspect-video w-full cursor-pointer overflow-hidden bg-black" aria-label={`${f.title} — watch with sound`}>
                <LoopingFilm id={f.id} />
                <span className="absolute inset-0 flex items-end justify-between bg-gradient-to-t from-black/60 via-transparent to-transparent p-4 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                  <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#ebe7df]">{t("Watch with sound", "开声观看")} ▶</span>
                </span>
              </button>
              <div className="mt-6 flex items-baseline gap-5">
                <span className="label">No. {String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="font-serif text-4xl italic leading-none md:text-5xl">{f.title}</h3>
                  <p className="label mt-3">{f.zh} · {t("Travel film", "旅行影像")} · {t("dir.", "导演")} Zeyu Chen</p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* ---------- Contact sheet ---------- */}
      <ContactSheet onOpen={setPhoto} />

      {/* ---------- Quote ---------- */}
      <section className="pad flex min-h-[70svh] items-center justify-center py-24 text-center">
        <motion.blockquote initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 2 }} className="max-w-3xl">
          <p className="font-serif text-4xl italic leading-tight md:text-6xl">“If your pictures aren’t good enough, you’re not close enough.”</p>
          <footer className="label mt-8">Robert Capa</footer>
        </motion.blockquote>
      </section>

      <Credits />

      <PhotoProjector index={photo} onClose={() => setPhoto(null)} onIndex={setPhoto} />
      <FilmProjector film={film} onClose={() => setFilm(null)} />
    </Page>
  );
}

/** Muted, looping YouTube embed that only loads once it is near the screen. */
function LoopingFilm({ id }: { id: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e?.isIntersecting) setNear(true); }, { rootMargin: "300px" });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  const params = `autoplay=1&mute=1&loop=1&playlist=${id}&controls=0&modestbranding=1&playsinline=1&rel=0&iv_load_policy=3&disablekb=1`;
  return (
    <div ref={ref} className="pointer-events-none absolute inset-0">
      <img src={`https://img.youtube.com/vi/${id}/maxresdefault.jpg`} alt="" referrerPolicy="no-referrer" className="absolute inset-0 h-full w-full object-cover" />
      {near && (
        <iframe
          className="absolute inset-0 h-full w-full scale-[1.16]"
          src={`https://www.youtube-nocookie.com/embed/${id}?${params}`}
          title="preview"
          allow="autoplay; encrypted-media; picture-in-picture"
          tabIndex={-1}
        />
      )}
    </div>
  );
}

function Heading({ kicker, title }: { kicker: string; title: string }) {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 1.2, ease: EASE }} className="text-center">
      <p className="label">{kicker}</p>
      <h2 className="mt-4 font-serif text-6xl leading-none md:text-8xl">{title}</h2>
    </motion.div>
  );
}

/* ---------- Opening titles: letterboxed, Ken Burns, timecode ---------- */

function OpeningTitles() {
  const { t } = useLanguage();
  const hero = PHOTOS[3] ?? PHOTOS[0]!;
  return (
    <section className="relative flex h-[100svh] min-h-[560px] flex-col">
      {/* top bar of the letterbox */}
      <div className="flex flex-1 items-end justify-center pb-5 pt-16">
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6, duration: 1.5 }} className="label tracking-[0.4em]">
          {t("Zeyu Chen presents", "Zeyu Chen 出品")}
        </motion.p>
      </div>

      <motion.div
        initial={{ clipPath: "inset(50% 0 50% 0)" }}
        animate={{ clipPath: "inset(0% 0 0% 0)" }}
        transition={{ duration: 1.6, ease: [0.76, 0, 0.24, 1], delay: 0.2 }}
        className="flicker relative mx-auto aspect-[2.39/1] w-full max-w-[1600px] overflow-hidden bg-black"
      >
        <motion.img
          src={hero}
          alt=""
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover grayscale"
          initial={{ scale: 1.15 }}
          animate={{ scale: 1.0 }}
          transition={{ duration: 14, ease: "linear" }}
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(0,0,0,0.55))]" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-[#ebe7df]">
          <motion.h1
            initial={{ opacity: 0, letterSpacing: "0.3em" }}
            animate={{ opacity: 1, letterSpacing: "0em" }}
            transition={{ delay: 1.2, duration: 2.2, ease: EASE }}
            className="font-serif text-[clamp(4rem,12vw,11rem)] italic leading-none"
          >
            {t("Wandering", "漫游")}
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.2, duration: 1.5 }} className="mt-4 font-mono text-[11px] uppercase tracking-[0.35em] text-[#ebe7df]/80">
            {t("Photographs & films", "摄影与影像")}
          </motion.p>
        </div>
        <Timecode />
        <span className="absolute right-4 top-3 font-mono text-[10px] uppercase tracking-[0.2em] text-[#ebe7df]/70">2.39 : 1</span>
      </motion.div>

      {/* bottom bar of the letterbox */}
      <div className="flex flex-1 flex-col items-center justify-start gap-5 pt-6">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.6, duration: 1.5 }}>
          <Laurel text={t("Official selection", "官方入选")} sub={t("Life · 03", "生活 · 03")} />
        </motion.div>
      </div>
    </section>
  );
}

function Timecode() {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const t0 = performance.now();
    let raf = 0;
    const tick = () => {
      const s = (performance.now() - t0) / 1000;
      const f = Math.floor((s % 1) * 24);
      const pad = (n: number) => String(n).padStart(2, "0");
      if (ref.current) ref.current.textContent = `${pad(Math.floor(s / 3600))}:${pad(Math.floor(s / 60) % 60)}:${pad(Math.floor(s) % 60)}:${pad(f)}`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);
  return (
    <span className="absolute left-4 top-3 flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-[#ebe7df]/70">
      <span className="h-1.5 w-1.5 bg-blue" />
      <span ref={ref}>00:00:00:00</span>
    </span>
  );
}

function Laurel({ text, sub }: { text: string; sub: string }) {
  const leaves = (flip: boolean) => (
    <svg viewBox="0 0 40 90" className="h-16 w-7" style={{ transform: flip ? "scaleX(-1)" : undefined }} aria-hidden>
      <path d="M30 86 C 12 70, 8 40, 22 6" fill="none" stroke="currentColor" strokeWidth="1" />
      {Array.from({ length: 8 }, (_, i) => {
        const y = 78 - i * 9.5;
        const x = 22 - Math.sin((i / 8) * Math.PI) * 9 + (i > 5 ? 3 : 0);
        return <ellipse key={i} cx={x - 6} cy={y} rx="6.5" ry="2.4" transform={`rotate(-35 ${x - 6} ${y})`} fill="currentColor" opacity={0.85} />;
      })}
    </svg>
  );
  return (
    <div className="flex items-center gap-3 text-[var(--fg)]">
      {leaves(false)}
      <div className="text-center">
        <p className="font-serif text-xl italic leading-tight">{text}</p>
        <p className="label mt-1">{sub}</p>
      </div>
      {leaves(true)}
    </div>
  );
}

/* ---------- Contact sheet: three strips drifting in opposite directions ---------- */

function ContactSheet({ onOpen }: { onOpen: (i: number) => void }) {
  const { t } = useLanguage();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const per = Math.ceil(PHOTOS.length / 3);
  const strips = [0, 1, 2].map((s) => PHOTOS.slice(s * per, s * per + per).map((src, k) => ({ src, i: s * per + k })));

  return (
    <section ref={ref} className="overflow-hidden py-24 md:py-36">
      <div className="pad">
        <Heading kicker={t("Contact sheet", "印样")} title={t("Photographs", "照片")} />
        <p className="label mt-6 text-center">{t("Pick a frame", "挑一格")} · {PHOTOS.length} {t("frames", "格")}</p>
      </div>
      <div className="mt-14 flex flex-col gap-6">
        {strips.map((row, r) => (
          <DriftStrip key={r} progress={scrollYProgress} reverse={r % 2 === 1}>
            <Strip frames={row} onOpen={onOpen} roll={r + 1} />
          </DriftStrip>
        ))}
      </div>
    </section>
  );
}

/** Slides a strip across its whole length while the section scrolls past, alternating direction. */
function DriftStrip({ progress, reverse, children }: { progress: MotionValue<number>; reverse: boolean; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [dist, setDist] = useState(0);
  useEffect(() => {
    const measure = () => { if (ref.current) setDist(Math.max(0, ref.current.scrollWidth - window.innerWidth)); };
    measure();
    const ro = new ResizeObserver(measure);
    if (ref.current) ro.observe(ref.current);
    window.addEventListener("resize", measure);
    return () => { ro.disconnect(); window.removeEventListener("resize", measure); };
  }, []);
  const x = useTransform(progress, [0.2, 0.8], reverse ? [-dist, 0] : [0, -dist], { clamp: true });
  return (
    <motion.div ref={ref} style={{ x }} className="flex w-max">
      {children}
    </motion.div>
  );
}

function Strip({ frames, onOpen, roll }: { frames: { src: string; i: number }[]; onOpen: (i: number) => void; roll: number }) {
  // Sprocket holes as a repeating pattern, so they run the full length whatever the frame widths.
  const holes = (
    <div
      className="h-5"
      style={{
        backgroundImage: "linear-gradient(to right, var(--bg) 0 12px, transparent 12px 22px)",
        backgroundSize: "22px 8px",
        backgroundRepeat: "repeat-x",
        backgroundPosition: "6px center",
      }}
    />
  );
  return (
    <div className="bg-[#1a1a18] text-[#ebe7df]">
      {holes}
      <div className="flex gap-3 px-3">
        {frames.map(({ src, i }) => (
          <div key={src} className="shrink-0">
            <button onClick={() => onOpen(i)} className="group relative block h-[30vh] cursor-zoom-in overflow-hidden bg-black md:h-[40vh]">
              <img src={src} alt={`Frame ${frameNo(i)}`} loading="lazy" referrerPolicy="no-referrer" className="h-full w-auto max-w-none transition-transform duration-700 group-hover:scale-[1.02]" />
              <GreasePencil />
            </button>
            <div className="flex justify-between gap-6 py-1 font-mono text-[9px] uppercase tracking-[0.2em] text-[#ebe7df]/60">
              <span>▸ {frameNo(i)}</span>
              <span>ZC 400 · R{roll}</span>
            </div>
          </div>
        ))}
      </div>
      {holes}
    </div>
  );
}

/** Hand-drawn blue circle, like a picked frame on a contact sheet. */
function GreasePencil() {
  return (
    <svg viewBox="0 0 300 200" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 h-full w-full">
      <path
        d="M40 104 C 38 40, 150 18, 238 34 C 290 46, 286 150, 214 172 C 140 192, 44 178, 34 118 C 30 92, 60 66, 98 56"
        fill="none"
        stroke="var(--blue)"
        strokeWidth="5"
        strokeLinecap="round"
        pathLength={1}
        className="[stroke-dasharray:1] [stroke-dashoffset:1] transition-[stroke-dashoffset] duration-700 ease-out group-hover:[stroke-dashoffset:0]"
      />
    </svg>
  );
}

/* ---------- Projectors (lightboxes) ---------- */

function PhotoProjector({ index, onClose, onIndex }: { index: number | null; onClose: () => void; onIndex: (i: number) => void }) {
  const n = PHOTOS.length;
  const go = useCallback((d: number) => { if (index !== null) onIndex((index + d + n) % n); }, [index, n, onIndex]);
  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [index, go, onClose]);

  return (
    <AnimatePresence>
      {index !== null && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }} className="fixed inset-0 z-[120] flex flex-col bg-black text-[#ebe7df]" onClick={onClose}>
          <div className="flex h-14 items-center justify-between px-5 font-mono text-[11px] uppercase tracking-[0.2em]">
            <span><span className="text-blue">●</span> Frame {frameNo(index)} / {String(n).padStart(2, "0")}</span>
            <button onClick={onClose} className="cursor-pointer opacity-70 hover:opacity-100" aria-label="Close"><X className="h-5 w-5" /></button>
          </div>
          <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 md:px-20">
            <AnimatePresence mode="wait">
              <motion.img
                key={index}
                src={PHOTOS[index]}
                alt=""
                referrerPolicy="no-referrer"
                initial={{ opacity: 0, filter: "brightness(2.2) blur(6px)" }}
                animate={{ opacity: 1, filter: "brightness(1) blur(0px)" }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6 }}
                className="max-h-full max-w-full object-contain"
                onClick={(e) => e.stopPropagation()}
              />
            </AnimatePresence>
            <button onClick={(e) => { e.stopPropagation(); go(-1); }} className="absolute left-2 top-1/2 -translate-y-1/2 cursor-pointer p-3 opacity-60 hover:opacity-100 md:left-6" aria-label="Previous"><ChevronLeft className="h-7 w-7" /></button>
            <button onClick={(e) => { e.stopPropagation(); go(1); }} className="absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer p-3 opacity-60 hover:opacity-100 md:right-6" aria-label="Next"><ChevronRight className="h-7 w-7" /></button>
          </div>
          <div className="h-14 px-5 pt-4 text-center font-mono text-[10px] uppercase tracking-[0.25em] opacity-50">← → · esc</div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function FilmProjector({ film, onClose }: { film: (typeof FILMS)[number] | null; onClose: () => void }) {
  const { t } = useLanguage();
  const [rolling, setRolling] = useState(true);
  useEffect(() => {
    if (!film) return;
    setRolling(true);
    const id = window.setTimeout(() => setRolling(false), 1800);
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { window.clearTimeout(id); window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [film, onClose]);

  return (
    <AnimatePresence>
      {film && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.6 }} className="fixed inset-0 z-[120] flex flex-col items-center justify-center bg-black px-4 text-[#ebe7df]" onClick={onClose}>
          <button onClick={onClose} className="absolute right-5 top-4 cursor-pointer opacity-70 hover:opacity-100" aria-label="Close"><X className="h-5 w-5" /></button>
          <div className="relative aspect-video w-full max-w-6xl" onClick={(e) => e.stopPropagation()}>
            <AnimatePresence>
              {rolling && (
                <motion.div key="card" exit={{ opacity: 0 }} transition={{ duration: 0.6 }} className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-black">
                  <p className="font-mono text-[11px] uppercase tracking-[0.35em] opacity-60">{t("Now screening", "正在放映")}</p>
                  <p className="mt-4 font-serif text-5xl italic md:text-7xl">{film.title}</p>
                  <Countdown />
                </motion.div>
              )}
            </AnimatePresence>
            {!rolling && <iframe className="h-full w-full" src={`https://www.youtube.com/embed/${film.id}?autoplay=1`} title={film.title} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />}
          </div>
          <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.25em] opacity-50">{film.zh} · esc</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/** Old-cinema leader countdown: a sweeping hand over a number. */
function Countdown() {
  const [n, setN] = useState(3);
  useEffect(() => {
    const id = window.setInterval(() => setN((x) => Math.max(1, x - 1)), 550);
    return () => window.clearInterval(id);
  }, []);
  return (
    <div className="relative mt-8 flex h-20 w-20 items-center justify-center">
      <svg viewBox="0 0 100 100" className="absolute inset-0">
        <circle cx="50" cy="50" r="46" fill="none" stroke="currentColor" strokeOpacity="0.3" />
        <motion.line x1="50" y1="50" x2="50" y2="4" stroke="var(--blue)" strokeWidth="2" style={{ originX: "50px", originY: "50px" }} animate={{ rotate: 360 }} transition={{ duration: 0.55, repeat: Infinity, ease: "linear" }} />
      </svg>
      <span className="font-serif text-4xl">{n}</span>
    </div>
  );
}

/* ---------- End credits ---------- */

function Credits() {
  const { t } = useLanguage();
  const rows: [string, React.ReactNode][] = [
    [t("Directed by", "导演"), "Zeyu Chen"],
    [t("Photography", "摄影"), "Zeyu Chen"],
    [t("Edited by", "剪辑"), "Zeyu Chen"],
    [t("Score", "配乐"), <span key="s">Ryuichi Sakamoto — <i>Merry Christmas Mr. Lawrence</i> <ScoreButton /></span>],
    [t("Instagram", "Instagram"), <a key="i" href={CONTACT.instagram} target="_blank" rel="noopener noreferrer" className="ul">@zeyu.photos</a>],
    [t("Unsplash", "Unsplash"), <a key="u" href={CONTACT.unsplash} target="_blank" rel="noopener noreferrer" className="ul">@zeyuchen</a>],
    [t("YouTube", "YouTube"), <a key="y" href={CONTACT.youtube} target="_blank" rel="noopener noreferrer" className="ul">@ZeyuuuuChen</a>],
  ];
  return (
    <section className="pad py-28 md:py-40">
      <div className="mx-auto max-w-3xl">
        {rows.map(([role, name], i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-5% 0px" }}
            transition={{ duration: 1.2, delay: i * 0.08, ease: EASE }}
            className="grid grid-cols-2 items-baseline gap-6 py-3"
          >
            <span className="label text-right">{role}</span>
            <span className="font-serif text-2xl md:text-3xl">{name}</span>
          </motion.div>
        ))}
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 2, delay: 0.6 }} className="mt-24 text-center">
          <p className="font-serif text-7xl italic md:text-9xl">Fin<span className="text-blue">.</span></p>
          <div className="mt-10 flex justify-center gap-8">
            <Link to="/" className="label ul">{t("Back to start", "回到开头")}</Link>
            <Link to="/academic" className="label ul">01 {t("Academic", "学术")} →</Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function ScoreButton() {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const h = (e: Event) => setOn((e as CustomEvent<boolean>).detail);
    window.addEventListener("score:state", h);
    return () => window.removeEventListener("score:state", h);
  }, []);
  return (
    <button onClick={() => window.dispatchEvent(new Event("score:toggle"))} className="label ml-2 cursor-pointer align-middle text-blue">
      {on ? "■ stop" : "▶ play"}
    </button>
  );
}
