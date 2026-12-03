import { useState } from "react";
import { motion } from "motion/react";
import { ComposableMap, Geographies, Geography, Marker, Line } from "react-simple-maps";
import { PageTransition } from "../components/PageTransition";
import { PageHead } from "../components/ui";
import { useLanguage } from "../contexts/LanguageContext";

const geoUrl = "https://unpkg.com/world-atlas@2.0.2/countries-110m.json";

export function Education() {
  const { t } = useLanguage();
  const [hovered, setHovered] = useState<number | null>(null);

  const education = [
    {
      id: 5,
      period: "Apr 2026 — Now",
      school: t("Technical University of Munich", "慕尼黑工业大学"),
      city: t("Munich", "慕尼黑"),
      country: "DE",
      degree: t("PhD, Informatics", "计算学博士 (PhD)"),
      details: t("Chair of Human-Centered Technologies for Learning · Prof. Enkelejda Kasneci", "人类中心学习技术教席 · Enkelejda Kasneci 教授"),
      coordinates: [11.582, 48.1351] as [number, number],
    },
    {
      id: 3,
      period: "Sep 2022 — Jun 2025",
      school: t("Tsinghua University", "清华大学"),
      city: t("Beijing", "北京"),
      country: "CN",
      degree: t("M.E., Electronic and Information Engineering", "工学硕士，电子信息工程"),
      details: t("IID & Intelligent Computing Laboratory · Prof. Xiu Li", "IID & 智能计算实验室 · 李秀教授"),
      coordinates: [116.3262, 40.0] as [number, number],
    },
    {
      id: 2,
      period: "Summer Semester 2024",
      school: t("Technical University of Munich", "慕尼黑工业大学"),
      city: t("Munich", "慕尼黑"),
      country: "DE",
      degree: t("Exchange Student, Informatics", "交换生，信息学"),
      details: t("Computer Aided Medical Procedures & Augmented Reality (CAMP) · Prof. Nassir Navab", "计算机辅助医疗程序与增强现实教席 (CAMP) · Nassir Navab 教授"),
      coordinates: [11.582, 48.1351] as [number, number],
    },
    {
      id: 4,
      period: "Sep 2018 — Jun 2022",
      school: t("Zhejiang University", "浙江大学"),
      city: t("Hangzhou", "杭州"),
      country: "CN",
      degree: t("B.Eng., Ocean Engineering and Technology", "工学学士，海洋工程与技术"),
      details: t("Institute of Marine Engineering and Technology · Prof. Haocai Huang", "海洋工程与技术研究所 · 黄豪彩教授"),
      coordinates: [120.1551, 30.2741] as [number, number],
    },
  ];

  const route = [4, 3, 2, 5].map((id) => education.find((e) => e.id === id)!);
  const stats = [
    { v: "4", k: t("Programs", "项目") },
    { v: "3", k: t("Universities", "高校") },
    { v: "2", k: t("Countries", "国家") },
    { v: "8", k: t("Years", "年") },
  ];

  return (
    <PageTransition>
      <section className="screen page-pad flex flex-col gap-6 py-8">
        <PageHead
          index="01"
          label={t("Education", "教育")}
          title={t("Education", "教育背景")}
          lead={t("From ocean engineering in Hangzhou to a PhD in Munich: marine robots, 3D vision, and now learning technologies.", "从杭州的海洋工程，到慕尼黑的博士：水下机器人、三维视觉，以及如今的学习技术。")}
          right={
            <dl className="flex gap-8">
              {stats.map((s) => (
                <div key={s.k}>
                  <dd className="t-h1 t-accent">{s.v}</dd>
                  <dt className="t-label">{s.k}</dt>
                </div>
              ))}
            </dl>
          }
        />

        <div className="grid min-h-0 flex-1 gap-6 lg:grid-cols-12 lg:gap-10">
          {/* Timeline */}
          <ul className="flex flex-col gap-3 lg:col-span-7">
            {education.map((e, i) => (
              <motion.li
                key={e.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 + i * 0.07, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                onMouseEnter={() => setHovered(e.id)}
                onMouseLeave={() => setHovered(null)}
                className={`relative flex flex-1 cursor-default flex-col justify-center border border-[var(--color-line)] py-4 pl-6 pr-5 transition-all duration-300 ${
                  hovered === e.id ? "bg-accent-soft" : ""
                } ${hovered !== null && hovered !== e.id ? "opacity-45" : ""}`}
              >
                <span className="absolute inset-y-0 left-0 w-1.5 bg-[var(--accent)]" style={{ opacity: 1 - i * 0.2 }} />
                <div className="flex items-center justify-between gap-4">
                  <span className="t-label t-accent font-bold">{e.period}</span>
                  <span className="t-label">{e.city}, {e.country}</span>
                </div>
                <h3 className="t-h2 mt-1.5">{e.school}</h3>
                <p className="t-h3 mt-1 font-medium">{e.degree}</p>
                <p className="t-body mt-0.5 text-[13px] leading-snug">{e.details}</p>
              </motion.li>
            ))}
          </ul>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="bg-accent-soft relative min-h-[320px] overflow-hidden lg:col-span-5 lg:min-h-0"
          >
            <span className="t-label t-accent absolute left-4 top-4 z-10 font-bold">2018 → {t("Now", "至今")}</span>
            <ComposableMap projection="geoMercator" projectionConfig={{ scale: 150, center: [62, 36] }} width={500} height={520} style={{ width: "100%", height: "100%" }}>
              <Geographies geography={geoUrl}>
                {({ geographies }) =>
                  geographies.map((geo) => (
                    <Geography
                      key={geo.rsmKey}
                      geography={geo}
                      fill="var(--accent)"
                      stroke="var(--color-bg)"
                      strokeWidth={0.4}
                      style={{
                        default: { outline: "none", fillOpacity: 0.22 },
                        hover: { outline: "none", fillOpacity: 0.32 },
                        pressed: { outline: "none", fillOpacity: 0.32 },
                      }}
                    />
                  ))
                }
              </Geographies>
              {route.map((e, i) =>
                i === 0 ? null : (
                  <Line key={`l-${i}`} from={(route[i - 1] as typeof e).coordinates} to={e.coordinates} stroke="var(--accent)" strokeWidth={1.4} strokeDasharray="3 4" strokeLinecap="round" />
                ),
              )}
              {education.map((e) => {
                const active = hovered === e.id;
                return (
                  <Marker key={e.id} coordinates={e.coordinates} onMouseEnter={() => setHovered(e.id)} onMouseLeave={() => setHovered(null)}>
                    <circle r={active ? 6 : 4} fill="var(--accent)" stroke="var(--color-bg)" strokeWidth={1.5} style={{ transition: "all .3s" }} />
                    <text textAnchor="middle" y={-12} style={{ fontFamily: "var(--font-mono)", fontSize: 8, letterSpacing: "0.12em", textTransform: "uppercase", fill: "var(--color-ink)", pointerEvents: "none" }}>
                      {e.city}
                    </text>
                  </Marker>
                );
              })}
            </ComposableMap>
          </motion.div>
        </div>
      </section>
    </PageTransition>
  );
}
