import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Play, X } from "lucide-react";
import { PageTransition } from "../components/PageTransition";
import { PageHead } from "../components/ui";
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
      <section className="page-pad flex flex-col gap-6 py-8">
        <PageHead
          index="03"
          label={t("Portfolio", "作品集")}
          title={t("Portfolio", "作品集")}
          lead={t("Photography and film. Places, light and the people in between.", "摄影与影像：地点、光线，以及其间的人。")}
          right={
            <div className="flex flex-col items-end gap-1.5">
              {channels.map((c) => (
                <a key={c.name} href={c.url} target="_blank" rel="noopener noreferrer" className="t-label t-accent link-line font-bold">
                  {c.name} {c.handle} ↗
                </a>
              ))}
            </div>
          }
        />

        {/* Film strip + count */}
        <div className="grid gap-3 border-y border-[var(--color-line)] py-4 sm:grid-cols-[1fr_1fr_auto] sm:items-stretch">
          {videos.map((v) => (
            <button key={v.id} onClick={() => setActiveVideo(v.id)} className="group flex cursor-pointer items-center gap-4 text-left">
              <span className="relative block aspect-video w-40 shrink-0 overflow-hidden bg-[var(--accent)]">
                <img src={`https://img.youtube.com/vi/${v.id}/maxresdefault.jpg`} alt={v.title} referrerPolicy="no-referrer" className="zoom-img h-full w-full object-cover" />
                <span className="absolute inset-0 flex items-center justify-center bg-black/25 transition-colors group-hover:bg-black/10">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--accent)] text-white"><Play className="ml-0.5 h-3.5 w-3.5" fill="currentColor" /></span>
                </span>
              </span>
              <span>
                <span className="t-label t-accent block font-bold">{v.title}</span>
                <span className="t-h3 mt-1 block">{t("Watch on YouTube", "在 YouTube 观看")}</span>
              </span>
            </button>
          ))}
          <div className="flex items-center sm:justify-end">
            <div className="text-right">
              <div className="t-h1 t-accent">{String(displayImages.length).padStart(2, "0")}</div>
              <div className="t-label">{t("photographs", "张照片")}</div>
            </div>
          </div>
        </div>

        {/* Photographs */}
        <div id="content" className="columns-2 gap-2 md:columns-3 md:gap-3 xl:columns-4">
          {displayImages.map((src, i) => (
            <motion.button
              key={src}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-5% 0px" }}
              transition={{ duration: 0.7, delay: (i % 4) * 0.06, ease: [0.22, 1, 0.36, 1] }}
              onClick={() => setSelectedImage(src)}
              className="group mb-2 block w-full cursor-zoom-in overflow-hidden break-inside-avoid md:mb-3"
            >
              <img src={src} alt={`Photograph ${i + 1}`} loading="lazy" referrerPolicy="no-referrer" className="zoom-img h-auto w-full object-cover" />
            </motion.button>
          ))}
        </div>
        <p className="t-label text-center">“If your pictures aren't good enough, you're not close enough.” — Robert Capa</p>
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
