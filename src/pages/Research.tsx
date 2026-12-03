import { useState } from "react";
import { motion } from "motion/react";
import { GraduationCap } from "lucide-react";
import { PageTransition } from "../components/PageTransition";
import { useLanguage } from "../contexts/LanguageContext";

const researchImages = import.meta.glob("/public/figs/research/*.{png,jpg,jpeg,webp,gif}", { eager: true });
const localFigure = (name: string) => {
  const key = Object.keys(researchImages).find((k) => k.toLowerCase().includes(name.toLowerCase()));
  return key ? key.replace("/public", "") : undefined;
};

interface Paper {
  name: string;
  venue: string;
  year: string;
  status: string;
  title: string;
  summary: string;
  tags: string[];
  figure?: string;
  links: { name: string; url: string }[];
}

export function Research() {
  const { t } = useLanguage();

  const papers: Paper[] = [
    {
      name: "Self-future",
      venue: "NeurIPS",
      year: "2026",
      status: t("Accepted", "已接收"),
      title: "Learning from the Self-future: On-policy Self-distillation for dLLMs",
      summary: t(
        "On-policy self-distillation for diffusion language models: the model learns from its own future predictions. Co-first author.",
        "面向扩散语言模型的在线策略自蒸馏：让模型从自身对未来的预测中学习。共同第一作者。"
      ),
      tags: ["dLLM", "Self-distillation"],
      figure: localFigure("Self-future"),
      links: [],
    },
    {
      name: "Mask-GRPO",
      venue: "NeurIPS",
      year: "2025",
      status: t("Published", "已发表"),
      title: "Reinforcement Learning Meets Masked Generative Models: Mask-GRPO for Text-to-Image Generation",
      summary: t(
        "Applies GRPO-style reinforcement learning to masked generative models for text-to-image generation.",
        "将 GRPO 式强化学习应用于掩码生成模型，用于文本到图像生成。"
      ),
      tags: ["RL", "Text-to-image"],
      figure: localFigure("Mask-GRPO"),
      links: [],
    },
    {
      name: "MonoGSDF",
      venue: "BMVC",
      year: "2025",
      status: t("Published", "已发表"),
      title: "MonoGSDF: Exploring Monocular Geometric Cues for Gaussian Splatting-Guided Implicit Surface Reconstruction",
      summary: t(
        "An SDF-guided Gaussian-splatting pipeline for monocular surface reconstruction, with a differentiable SDF-to-opacity mapping and a densification strategy that improve surface fidelity at lower cost.",
        "SDF 引导的高斯泼溅单目表面重建流程：可微 SDF 到不透明度映射与致密化策略，以更低成本提升表面质量。"
      ),
      tags: ["Gaussian splatting", "Neural SDF"],
      figure: localFigure("MonoGSDF") ?? "https://figures.semanticscholar.org/ffdb0c253ff8f3e590aa96a8edc2d37b8d4257fb/1-Figure1-1.png",
      links: [
        { name: t("Website", "网站"), url: "https://bmvc2025.bmva.org/proceedings/690/" },
        { name: t("Video", "视频"), url: "https://bmva-archive.org.uk/bmvc/2025/assets/papers/Paper_690/video.mp4" },
        { name: t("PDF", "论文"), url: "https://bmva-archive.org.uk/bmvc/2025/assets/papers/Paper_690/paper.pdf" },
      ],
    },
    {
      name: "AquaSim",
      venue: "ICRA Workshop",
      year: "2025",
      status: t("Published", "已发表"),
      title: "AquaSim: A Unity3D-Based Framework for Multimodal Underwater Simulation in 3D Vision Research",
      summary: t(
        "A four-module Unity3D framework with customizable scenarios, realistic optical and physical effects, and accurate underwater robot behavior for vision research.",
        "四模块 Unity3D 框架：可定制场景、真实的光学与物理效应、精确的水下机器人行为，服务视觉研究。"
      ),
      tags: ["Unity3D", "Simulation"],
      figure: localFigure("AquaSim"),
      links: [{ name: t("Website", "网站"), url: "https://sites.google.com/view/aq2uasim/call-for-papers?authuser=0" }],
    },
    {
      name: "UW-SDF",
      venue: "IROS",
      year: "2024",
      status: t("Published", "已发表"),
      title: "UW-SDF: Exploiting Hybrid Geometric Priors for Neural SDF Reconstruction from Underwater Multi-view Monocular Images",
      summary: t(
        "A neural SDF framework constrained by hybrid 2D/3D geometric priors with few-shot multi-view segmentation, plus UW3D, the first dataset for this task.",
        "受 2D/3D 混合几何先验约束的神经 SDF 框架，结合少样本多视角分割，并提出该任务的首个数据集 UW3D。"
      ),
      tags: ["Neural SDF", "Underwater 3D"],
      figure: localFigure("UW-SDF") ?? "https://figures.semanticscholar.org/6fa3cc535ba4e78c6217ce7044ff4f37b0f1285e/1-Figure1-1.png",
      links: [{ name: t("Website", "网站"), url: "https://ieeexplore.ieee.org/document/10802499" }],
    },
    {
      name: "FAFA",
      venue: "ECCV",
      year: "2024",
      status: t("Published", "已发表"),
      title: "FAFA: Frequency-Aware Flow-Aided Self-Supervision for Underwater Object Pose Estimation",
      summary: t(
        "Frequency-aware, flow-aided self-supervision for underwater object pose estimation. Co-first author with Jingyi Tang and Gu Wang.",
        "面向水下物体位姿估计的频率感知、光流辅助自监督方法。"
      ),
      tags: ["Pose estimation", "Self-supervised"],
      figure: localFigure("FAFA"),
      links: [],
    },
    {
      name: "ROV6D",
      venue: "IEEE RA-L",
      year: "2023",
      status: t("Published", "已发表"),
      title: "ROV6D: 6D Pose Estimation Benchmark Dataset for Underwater Remotely Operated Vehicles",
      summary: t(
        "A benchmark with a synthetic training set from underwater neural rendering and real-world test sets covering partial occlusion and low visibility.",
        "水下 ROV 6D 位姿基准：由水下神经渲染生成合成训练集，真实测试集覆盖部分遮挡与低能见度。"
      ),
      tags: ["6D pose", "Dataset"],
      figure: localFigure("ROV6D") ?? "https://figures.semanticscholar.org/6c8775bc0f71de2ea279285e4523785bf2482757/2-Figure1-1.png",
      links: [
        { name: t("Website", "网站"), url: "https://ieeexplore.ieee.org/document/10313927" },
        { name: "GitHub", url: "https://github.com/THUSIGSICLAB/ROV6D" },
      ],
    },
  ];

  return (
    <PageTransition>
      <div className="w-full h-full overflow-y-auto">
        <div className="flex flex-col min-h-full p-8 md:p-16 lg:p-24 max-w-6xl mx-auto">
          <header className="mb-16 text-center md:text-left">
            <h1 className="font-serif text-3xl md:text-5xl text-[var(--color-ink)] uppercase tracking-tight mb-6">
              {t("Research", "科学研究")}
              <span className="text-blue-600 dark:text-blue-400">.</span>
            </h1>
            <p className="font-body text-sm md:text-base max-w-2xl opacity-80 leading-relaxed mx-auto md:mx-0">
              {t(
                "3D vision, generative models and human-centered AI. Selected papers with the figure that tells the story.",
                "三维视觉、生成模型与以人为中心的 AI。每篇论文配一张最能说明问题的图。"
              )}
            </p>
            <div className="flex justify-center md:justify-start gap-4 mt-6">
              <a
                href="https://scholar.google.com/citations?user=6TxMnK4AAAAJ&hl"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider border border-[var(--color-ink)]/15 hover:border-[var(--color-ink)] py-1.5 px-4 rounded-full transition-all duration-300 hover:bg-[var(--color-ink)]/5 text-[var(--color-ink)]"
              >
                <GraduationCap className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                <span>Google Scholar</span>
              </a>
            </div>
          </header>

          <div className="flex flex-col gap-20">
            {papers.map((paper, idx) => (
              <PaperRow key={paper.title} paper={paper} flip={idx % 2 === 1} />
            ))}
          </div>
        </div>
      </div>
    </PageTransition>
  );
}

function PaperRow({ paper, flip }: { paper: Paper; flip: boolean }) {
  const [broken, setBroken] = useState(false);
  const showFigure = paper.figure && !broken;

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8% 0px" }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={`grid gap-8 md:gap-12 items-center md:grid-cols-12`}
    >
      <div className={`md:col-span-6 ${flip ? "md:order-2" : ""}`}>
        <div className="overflow-hidden rounded-3xl bg-[var(--color-ink)]/5 flex items-center justify-center aspect-[4/3]">
          {showFigure ? (
            <img
              src={paper.figure}
              alt={paper.name}
              loading="lazy"
              referrerPolicy="no-referrer"
              onError={() => setBroken(true)}
              className="w-full h-full object-contain bg-white transition-transform duration-700 ease-out hover:scale-[1.03]"
            />
          ) : (
            <div className="w-full h-full p-8 flex flex-col justify-between bg-[var(--color-ink)] text-[var(--color-bg)]">
              <span className="font-mono text-xs uppercase tracking-[0.3em] opacity-60">{paper.year}</span>
              <div>
                <div className="font-display font-extrabold uppercase tracking-tighter leading-none text-4xl md:text-5xl">{paper.name}</div>
                <div className="font-mono text-xs uppercase tracking-[0.3em] opacity-60 mt-3">{paper.venue}</div>
              </div>
            </div>
          )}
        </div>
      </div>
      <div className={`md:col-span-6 ${flip ? "md:order-1" : ""}`}>
        <div className="flex items-center gap-3 mb-4 font-mono text-[11px] uppercase tracking-widest">
          <span className="text-blue-600 dark:text-blue-400 font-bold">{paper.venue} {paper.year}</span>
          <span className="border border-[var(--color-ink)]/25 rounded-full px-3 py-0.5 opacity-70">{paper.status}</span>
        </div>
        <h3 className="font-serif text-lg md:text-2xl text-[var(--color-ink)] leading-snug mb-4">{paper.title}</h3>
        <p className="font-body text-sm md:text-base opacity-80 leading-relaxed mb-5">{paper.summary}</p>
        <div className="flex flex-wrap gap-2 mb-5">
          {paper.tags.map((tag) => (
            <span key={tag} className="font-mono text-[10px] uppercase tracking-widest border border-[var(--color-ink)]/20 rounded-full px-3 py-1 opacity-70">
              {tag}
            </span>
          ))}
        </div>
        {paper.links.length > 0 && (
          <div className="flex flex-wrap gap-5">
            {paper.links.map((l) => (
              <a
                key={l.name}
                href={l.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs font-medium underline underline-offset-4 opacity-80 hover:opacity-100"
              >
                {l.name}
              </a>
            ))}
          </div>
        )}
      </div>
    </motion.article>
  );
}
