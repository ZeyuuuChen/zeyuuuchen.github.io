import { motion } from "motion/react";
import { PageTransition } from "../components/PageTransition";
import { Link } from "react-router-dom";
import { useLanguage } from "../contexts/LanguageContext";

export function Home() {
  const { t } = useLanguage();

  return (
    <PageTransition>
      <div className="w-full h-full overflow-y-auto bg-[var(--color-bg)] transition-colors duration-500">
        <div className="relative flex flex-col min-h-full justify-center">
          <div className="relative z-10 p-8 md:p-16 lg:p-24 flex flex-col md:flex-row items-center justify-between max-w-6xl mx-auto w-full gap-16">
            
            {/* Intro Content (Left) */}
            <div className="w-full md:w-1/2 flex flex-col justify-center text-left">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 1 }}
                className="mb-8"
              >
                <h1 className="font-display font-extrabold text-5xl md:text-6xl lg:text-7xl tracking-tighter text-[var(--color-ink)] leading-none select-none uppercase">
                  ZEYU CHEN<span className="text-blue-600 dark:text-blue-400">.</span>
                </h1>
                <p className="font-mono text-xs uppercase tracking-widest text-zinc-400 mt-2 flex items-center gap-2">
                  {t("RESEARCH & PHOTOGRAPHY ARCHIVE", "个人研究与摄影档案库")}
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8, duration: 1.2 }}
                className="font-body text-sm md:text-base leading-loose text-[var(--color-ink)]/80 mb-12 animate-fade-in"
              >
                <p className="mb-6 font-semibold text-[var(--color-ink)] text-lg tracking-wide uppercase font-display">
                   {t("AI Researcher, Hackathon Builder & Photographer", "AI 研究员 · 黑客松开发者 · 摄影师")}
                </p>
                <blockquote className="mb-6 border-l border-[var(--color-ink)]/20 pl-4 py-1 text-[var(--color-ink)]/70 font-display font-light text-base md:text-lg leading-relaxed italic">
                  "Ich bin ein Verehrer der Wandern, des Wechsels, der Phantasie. Ich halte nichts davon, meine Liebe an irgend einen Fleck der Erde festzunageln." <br/>
                  <span className="text-sm font-mono mt-2 block not-italic text-zinc-400">— Hermann Hesse</span>
                </blockquote>
                <p className="font-mono text-xs uppercase tracking-widest text-[var(--color-ink)]/60">
                  {t("Open to research collaboration, artistic projects, and inquiries. Feel free to connect.", "欢迎研究合作、摄影项目与咨询，欢迎随时联系。")}
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2, duration: 1 }}
                className="flex flex-wrap gap-8"
              >
                <Link to="/research" className="font-mono font-bold uppercase tracking-widest text-xs border-b border-[var(--color-ink)] pb-1.5 text-[var(--color-ink)] hover:text-blue-600 dark:hover:text-blue-400 hover:border-blue-600 dark:hover:border-blue-400 transition-all duration-300 inline-block origin-left hover:translate-x-1">
                  {t("Explore Research", "探索研究")}
                </Link>
                <Link to="/hackathons" className="font-mono font-bold uppercase tracking-widest text-xs border-b border-[var(--color-ink)] pb-1.5 text-[var(--color-ink)] hover:text-blue-600 dark:hover:text-blue-400 hover:border-blue-600 dark:hover:border-blue-400 transition-all duration-300 inline-block origin-left hover:translate-x-1">
                  {t("Hackathon Projects", "黑客松项目")}
                </Link>
                <Link to="/portfolio" className="font-mono font-bold uppercase tracking-widest text-xs border-b border-[var(--color-ink)] pb-1.5 text-[var(--color-ink)] hover:text-blue-600 dark:hover:text-blue-400 hover:border-blue-600 dark:hover:border-blue-400 transition-all duration-300 inline-block origin-left hover:translate-x-1">
                  {t("View Portfolio", "查看作品集")}
                </Link>
              </motion.div>
            </div>

            {/* Contemporary Geometric Photographic Image (Right) - Highly minimal & clean */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6, duration: 1 }}
              className="w-full md:w-1/2 flex justify-center items-center"
            >
              <div className="w-full max-w-[380px] aspect-[3/4] overflow-hidden relative">
                <img 
                  src="/Photo.jpg" 
                  alt="Zeyu Chen" 
                  className="w-full h-full object-cover grayscale contrast-[1.03] transition-transform duration-700 ease-out hover:scale-[1.03]"
                  referrerPolicy="no-referrer"
                />
              </div>
            </motion.div>

          </div>
        </div>
      </div>
    </PageTransition>
  );
}
