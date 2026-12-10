"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { manifesto } from "@/lib/content";

/**
 * A full-screen statement. The section is taller than the screen; its stage stays pinned
 * while the words light up one by one with the reader's own scroll (no hijacking).
 */
export function Manifesto() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion() ?? false;
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  const words = manifesto.flatMap((line, l) => line.split(" ").map((w) => ({ w, l })));
  const total = words.length;

  return (
    <section ref={ref} aria-label="Manifesto" className={`relative -mb-[22svh] ${reduce ? "" : "h-[190svh]"}`}>
      <div className="px-gutter sticky top-0 flex h-svh flex-col justify-center overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[min(90vw,60rem)] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(closest-side,rgb(65_105_225/0.12),transparent)]" />
        <p className="label relative mb-10 text-fg-2">
          Beyond the story
        </p>
        <p className="headline relative text-[clamp(2.25rem,5.4vw,6.5rem)] uppercase leading-[1.02] tracking-[-0.035em]">
          {manifesto.map((line, l) => (
            <span key={l} className={`block ${l === 1 ? "text-accent-2" : ""}`}>
              {words
                .map((x, i) => ({ ...x, i }))
                .filter((x) => x.l === l)
                .map(({ w, i }) => (
                  <Word key={i} word={w} progress={scrollYProgress} range={[i / total, (i + 1) / total]} reduce={reduce} />
                ))}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}

function Word({ word, progress, range, reduce }: { word: string; progress: MotionValue<number>; range: [number, number]; reduce: boolean }) {
  // Words finish lighting up by 80% of the section, so the full statement holds for a moment.
  const opacity = useTransform(progress, [range[0] * 0.8, range[1] * 0.8], reduce ? [1, 1] : [0.12, 1]);
  const y = useTransform(progress, [range[0] * 0.8, range[1] * 0.8], reduce ? [0, 0] : [12, 0]);
  return (
    <motion.span style={{ opacity, y }} className="mr-[0.26em] inline-block">
      {word}
    </motion.span>
  );
}
