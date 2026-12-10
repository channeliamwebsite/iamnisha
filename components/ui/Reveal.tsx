"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
import { ease, easeExpo } from "@/lib/motion";

/** Fades content up once, when it enters the viewport. */
export function Reveal({
  children,
  delay = 0,
  className,
  y = 24,
  as = "div",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  y?: number;
  /** Render as a list item inside <ul>/<ol>. */
  as?: "div" | "li";
}) {
  const reduce = useReducedMotion();
  const Comp = as === "li" ? motion.li : motion.div;
  return (
    <Comp
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ delay, duration: 1, ease }}
    >
      {children}
    </Comp>
  );
}

/**
 * Section heading: each line rises out of a mask when it enters the viewport.
 * Pass lines as an array; `accent` marks supporting lines set in muted grey.
 */
export function SplitHeading({
  lines,
  as: Tag = "h2",
  className = "",
  accent = [],
}: {
  lines: string[];
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  accent?: number[];
}) {
  const reduce = useReducedMotion();
  return (
    <Tag className={`headline ${className}`}>
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden pb-[0.08em]">
          <motion.span
            className={`block ${accent.includes(i) ? "text-fg-2" : ""}`}
            initial={reduce ? false : { y: "105%" }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, margin: "0px 0px -10% 0px" }}
            transition={{ delay: i * 0.09, duration: 1.2, ease: easeExpo }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

/** "01 — Label" eyebrow used to open every section. */
export function SectionLabel({ index, children }: { index: string; children: ReactNode }) {
  return (
    <motion.p
      className="label flex items-center gap-4 text-fg-2"
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.9, ease }}
    >
      <span className="text-accent-2">{index}</span>
      {children}
    </motion.p>
  );
}
