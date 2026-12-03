import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { PageTransition } from "../components/PageTransition";
import { PageHead } from "../components/ui";
import { motion } from "motion/react";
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
      <section className="screen page-pad flex flex-col gap-5 py-8">
        <PageHead
          index="02"
          label={t("Research", "科研")}
          title={t("Research", "科学研究")}
          lead={t(
            "3D vision, generative models and human-centered AI. Seven selected papers, each with the figure that tells the story.",
            "三维视觉、生成模型与以人为中心的 AI。七篇代表作，每篇配一张最能说明问题的图。"
          )}
          right={
            <a
              href="https://scholar.google.com/citations?user=6TxMnK4AAAAJ&hl"
              target="_blank"
              rel="noopener noreferrer"
              className="t-label inline-flex items-center gap-1 whitespace-nowrap border border-[var(--accent)] px-4 py-2 font-bold t-accent transition-colors hover:bg-[var(--accent)] hover:text-[var(--color-bg)]"
            >
              Google Scholar <ArrowUpRight className="h-3 w-3" />
            </a>
          }
        />

        <ol className="flex min-h-0 flex-1 flex-col border-t border-[var(--color-ink)]">
          {papers.map((paper, idx) => (
            <PaperRow key={paper.title} paper={paper} index={String(idx + 1).padStart(2, "0")} i={idx} />
          ))}
        </ol>
      </section>
    </PageTransition>
  );
}

function PaperRow({ paper, index, i }: { paper: Paper; index: string; i: number }) {
  const [broken, setBroken] = useState(false);
  const showFigure = paper.figure && !broken;
  const accepted = paper.venue === "NeurIPS";

  return (
    <motion.li
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 + i * 0.05, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="group grid flex-1 grid-cols-[2rem_1fr] items-center gap-x-4 gap-y-1 border-b border-[var(--color-line)] py-2 transition-colors hover:bg-accent-soft md:grid-cols-[2rem_6.5rem_7.5rem_1fr_11rem] md:gap-x-6 md:px-2"
    >
      <span className="t-label t-accent font-bold">{index}</span>

      {/* Figure */}
      <div className="hidden aspect-[16/10] overflow-hidden border border-[var(--color-line)] bg-white md:block">
        {showFigure ? (
          <img src={paper.figure} alt={paper.name} loading="lazy" referrerPolicy="no-referrer" onError={() => setBroken(true)} className="zoom-img h-full w-full object-contain" />
        ) : (
          <div className="flex h-full w-full items-end bg-[var(--accent)] p-2 text-white">
            <span className="font-display text-sm font-extrabold leading-none tracking-tight">{paper.name}</span>
          </div>
        )}
      </div>

      {/* Venue */}
      <div className="col-start-2 md:col-start-auto">
        <div className="t-label t-label-ink font-bold">{paper.venue} {paper.year}</div>
        <span
          className="t-label mt-1 inline-block px-2 py-0.5"
          style={accepted ? { background: "var(--accent)", color: "var(--color-bg)" } : { border: "1px solid var(--color-line)" }}
        >
          {paper.status}
        </span>
      </div>

      {/* Title + summary */}
      <div className="col-start-2 min-w-0 md:col-start-auto">
        <h2 className="t-h3 leading-tight">{paper.name}<span className="t-body ml-2 text-[12px] font-normal">{paper.tags.join(" · ")}</span></h2>
        <p className="mt-0.5 line-clamp-1 text-[12.5px] font-medium leading-snug text-[var(--color-ink)]">{paper.title}</p>
        <p className="t-body mt-0.5 line-clamp-2 text-[12.5px] leading-snug">{paper.summary}</p>
      </div>

      {/* Links */}
      <div className="col-start-2 flex flex-wrap gap-x-4 gap-y-1 md:col-start-auto md:justify-end">
        {paper.links.length === 0 && <span className="t-label opacity-50">—</span>}
        {paper.links.map((l) => (
          <a key={l.name} href={l.url} target="_blank" rel="noopener noreferrer" className="t-label t-accent link-line font-bold">
            {l.name} ↗
          </a>
        ))}
      </div>
    </motion.li>
  );
}
