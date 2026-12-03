import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { PageTransition } from "../components/PageTransition";
import { useLanguage } from "../contexts/LanguageContext";

export function Home() {
  const { t } = useLanguage();

  const sections = [
    { to: "/education", n: "01", color: "#2f5bff", name: t("Education", "教育"), note: t("TUM · Tsinghua · Zhejiang", "TUM · 清华 · 浙大") },
    { to: "/research", n: "02", color: "#7c3aed", name: t("Research", "科研"), note: t("3D vision · generative models", "三维视觉 · 生成模型") },
    { to: "/portfolio", n: "03", color: "#e08a00", name: t("Portfolio", "作品集"), note: t("Photography & film", "摄影与影像") },
    { to: "/hackathons", n: "04", color: "#ff4d2e", name: t("Hackathons", "黑客松"), note: t("12 builds · 5 wins", "12 个作品 · 5 次获奖") },
    { to: "/games", n: "05", color: "#00a86b", name: t("Games", "游戏"), note: t("Two playable projects", "两款可玩的项目") },
  ];

  const stats = [
    { v: "7", k: t("Papers", "论文"), color: "#7c3aed" },
    { v: "12", k: t("Hackathon builds", "黑客松作品"), color: "#ff4d2e" },
    { v: "5", k: t("Wins", "获奖"), color: "#e08a00" },
    { v: "3", k: t("Universities", "高校"), color: "#2f5bff" },
  ];

  const contacts = [
    { name: "Email", url: "mailto:chenzeyu114@gmail.com" },
    { name: "GitHub", url: "https://github.com/ZeyuuuChen" },
    { name: "LinkedIn", url: "https://www.linkedin.com/in/zeyu-c-359041271" },
    { name: "Scholar", url: "https://scholar.google.com/citations?user=6TxMnK4AAAAJ&hl" },
  ];

  return (
    <PageTransition>
      <section className="screen page-pad flex flex-col gap-8 py-8 lg:gap-0">
        <div className="t-label flex items-center justify-between">
          <span>{t("Munich · Beijing · Hangzhou", "慕尼黑 · 北京 · 杭州")}</span>
          <span>{t("PhD @ TUM · Human-Centered Technologies for Learning", "TUM 博士生 · 人类中心学习技术")}</span>
        </div>

        {/* Identity */}
        <div className="grid flex-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-8">
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="t-display"
              style={{ fontSize: "clamp(3.5rem, 9vw, 9rem)" }}
            >
              Zeyu Chen<span className="t-accent" style={{ color: "#ff4d2e" }}>.</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.2 }}
              className="t-lead mt-6 max-w-2xl"
            >
              {t(
                "AI researcher, hackathon builder and photographer. I work on 3D vision, generative models and human-centered AI, and ship small products in 48 hours.",
                "AI 研究员，黑客松开发者，摄影师。研究三维视觉、生成模型与以人为中心的 AI，也喜欢在 48 小时内做出小而完整的产品。"
              )}
            </motion.p>

            <dl className="mt-8 grid max-w-2xl grid-cols-2 gap-6 sm:grid-cols-4">
              {stats.map((s) => (
                <div key={s.k} className="border-t-2 pt-3" style={{ borderColor: s.color }}>
                  <dd className="t-h1" style={{ color: s.color }}>{s.v}</dd>
                  <dt className="t-label mt-1">{s.k}</dt>
                </div>
              ))}
            </dl>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.1, delay: 0.3 }}
            className="hidden lg:col-span-4 lg:block"
          >
            <div className="relative ml-auto aspect-[4/5] max-h-[46svh] overflow-hidden">
              <img src="/Photo.jpg" alt="Zeyu Chen" className="h-full w-full object-cover" referrerPolicy="no-referrer" />
              <span className="absolute bottom-0 left-0 right-0 flex h-1.5">
                {sections.map((s) => <span key={s.n} className="flex-1" style={{ background: s.color }} />)}
              </span>
            </div>
          </motion.div>
        </div>

        {/* Index */}
        <nav className="grid gap-px overflow-hidden border border-[var(--color-line)] bg-[var(--color-line)] sm:grid-cols-2 lg:grid-cols-5">
          {sections.map((s, i) => (
            <motion.div key={s.to} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 + i * 0.06, duration: 0.7 }} className="bg-[var(--color-bg)]">
              <Link to={s.to} className="group relative block h-full p-5 transition-colors duration-300 hover:bg-[var(--c)]" style={{ ["--c" as string]: s.color }}>
                <span className="absolute inset-x-0 top-0 h-[3px] transition-all duration-300 group-hover:h-0" style={{ background: s.color }} />
                <div className="flex items-start justify-between">
                  <span className="t-label font-bold transition-colors group-hover:text-white" style={{ color: s.color }}>{s.n}</span>
                  <ArrowUpRight className="h-4 w-4 text-[var(--color-ink-light)] transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
                </div>
                <div className="t-h2 mt-5 transition-colors group-hover:text-white">{s.name}</div>
                <div className="t-label mt-1.5 transition-colors group-hover:text-white/80">{s.note}</div>
              </Link>
            </motion.div>
          ))}
        </nav>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-5">
          <p className="font-display text-[13px] font-light italic text-[var(--color-ink-light)]">
            “Ich bin ein Verehrer des Wanderns, des Wechsels, der Phantasie.” <span className="t-label not-italic">— Hermann Hesse</span>
          </p>
          <div className="flex flex-wrap gap-x-6 gap-y-1">
            {contacts.map((c) => (
              <a key={c.name} href={c.url} target={c.url.startsWith("mailto") ? undefined : "_blank"} rel="noopener noreferrer" className="t-label t-label-ink link-line">
                {c.name}
              </a>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
