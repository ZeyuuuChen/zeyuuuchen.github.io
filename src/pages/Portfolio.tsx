import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight, Play, X } from "lucide-react";
import { PageTransition } from "../components/PageTransition";
import { Hero, Reveal } from "../components/ui";
import { useLanguage } from "../contexts/LanguageContext";

const imageModules = import.meta.glob('/public/figs/portfolio/*.{png,jpg,JPG,jpeg,webp,gif}', { eager: true });
const portfolioImages = Object.keys(imageModules).map(key => key.replace('/public', ''));

const unsplashImages = [
  "https://images.unsplash.com/photo-1757520245420-e97d90bf668a?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://images.unsplash.com/photo-1757520161565-824bd49e0819?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://images.unsplash.com/photo-1757520420440-510e246a90ca?q=80&w=1326&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://images.unsplash.com/photo-1773136355391-930bb6c7478d?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://images.unsplash.com/photo-1773136349808-f3b6cad32fa8?q=80&w=1742&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://images.unsplash.com/photo-1773136355378-d47465b57199?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://images.unsplash.com/photo-1773136355390-3dfcd8029969?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://images.unsplash.com/photo-1773136355378-228c4e4f3d16?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://images.unsplash.com/photo-1773136355386-9d3a4fe29f8a?q=80&w=1746&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://images.unsplash.com/photo-1773136355382-e27d8cc9ae22?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://images.unsplash.com/photo-1757520471103-f9d2b8c3d753?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://images.unsplash.com/photo-1773136355576-c5c4a5ef7a41?q=80&w=1376&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
];

const displayImages = [...portfolioImages, ...unsplashImages];

export function Portfolio() {
  const { t } = useLanguage();
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [activeVideo, setActiveVideo] = useState<string | null>(null);

  const videos = [
    { id: "k92QMANTZnE", title: t("Film 01", "影像 01") },
    { id: "dq3Xsb2gOJw", title: t("Film 02", "影像 02") },
  ];

  const channels = [
    { name: "YouTube", handle: "@ZeyuuuuChen", url: "https://www.youtube.com/@ZeyuuuuChen" },
    { name: "Instagram", handle: "@zeyu.photos", url: "https://www.instagram.com/zeyu.photos/" },
    { name: "Unsplash", handle: "@zeyuchen", url: "https://unsplash.com/@zeyuchen" },
  ];

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setSelectedImage(null); setActiveVideo(null); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <PageTransition>
      <Hero
        index="03"
        label={t("Portfolio", "作品集")}
        title={t("Portfolio", "作品集")}
        lead={t("Photography and film. Places, light and the people in between.", "摄影与影像：地点、光线，以及其间的人。")}
        aside={<span className="t-label">{displayImages.length} {t("photographs", "张照片")}</span>}
      >
        <div className="flex flex-wrap gap-x-8 gap-y-2">
          {channels.map((c) => (
            <a key={c.name} href={c.url} target="_blank" rel="noopener noreferrer" className="t-label t-label-ink link-line">
              {c.name} {c.handle} ↗
            </a>
          ))}
        </div>
      </Hero>

      {/* Photographs */}
      <section id="content" className="page-pad border-t border-[var(--color-line)] py-16 md:py-24">
        <Reveal>
          <div className="mb-10 flex items-end justify-between md:mb-14">
            <h2 className="t-h1">{t("Photographs", "摄影")}</h2>
            <span className="t-label hidden md:block">“If your pictures aren't good enough, you're not close enough.” — Robert Capa</span>
          </div>
        </Reveal>
        <div className="columns-1 gap-3 sm:columns-2 lg:columns-3 md:gap-4">
          {displayImages.map((src, i) => (
            <motion.button
              key={src}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-5% 0px" }}
              transition={{ duration: 0.8, delay: (i % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
              onClick={() => setSelectedImage(src)}
              className="group mb-3 block w-full cursor-zoom-in overflow-hidden break-inside-avoid md:mb-4"
            >
              <img
                src={src}
                alt={`Photograph ${i + 1}`}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="mono-img h-auto w-full object-cover group-hover:scale-[1.03]"
              />
            </motion.button>
          ))}
        </div>
      </section>

      {/* Film */}
      <section className="page-pad border-t border-[var(--color-line)] py-16 md:py-24">
        <Reveal>
          <div className="mb-10 flex items-end justify-between md:mb-14">
            <h2 className="t-h1">{t("Film", "影像")}</h2>
            <a href="https://www.youtube.com/@ZeyuuuuChen" target="_blank" rel="noopener noreferrer" className="t-label t-label-ink link-line inline-flex items-center gap-1">
              YouTube <ArrowUpRight className="h-3 w-3" />
            </a>
          </div>
        </Reveal>
        <div className="grid gap-4 md:grid-cols-2 md:gap-6">
          {videos.map((v, i) => (
            <Reveal key={v.id} delay={i * 0.08}>
              <button onClick={() => setActiveVideo(v.id)} className="group block w-full cursor-pointer text-left">
                <div className="relative aspect-video overflow-hidden bg-[var(--color-soft)]">
                  <img
                    src={`https://img.youtube.com/vi/${v.id}/maxresdefault.jpg`}
                    alt={v.title}
                    referrerPolicy="no-referrer"
                    className="mono-img h-full w-full object-cover group-hover:scale-[1.03]"
                  />
                  <span className="absolute inset-0 flex items-center justify-center">
                    <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[var(--color-bg)] text-[var(--color-ink)] transition-transform duration-500 group-hover:scale-110">
                      <Play className="ml-0.5 h-5 w-5" fill="currentColor" />
                    </span>
                  </span>
                </div>
                <p className="t-label mt-4">{v.title}</p>
              </button>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {(selectedImage || activeVideo) && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => { setSelectedImage(null); setActiveVideo(null); }}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-[var(--color-bg)]/95 p-4 backdrop-blur-md md:p-12"
          >
            <button
              aria-label="Close"
              className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full text-[var(--color-ink)] cursor-pointer"
              onClick={() => { setSelectedImage(null); setActiveVideo(null); }}
            >
              <X className="h-6 w-6" />
            </button>
            {selectedImage && (
              <motion.img
                initial={{ scale: 0.96, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                src={selectedImage}
                alt="Enlarged"
                referrerPolicy="no-referrer"
                className="max-h-full max-w-full object-contain"
                onClick={(e) => e.stopPropagation()}
              />
            )}
            {activeVideo && (
              <div className="aspect-video w-full max-w-6xl bg-black" onClick={(e) => e.stopPropagation()}>
                <iframe
                  className="h-full w-full"
                  src={`https://www.youtube.com/embed/${activeVideo}?autoplay=1`}
                  title="Video"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </PageTransition>
  );
}
