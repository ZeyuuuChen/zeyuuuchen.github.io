import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useMotionTemplate, useMotionValue, useScroll, useSpring, useTransform } from "motion/react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { Page } from "../components/Shell";
import { CONTACT, FILMS, PHOTOS } from "../data/content";
import { useLanguage } from "../contexts/LanguageContext";

const EASE = [0.22, 1, 0.36, 1] as const;

/** Life: a quiet gallery. One photo to open, two films, then the photographs as they are. */
export function Life() {
  const { t } = useLanguage();
  const [photo, setPhoto] = useState<number | null>(null);
  const [film, setFilm] = useState<(typeof FILMS)[number] | null>(null);

  return (
    <Page>
      <Opening />

      {/* ---------- Films: both play, muted, on loop ---------- */}
      <section className="pad py-24 md:py-32">
        <Heading>{t("Films", "影像")}</Heading>
        <div className="mt-12 grid gap-12 md:grid-cols-2 md:gap-6">
          {FILMS.map((f, i) => (
            <motion.article
              key={f.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 1.1, delay: i * 0.12, ease: EASE }}
            >
              <button onClick={() => setFilm(f)} className="group relative block aspect-video w-full cursor-pointer overflow-hidden bg-black" aria-label={f.title}>
                <LoopingFilm id={f.id} />
                <span className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center bg-[#ebe7df] opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                  <span className="ml-0.5 h-0 w-0 border-y-[6px] border-l-[10px] border-y-transparent border-l-black" />
                </span>
              </button>
              <h3 className="mt-5 font-serif text-3xl italic leading-none md:text-4xl">{t(f.title, f.zh)}</h3>
            </motion.article>
          ))}
        </div>
      </section>

      {/* ---------- Photographs: whole frames, nothing on top ---------- */}
      <section className="pad pb-24 pt-8 md:pb-32">
        <Heading>{t("Photographs", "照片")}</Heading>
        <div className="group/gal mt-12 columns-1 gap-4 sm:columns-2 md:gap-6 lg:columns-3">
          {PHOTOS.map((src, i) => (
            <motion.button
              key={src}
              onClick={() => setPhoto(i)}
              initial={{ opacity: 0, y: 24, filter: "blur(14px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, margin: "-5% 0px" }}
              transition={{ duration: 1.4, ease: EASE }}
              className="group/item mb-4 block w-full cursor-zoom-in break-inside-avoid md:mb-6"
            >
              <img
                src={src}
                alt=""
                loading="lazy"
                referrerPolicy="no-referrer"
                className="block h-auto w-full transition-[filter,opacity] duration-700 ease-out group-hover/gal:opacity-50 group-hover/gal:blur-[1.5px] group-hover/item:opacity-100! group-hover/item:blur-none!"
              />
            </motion.button>
          ))}
        </div>
      </section>

      {/* ---------- Quote ---------- */}
      <section className="pad flex min-h-[60svh] items-center justify-center py-24 text-center">
        <motion.blockquote initial={{ opacity: 0, filter: "blur(14px)", letterSpacing: "0.04em" }} whileInView={{ opacity: 1, filter: "blur(0px)", letterSpacing: "0em" }} viewport={{ once: true, margin: "-15% 0px" }} transition={{ duration: 2.4, ease: EASE }} className="max-w-3xl">
          <p className="font-serif text-4xl italic leading-tight md:text-6xl">“If your pictures aren’t good enough, you’re not close enough.”</p>
          <footer className="label mt-8">Robert Capa</footer>
        </motion.blockquote>
      </section>

      <End />

      <PhotoViewer index={photo} onClose={() => setPhoto(null)} onIndex={setPhoto} />
      <FilmViewer film={film} onClose={() => setFilm(null)} />
    </Page>
  );
}

function Heading({ children }: { children: string }) {
  return (
    <motion.h2
      initial={{ opacity: 0, y: 20, filter: "blur(12px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true }}
      transition={{ duration: 1.1, ease: EASE }}
      className="font-serif text-6xl leading-none md:text-8xl"
    >
      {children}
    </motion.h2>
  );
}

/* ---------- Opening: one full-bleed photo and a title ---------- */

function Opening() {
  const { t } = useLanguage();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  // The lone walker on the Istanbul waterfront, at full width.
  const pick = PHOTOS.find((u) => u.includes("1773136349808")) ?? PHOTOS[0]!;
  const hero = pick.replace(/w=\d+/, "w=2400");

  // Depth of field: a sharp band (where the walker stands) inside a soft frame.
  // On desktop the band drifts towards the cursor, like pulling focus.
  const focus = useMotionValue(62);
  const f = useSpring(focus, { stiffness: 35, damping: 18 });
  const a1 = useTransform(f, (v) => v - 30);
  const a2 = useTransform(f, (v) => v - 10);
  const a3 = useTransform(f, (v) => v + 10);
  const a4 = useTransform(f, (v) => v + 30);
  const mask = useMotionTemplate`linear-gradient(to bottom, #000 0%, #000 ${a1}%, transparent ${a2}%, transparent ${a3}%, #000 ${a4}%, #000 100%)`;

  return (
    <section
      ref={ref}
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        focus.set(Math.min(85, Math.max(25, ((e.clientY - r.top) / r.height) * 100)));
      }}
      onMouseLeave={() => focus.set(62)}
      className="relative h-[100svh] min-h-[520px] overflow-hidden bg-black"
    >
      {/* sharp layer: racks into focus on arrival */}
      <motion.img
        src={hero}
        alt=""
        referrerPolicy="no-referrer"
        style={{ y }}
        initial={{ scale: 1.12, opacity: 0, filter: "blur(22px)" }}
        animate={{ scale: 1, opacity: 1, filter: "blur(0px)" }}
        transition={{ duration: 2.8, ease: EASE }}
        className="absolute inset-0 h-full w-full object-cover object-[28%_50%]"
      />
      {/* soft layer: the out-of-focus foreground and sky */}
      <motion.img
        src={hero}
        alt=""
        aria-hidden
        referrerPolicy="no-referrer"
        style={{ y, WebkitMaskImage: mask, maskImage: mask }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 2 }}
        className="absolute inset-0 h-full w-full scale-[1.04] object-cover object-[28%_50%] blur-[9px]"
      />
      {/* haze: a slow, breathing veil of light */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 mix-blend-screen"
        style={{ background: "radial-gradient(ellipse at 70% 18%, rgba(255,250,240,0.32), transparent 55%), radial-gradient(ellipse at 10% 90%, rgba(120,150,255,0.16), transparent 60%)" }}
        animate={{ opacity: [0.55, 1, 0.55] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/60 to-transparent" />

      {/* title with a soft halation behind the crisp letters */}
      <motion.div
        initial={{ opacity: 0, y: 30, filter: "blur(16px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        transition={{ delay: 0.9, duration: 2, ease: EASE }}
        className="pad absolute bottom-10 left-0 md:bottom-14"
      >
        <span aria-hidden className="pointer-events-none absolute inset-0 pad font-serif text-[clamp(4rem,12vw,11rem)] italic leading-none text-[#fff6e8] opacity-60 blur-[18px]">
          {t("Wandering", "漫游")}
        </span>
        <h1 className="relative font-serif text-[clamp(4rem,12vw,11rem)] italic leading-none text-[#ebe7df]">
          {t("Wandering", "漫游")}
        </h1>
      </motion.div>
    </section>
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

/* ---------- Viewers ---------- */

function PhotoViewer({ index, onClose, onIndex }: { index: number | null; onClose: () => void; onIndex: (i: number) => void }) {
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
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }} className="fixed inset-0 z-[120] flex items-center justify-center bg-black/95 text-[#ebe7df]" onClick={onClose}>
          <AnimatePresence mode="wait">
            <motion.img
              key={index}
              src={PHOTOS[index]}
              alt=""
              referrerPolicy="no-referrer"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
              className="max-h-[90svh] max-w-[90vw] object-contain"
              onClick={(e) => e.stopPropagation()}
            />
          </AnimatePresence>
          <button onClick={onClose} className="absolute right-5 top-5 cursor-pointer opacity-60 hover:opacity-100" aria-label="Close"><X className="h-5 w-5" /></button>
          <button onClick={(e) => { e.stopPropagation(); go(-1); }} className="absolute left-2 top-1/2 -translate-y-1/2 cursor-pointer p-3 opacity-50 hover:opacity-100 md:left-6" aria-label="Previous"><ChevronLeft className="h-7 w-7" /></button>
          <button onClick={(e) => { e.stopPropagation(); go(1); }} className="absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer p-3 opacity-50 hover:opacity-100 md:right-6" aria-label="Next"><ChevronRight className="h-7 w-7" /></button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function FilmViewer({ film, onClose }: { film: (typeof FILMS)[number] | null; onClose: () => void }) {
  useEffect(() => {
    if (!film) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [film, onClose]);

  return (
    <AnimatePresence>
      {film && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }} className="fixed inset-0 z-[120] flex items-center justify-center bg-black px-4 text-[#ebe7df]" onClick={onClose}>
          <button onClick={onClose} className="absolute right-5 top-5 cursor-pointer opacity-60 hover:opacity-100" aria-label="Close"><X className="h-5 w-5" /></button>
          <div className="aspect-video w-full max-w-6xl" onClick={(e) => e.stopPropagation()}>
            <iframe className="h-full w-full" src={`https://www.youtube.com/embed/${film.id}?autoplay=1`} title={film.title} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ---------- End ---------- */

function End() {
  const { t } = useLanguage();
  return (
    <section className="pad pb-28 pt-10 text-center md:pb-36">
      <motion.div initial={{ opacity: 0, filter: "blur(16px)" }} whileInView={{ opacity: 1, filter: "blur(0px)" }} viewport={{ once: true }} transition={{ duration: 2.4, ease: EASE }} className="relative inline-block">
        <span aria-hidden className="pointer-events-none absolute inset-0 font-serif text-7xl italic text-[#fff6e8] opacity-40 blur-[14px] md:text-9xl">Fin.</span>
        <p className="relative font-serif text-7xl italic md:text-9xl">Fin<span className="text-blue">.</span></p>
      </motion.div>
      <div className="mt-10 flex flex-wrap justify-center gap-x-8 gap-y-2">
        <a href={CONTACT.instagram} target="_blank" rel="noopener noreferrer" className="label ul">Instagram</a>
        <a href={CONTACT.unsplash} target="_blank" rel="noopener noreferrer" className="label ul">Unsplash</a>
        <a href={CONTACT.youtube} target="_blank" rel="noopener noreferrer" className="label ul">YouTube</a>
        <ScoreButton />
        <Link to="/" className="label ul">{t("Back to start", "回到开头")}</Link>
      </div>
    </section>
  );
}

/** Play or stop the site's score (Sakamoto), shared with the top bar. */
function ScoreButton() {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const h = (e: Event) => setOn((e as CustomEvent<boolean>).detail);
    window.addEventListener("score:state", h);
    return () => window.removeEventListener("score:state", h);
  }, []);
  return (
    <button onClick={() => window.dispatchEvent(new Event("score:toggle"))} className="label ul cursor-pointer text-blue">
      {on ? "■ Sakamoto" : "▶ Sakamoto"}
    </button>
  );
}
