import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { PageTransition } from "../components/PageTransition";
import { Hero, Pill, Reveal, TextLink } from "../components/ui";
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
      <Hero
        index="02"
        label={t("Research", "科研")}
        title={t("Research", "科学研究")}
        lead={t(
          "3D vision, generative models and human-centered AI. Selected papers, each with the figure that tells the story.",
          "三维视觉、生成模型与以人为中心的 AI。每篇论文配一张最能说明问题的图。"
        )}
        aside={
          <a
            href="https://scholar.google.com/citations?user=6TxMnK4AAAAJ&hl"
            target="_blank"
            rel="noopener noreferrer"
            className="t-label t-label-ink link-line inline-flex items-center gap-1 whitespace-nowrap"
          >
            Google Scholar <ArrowUpRight className="h-3 w-3" />
          </a>
        }
      >
        <span className="t-label">
          {papers.length} {t("selected papers", "篇代表作")}
        </span>
      </Hero>

      <section id="content" className="page-pad">
        {papers.map((paper, idx) => (
          <PaperRow key={paper.title} paper={paper} index={String(idx + 1).padStart(2, "0")} flip={idx % 2 === 1} />
        ))}
      </section>
    </PageTransition>
  );
}

function PaperRow({ paper, index, flip }: { paper: Paper; index: string; flip: boolean }) {
  const [broken, setBroken] = useState(false);
  const showFigure = paper.figure && !broken;

  return (
    <article className="grid min-h-[80svh] items-center gap-8 border-t border-[var(--color-line)] py-16 md:grid-cols-12 md:gap-14 md:py-20">
      <Reveal className={`md:col-span-7 ${flip ? "md:order-2" : ""}`}>
        <div className="flex aspect-[16/10] items-center justify-center overflow-hidden border border-[var(--color-line)] bg-white">
          {showFigure ? (
            <img
              src={paper.figure}
              alt={paper.name}
              loading="lazy"
              referrerPolicy="no-referrer"
              onError={() => setBroken(true)}
              className="h-full w-full object-contain transition-transform duration-[1200ms] ease-out hover:scale-[1.03]"
            />
          ) : (
            <div className="flex h-full w-full flex-col justify-between bg-[var(--color-ink)] p-8 text-[var(--color-bg)]">
              <span className="font-mono text-xs uppercase tracking-[0.2em] opacity-60">{paper.venue} {paper.year}</span>
              <span className="t-display" style={{ fontSize: "clamp(2.5rem, 7vw, 6rem)" }}>{paper.name}</span>
            </div>
          )}
        </div>
      </Reveal>

      <Reveal delay={0.1} className={`md:col-span-5 ${flip ? "md:order-1" : ""}`}>
        <div className="t-label flex items-center gap-3">
          <span className="t-label-ink">{index}</span>
          <span>{paper.venue} {paper.year}</span>
          <span className="inline-block h-px w-6 bg-[var(--color-line)]" />
          <span>{paper.status}</span>
        </div>
        <h2 className="t-h2 mt-6">{paper.name}</h2>
        <h3 className="t-h3 mt-3 font-medium text-[var(--color-ink-light)]">{paper.title}</h3>
        <p className="t-body mt-5">{paper.summary}</p>
        <div className="mt-6 flex flex-wrap gap-2">
          {paper.tags.map((tag) => (
            <Pill key={tag}>{tag}</Pill>
          ))}
        </div>
        {paper.links.length > 0 && (
          <div className="mt-8 flex flex-wrap gap-6">
            {paper.links.map((l) => (
              <TextLink key={l.name} href={l.url}>{l.name} ↗</TextLink>
            ))}
          </div>
        )}
      </Reveal>
    </article>
  );
}
