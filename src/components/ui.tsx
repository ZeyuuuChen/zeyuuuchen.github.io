import { motion } from "motion/react";
import type { ReactNode } from "react";

/** Fade-up on enter; the single motion primitive used across the site. */
export function Reveal({
  children,
  delay = 0,
  className = "",
  y = 24,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  y?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8% 0px" }}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Full-screen page opener. Every page starts with one:
 * index + label (L3), giant title (L0), lead sentence (L2), optional footer slot.
 */
export function Hero({
  index,
  label,
  title,
  lead,
  children,
  aside,
}: {
  index: string;
  label: string;
  title: string;
  lead?: string;
  children?: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <section className="page-pad relative flex min-h-[calc(100svh-4rem)] flex-col justify-between pb-10 pt-10 md:pb-14">
      <div className="flex items-center justify-between">
        <span className="t-label">
          <span className="t-label-ink">{index}</span>
          <span className="mx-3 inline-block h-px w-8 align-middle bg-[var(--color-line)]" />
          {label}
        </span>
        {aside}
      </div>

      <div>
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="t-display"
        >
          {title}
        </motion.h1>
        {lead && (
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="t-lead mt-8 max-w-2xl text-[var(--color-ink-light)] md:mt-10"
          >
            {lead}
          </motion.p>
        )}
      </div>

      <div className="mt-12 flex flex-wrap items-end justify-between gap-6 border-t border-[var(--color-line)] pt-5">
        {children}
        <a href="#content" onClick={(e) => { e.preventDefault(); document.getElementById("content")?.scrollIntoView({ behavior: "smooth" }); }} className="t-label hover:text-[var(--color-ink)] transition-colors">
          Scroll ↓
        </a>
      </div>
    </section>
  );
}

export function Pill({ children }: { children: ReactNode }) {
  return (
    <span className="t-label rounded-full border border-[var(--color-line)] px-3 py-1">{children}</span>
  );
}

export function TextLink({ href, children, external = true }: { href: string; children: ReactNode; external?: boolean }) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="t-label t-label-ink link-line"
    >
      {children}
    </a>
  );
}
