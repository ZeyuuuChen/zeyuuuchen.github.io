import { motion } from "motion/react";
import { PageTransition } from "../components/PageTransition";
import {
  ComposableMap,
  Geographies,
  Geography,
  Marker,
  Line
} from "react-simple-maps";
import { useState } from "react";
import { useLanguage } from "../contexts/LanguageContext";

const geoUrl = "https://unpkg.com/world-atlas@2.0.2/countries-110m.json";

export function Education() {
  const { t } = useLanguage();
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  const educationData = [
    {
      id: 5,
      period: "Apr 2026 – Now",
      school: t("Technical University of Munich", "慕尼黑工业大学"),
      location: t("Munich, Germany", "德国 慕尼黑"),
      degree: t("PhD, Informatics", "计算学博士 (PhD)"),
      details: t("Chair of Human-Centered Technologies for Learning (Prof. Enkelejda Kasneci)", "人类中心学习技术教席 (Enkelejda Kasneci 教授)"),
      coordinates: [11.5820, 48.1351] as [number, number],
    },
    {
      id: 3,
      period: "Sep 2022 – Jun 2025",
      school: t("Tsinghua University", "清华大学"),
      location: t("Beijing", "北京"),
      degree: t("M.E., Electronic and Information Engineering", "工学硕士，电子信息工程"),
      details: t("Master's program in IID & Intelligent Computing Laboratory (Prof. Xiu Li)", "IID & 智能计算实验室硕士项目 (李秀教授)"),
      coordinates: [116.3262, 40.0000] as [number, number],
    },
    {
      id: 2,
      period: "Summer Semester 24",
      school: t("Technical University of Munich", "慕尼黑工业大学"),
      location: t("Munich", "慕尼黑"),
      degree: t("Exchange Student, Informatics", "交换生，信息学"),
      details: t("Chair for Computer Aided Medical Procedures & Augmented Reality - CAMP (Prof. Nassir Navab)", "计算机辅助医疗程序与增强现实教席 - CAMP (Nassir Navab教授)"),
      coordinates: [11.5820, 48.1351] as [number, number],
    },
    {
      id: 4,
      period: "Sep 2018 – Jun 2022",
      school: t("Zhejiang University", "浙江大学"),
      location: t("Hangzhou", "杭州"),
      degree: t("B.Eng., Ocean Engineering and Technology", "工学学士，海洋工程与技术"),
      details: t("Institute of Marine Engineering and Technology (Prof. Haocai Huang)", "海洋工程与技术研究所 (黄豪彩教授)"),
      coordinates: [120.1551, 30.2741] as [number, number],
    }
  ];

  const chronologicalData = [
    educationData.find(e => e.id === 4)!,
    educationData.find(e => e.id === 3)!,
    educationData.find(e => e.id === 2)!,
    educationData.find(e => e.id === 5)!,
  ];

  return (
    <PageTransition>
      <div className="w-full h-full overflow-y-auto">
        <div className="flex flex-col min-h-full p-8 md:p-16 lg:p-24 max-w-7xl mx-auto relative">
        <header className="mb-12 text-center md:text-left">
          <h1 className="font-serif text-3xl md:text-5xl text-[var(--color-ink)] uppercase tracking-tight mb-6">
            {t("Education", "教育背景")}<span className="text-blue-600 dark:text-blue-400 font-sans">.</span>
          </h1>
          <p className="font-body text-sm md:text-base max-w-2xl opacity-80 leading-relaxed mx-auto md:mx-0">
            {t("Academic journey and institutional background.", "学术历程与教育背景。")}
          </p>
        </header>

        <div className="flex flex-col lg:flex-row gap-12 w-full max-w-6xl mx-auto items-start">
          {/* World Map Section */}
          <div className="w-full lg:w-1/2 bg-[var(--color-ink)]/5 rounded-3xl overflow-hidden relative aspect-[4/3] lg:aspect-auto lg:h-[600px] flex items-center justify-center">
            <ComposableMap
              projection="geoMercator"
              projectionConfig={{
                scale: 140,
                center: [60, 35]
              }}
              width={500}
              height={400}
              style={{ width: "100%", height: "100%" }}
            >
              <Geographies geography={geoUrl}>
                {({ geographies }) =>
                  geographies.map((geo) => (
                    <Geography
                      key={geo.rsmKey}
                      geography={geo}
                      fill="currentColor"
                      style={{
                        default: { outline: "none", fillOpacity: 0.08 },
                        hover: { outline: "none", fillOpacity: 0.12 },
                        pressed: { outline: "none", fillOpacity: 0.12 },
                      }}
                    />
                  ))
                }
              </Geographies>

              {/* Draw lines between locations chronologically */}
              {chronologicalData.map((edu, idx) => {
                if (idx === 0) return null;
                const prevEdu = chronologicalData[idx - 1];
                
                return (
                  <Line
                    key={`line-${idx}`}
                    from={prevEdu.coordinates}
                    to={edu.coordinates}
                    stroke="var(--color-ink)"
                    strokeWidth={1.5}
                    strokeDasharray="4 4"
                    strokeLinecap="round"
                    className="opacity-40"
                  />
                );
              })}

              {/* Draw markers for each location */}
              {educationData.map((edu) => {
                const isHovered = hoveredId === edu.id;
                return (
                  <Marker 
                    key={`marker-${edu.id}`} 
                    coordinates={edu.coordinates}
                    onMouseEnter={() => setHoveredId(edu.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    style={{
                      default: { outline: "none", cursor: "pointer" },
                      hover: { outline: "none", cursor: "pointer" },
                      pressed: { outline: "none", cursor: "pointer" },
                    }}
                  >
                    <circle 
                      r={isHovered ? 5.5 : 4} 
                      fill={isHovered ? "#2563eb" : "#3b82f6"} 
                      stroke="var(--color-bg)" 
                      strokeWidth={1.5} 
                      className="transition-all duration-300 pointer-events-none"
                    />
                    <text
                      textAnchor="middle"
                      y={-14}
                      style={{
                        fontFamily: "var(--font-sans)",
                        fontSize: "11px",
                        fill: isHovered ? "var(--color-ink)" : "var(--color-ink-light)",
                        fontWeight: isHovered ? "600" : "500",
                        letterSpacing: "0.02em",
                        textTransform: "uppercase",
                        textShadow: "1px 1px 0 var(--color-bg), -1px -1px 0 var(--color-bg), 1px -1px 0 var(--color-bg), -1px 1px 0 var(--color-bg)",
                        transition: "all 0.3s ease",
                        pointerEvents: "none"
                      }}
                    >
                      {edu.location.split(',')[0]}
                    </text>
                  </Marker>
                );
              })}
            </ComposableMap>
          </div>

          {/* Education List Section */}
          <div className="w-full lg:w-1/2 relative pl-6 md:pl-8 flex flex-col gap-8 lg:pb-12">
            {/* Visual Timeline Axis Line */}
            <div className="absolute left-0 top-3 bottom-3 w-[1px] bg-zinc-200 dark:bg-zinc-800" />

            {educationData.map((edu, idx) => (
              <motion.div 
                key={edu.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="relative group cursor-pointer"
                onMouseEnter={() => setHoveredId(edu.id)}
                onMouseLeave={() => setHoveredId(null)}
              >
                {/* Timeline Square Indicator */}
                <div 
                  className={`absolute -left-[28px] md:-left-[36px] top-6.5 w-2 h-2 border transition-all duration-300 z-10 ${
                    hoveredId === edu.id 
                      ? "bg-zinc-900 dark:bg-zinc-100 border-zinc-900 dark:border-zinc-100 scale-125" 
                      : "bg-zinc-200 dark:bg-zinc-800 border-zinc-300 dark:border-zinc-700 group-hover:bg-zinc-900 dark:group-hover:bg-zinc-100 group-hover:border-zinc-900 dark:group-hover:border-zinc-100"
                  }`}
                />

                {/* Timeline Card */}
                <div 
                  className={`rounded-none p-6 border transition-all duration-300 w-full ${
                    hoveredId === edu.id 
                      ? "bg-zinc-50 dark:bg-zinc-900/60 border-zinc-800 dark:border-zinc-200 shadow-sm" 
                      : "bg-transparent border-zinc-200 dark:border-zinc-800"
                  }`}
                >
                  <div className="flex justify-between items-start mb-2">
                    <div className={`font-mono text-xs uppercase tracking-widest transition-colors duration-300 ${
                      hoveredId === edu.id ? "text-zinc-950 dark:text-white font-medium" : "opacity-60"
                    }`}>
                      {edu.period}
                    </div>
                    <div className="font-mono text-[9px] text-zinc-600 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-800 px-2 py-0.5 rounded-none uppercase tracking-wider">
                      {edu.location}
                    </div>
                  </div>
                  <h3 className="font-serif text-lg font-bold text-[var(--color-ink)] leading-tight mb-1">
                    {edu.school}
                  </h3>
                  <div className="font-body text-sm opacity-80 mb-2 font-medium">
                    {edu.degree}
                  </div>
                  <p className="font-body text-xs opacity-70 leading-relaxed">
                    {edu.details}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <style>{`
          @keyframes dash {
            to {
              stroke-dashoffset: -100;
            }
          }
          .custom-scrollbar::-webkit-scrollbar {
            width: 4px;
          }
          .custom-scrollbar::-webkit-scrollbar-track {
            background: transparent;
          }
          .custom-scrollbar::-webkit-scrollbar-thumb {
            background: var(--color-ink);
            opacity: 0.2;
            border-radius: 10px;
          }
        `}</style>
        </div>
      </div>
    </PageTransition>
  );
}
