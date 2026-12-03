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

/** Compact page head: index + label, title with accent dot, lead on the right. */
export function PageHead({
  index,
  label,
  title,
  lead,
  right,
}: {
  index: string;
  label: string;
  title: string;
  lead?: string;
  right?: ReactNode;
}) {
  return (
    <header className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
      <div>
        <p className="t-label flex items-center">
          <span className="t-accent font-bold">{index}</span>
          <span className="mx-3 inline-block h-px w-8 bg-[var(--accent)] opacity-50" />
          {label}
        </p>
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="t-title mt-3"
        >
          {title}
          <span className="t-accent">.</span>
        </motion.h1>
      </div>
      {lead && <p className="t-body max-w-md pb-1">{lead}</p>}
      {right}
    </header>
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
      className="t-label t-accent link-line font-bold"
    >
      {children}
    </a>
  );
}
