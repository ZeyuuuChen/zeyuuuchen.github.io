import { useState } from "react";
import { motion } from "motion/react";
import { ComposableMap, Geographies, Geography, Marker, Line } from "react-simple-maps";
import { PageTransition } from "../components/PageTransition";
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
      degree: t("PhD, Informatics", "计算学博士 (PhD)"),
      details: t("Chair of Human-Centered Technologies for Learning · Prof. Enkelejda Kasneci", "人类中心学习技术教席 · Enkelejda Kasneci 教授"),
      coordinates: [11.582, 48.1351] as [number, number],
    },
    {
      id: 3,
      period: "Sep 2022 — Jun 2025",
      school: t("Tsinghua University", "清华大学"),
      city: t("Beijing", "北京"),
      degree: t("M.E., Electronic and Information Engineering", "工学硕士，电子信息工程"),
      details: t("IID & Intelligent Computing Laboratory · Prof. Xiu Li", "IID & 智能计算实验室 · 李秀教授"),
      coordinates: [116.3262, 40.0] as [number, number],
    },
    {
      id: 2,
      period: "Summer Semester 2024",
      school: t("Technical University of Munich", "慕尼黑工业大学"),
      city: t("Munich", "慕尼黑"),
      degree: t("Exchange Student, Informatics", "交换生，信息学"),
      details: t("Computer Aided Medical Procedures & Augmented Reality (CAMP) · Prof. Nassir Navab", "计算机辅助医疗程序与增强现实教席 (CAMP) · Nassir Navab 教授"),
      coordinates: [11.582, 48.1351] as [number, number],
    },
    {
      id: 4,
      period: "Sep 2018 — Jun 2022",
      school: t("Zhejiang University", "浙江大学"),
      city: t("Hangzhou", "杭州"),
      degree: t("B.Eng., Ocean Engineering and Technology", "工学学士，海洋工程与技术"),
      details: t("Institute of Marine Engineering and Technology · Prof. Haocai Huang", "海洋工程与技术研究所 · 黄豪彩教授"),
      coordinates: [120.1551, 30.2741] as [number, number],
    },
  ];

  const route = [4, 3, 2, 5].map((id) => education.find((e) => e.id === id)!);

  return (
    <PageTransition>
      <section className="page-pad grid min-h-[calc(100svh-4rem)] gap-10 pb-10 pt-10 lg:grid-cols-12 lg:gap-16 lg:pb-14">
        {/* Left — title + list */}
        <div className="flex flex-col lg:col-span-7">
          <div className="t-label flex items-center">
            <span className="t-label-ink">01</span>
            <span className="mx-3 inline-block h-px w-8 bg-[var(--color-line)]" />
            {t("Education", "教育")}
          </div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="t-display mt-8 lg:mt-10"
            style={{ fontSize: "clamp(3rem, 6.5vw, 6.5rem)" }}
          >
            {t("Education", "教育背景")}
          </motion.h1>

          <ul className="mt-auto pt-8">
            {education.map((e, i) => (
              <motion.li
                key={e.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25 + i * 0.08, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                onMouseEnter={() => setHovered(e.id)}
                onMouseLeave={() => setHovered(null)}
                className={`grid cursor-default gap-1 border-t border-[var(--color-line)] py-4 transition-opacity duration-300 md:grid-cols-[11rem_1fr] md:gap-8 ${
                  hovered !== null && hovered !== e.id ? "opacity-35" : "opacity-100"
                }`}
              >
                <span className="t-label pt-1">{e.period}</span>
                <div>
                  <h3 className="t-h2">{e.school}</h3>
                  <p className="t-h3 mt-2 font-medium">{e.degree}</p>
                  <p className="t-body mt-1">{e.details}</p>
                </div>
              </motion.li>
            ))}
          </ul>
        </div>

        {/* Right — map */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.3 }}
          className="relative min-h-[360px] border border-[var(--color-line)] lg:col-span-5 lg:min-h-0"
        >
          <span className="t-label absolute left-4 top-4 z-10">{t("2018 → Now", "2018 → 至今")}</span>
          <ComposableMap
            projection="geoMercator"
            projectionConfig={{ scale: 150, center: [62, 36] }}
            width={500}
            height={520}
            style={{ width: "100%", height: "100%" }}
          >
            <Geographies geography={geoUrl}>
              {({ geographies }) =>
                geographies.map((geo) => (
                  <Geography
                    key={geo.rsmKey}
                    geography={geo}
                    fill="var(--color-ink)"
                    stroke="var(--color-bg)"
                    strokeWidth={0.4}
                    style={{
                      default: { outline: "none", fillOpacity: 0.1 },
                      hover: { outline: "none", fillOpacity: 0.16 },
                      pressed: { outline: "none", fillOpacity: 0.16 },
                    }}
                  />
                ))
              }
            </Geographies>

            {route.map((e, i) =>
              i === 0 ? null : (
                <Line
                  key={`l-${i}`}
                  from={(route[i - 1] as typeof e).coordinates}
                  to={e.coordinates}
                  stroke="var(--color-ink)"
                  strokeWidth={1}
                  strokeDasharray="3 4"
                  strokeLinecap="round"
                  style={{ opacity: 0.5 }}
                />
              ),
            )}

            {education.map((e) => {
              const active = hovered === e.id;
              return (
                <Marker key={e.id} coordinates={e.coordinates} onMouseEnter={() => setHovered(e.id)} onMouseLeave={() => setHovered(null)}>
                  <circle r={active ? 5 : 3.5} fill="var(--color-ink)" stroke="var(--color-bg)" strokeWidth={1.5} style={{ transition: "all .3s" }} />
                  <text
                    textAnchor="middle"
                    y={-12}
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: 8,
                      letterSpacing: "0.12em",
                      textTransform: "uppercase",
                      fill: active ? "var(--color-ink)" : "var(--color-ink-light)",
                      pointerEvents: "none",
                    }}
                  >
                    {e.city}
                  </text>
                </Marker>
              );
            })}
          </ComposableMap>
        </motion.div>
      </section>
    </PageTransition>
  );
}
