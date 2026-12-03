import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { PageTransition } from "../components/PageTransition";
import { Reveal } from "../components/ui";
import { useLanguage } from "../contexts/LanguageContext";

export function Home() {
  const { t } = useLanguage();

  const index = [
    { to: "/education", n: "01", name: t("Education", "教育"), note: t("TUM · Tsinghua · Zhejiang", "TUM · 清华 · 浙大") },
    { to: "/research", n: "02", name: t("Research", "科研"), note: t("3D vision · generative models", "三维视觉 · 生成模型") },
    { to: "/portfolio", n: "03", name: t("Portfolio", "作品集"), note: t("Photography & film", "摄影与影像") },
    { to: "/hackathons", n: "04", name: t("Hackathons", "黑客松"), note: t("Wins and builds, 2026", "2026 年的获奖与作品") },
    { to: "/games", n: "05", name: t("Games", "游戏"), note: t("Two playable projects", "两款可玩的项目") },
  ];

  return (
    <PageTransition>
      {/* Screen 1 — identity */}
      <section className="page-pad relative grid min-h-[calc(100svh-4rem)] grid-rows-[auto_1fr_auto] pb-10 pt-10 md:pb-14">
        <div className="t-label flex items-center justify-between">
          <span>{t("Munich · Beijing · Hangzhou", "慕尼黑 · 北京 · 杭州")}</span>
          <span>{t("PhD @ TUM", "TUM 博士生")}</span>
        </div>

        <div className="grid items-center gap-10 py-10 md:grid-cols-12">
          <div className="md:col-span-8">
            <motion.h1
              initial={{ opacity: 0, y: 48 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
              className="t-display"
            >
              Zeyu
              <br />
              Chen
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="t-lead mt-8 max-w-xl text-[var(--color-ink-light)] md:mt-10"
            >
              {t(
                "AI researcher, hackathon builder and photographer.",
                "AI 研究员，黑客松开发者，摄影师。"
              )}
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, delay: 0.4 }}
            className="hidden md:col-span-4 md:block"
          >
            <div className="aspect-[3/4] w-full max-w-[340px] justify-self-end overflow-hidden md:ml-auto">
              <img src="/Photo.jpg" alt="Zeyu Chen" className="mono-img h-full w-full object-cover" referrerPolicy="no-referrer" />
            </div>
          </motion.div>
        </div>

        <div className="flex flex-wrap items-end justify-between gap-6 border-t border-[var(--color-line)] pt-5">
          <blockquote className="max-w-xl">
            <p className="font-display text-[15px] font-light italic leading-relaxed text-[var(--color-ink-light)]">
              “Ich bin ein Verehrer des Wanderns, des Wechsels, der Phantasie.”
            </p>
            <footer className="t-label mt-2">Hermann Hesse</footer>
          </blockquote>
          <span className="t-label">{t("Index ↓", "目录 ↓")}</span>
        </div>
      </section>

      {/* Screen 2 — index */}
      <section className="page-pad flex min-h-[100svh] flex-col justify-center border-t border-[var(--color-line)] py-20">
        <Reveal>
          <p className="t-label mb-10">{t("Index", "目录")}</p>
        </Reveal>
        <ul>
          {index.map((item, i) => (
            <Reveal key={item.to} delay={i * 0.05}>
              <li className="border-t border-[var(--color-line)] last:border-b">
                <Link to={item.to} className="group flex items-baseline justify-between gap-6 py-6 md:py-8">
                  <span className="flex items-baseline gap-6 md:gap-10">
                    <span className="t-label w-6">{item.n}</span>
                    <span className="t-h1 transition-transform duration-500 ease-out group-hover:translate-x-3">{item.name}</span>
                  </span>
                  <span className="flex items-center gap-4">
                    <span className="t-label hidden md:block">{item.note}</span>
                    <ArrowUpRight className="h-5 w-5 text-[var(--color-ink-light)] transition-all duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[var(--color-ink)]" />
                  </span>
                </Link>
              </li>
            </Reveal>
          ))}
        </ul>
        <Reveal className="mt-14">
          <p className="t-body max-w-xl">
            {t(
              "Open to research collaboration, creative projects and inquiries. Reach out any time.",
              "欢迎研究合作、创意项目与咨询，随时联系。"
            )}
          </p>
        </Reveal>
      </section>
    </PageTransition>
  );
}
