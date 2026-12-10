"use client";

import { motion } from "motion/react";
import { ventures } from "@/lib/content";
import { ease, intro } from "@/lib/motion";
import { PreviewCard } from "./PreviewCard";

/** Mobile: the ventures as a swipeable rail — every detail visible, nothing hover-only. */
export function PreviewRail({ reduce }: { reduce: boolean }) {
  return (
    <div className="relative z-30 mt-12 md:hidden">
      <p className="label px-gutter mb-4 flex justify-between text-fg-2">
        <span>The ventures</span>
        <span aria-hidden>Swipe →</span>
      </p>
      <ul className="no-scrollbar px-gutter flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-(--gutter) pb-2">
        {ventures.map((v, i) => (
          <motion.li
            key={v.index}
            initial={reduce ? false : { opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: intro.previews + i * 0.08, duration: 1, ease }}
            className="w-[78%] max-w-[20rem] shrink-0 snap-start"
          >
            <a href={v.href} className="block">
              <PreviewCard venture={v} sizes="80vw" />
              <p className="label mt-4 text-accent-2">{v.tagline}</p>
              <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-fg-2">{v.description}</p>
              <p className="label mt-3 text-fg">Explore →</p>
            </a>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}
