"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { timeline } from "@/lib/content";
import { Reveal, SectionLabel, SplitHeading } from "@/components/ui/Reveal";

/**
 * Career timeline.
 * Desktop (≥1024px): a pinned stage whose track moves sideways as the reader scrolls down —
 * the section's height equals the track's travel, so native scrolling drives it.
 * Below 1024px: a vertical timeline.
 */
export function Timeline() {
  return (
    <section id="journey" aria-label="Career timeline">
      <HorizontalTimeline />
      <VerticalTimeline />
    </section>
  );
}

function Intro({ compact = false }: { compact?: boolean }) {
  return (
    <div className={compact ? "" : "flex w-[min(34rem,40vw)] shrink-0 flex-col justify-center pr-[6vw]"}>
      <SectionLabel index="04">Career timeline</SectionLabel>
      <div>
        <SplitHeading lines={["Twenty-four years.", "One direction."]} accent={[1]} className="mt-8 text-[clamp(2.25rem,4.6vw,4.75rem)]" />
      </div>
      <p className="mt-8 max-w-sm text-[0.9375rem] leading-relaxed text-fg-2">
        From journalism to platforms, programmes and partnerships — across India and the UAE.
      </p>
    </div>
  );
}

function HorizontalTimeline() {
  const section = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [travel, setTravel] = useState(0);

  useLayoutEffect(() => {
    const measure = () => {
      if (track.current) setTravel(Math.max(0, track.current.scrollWidth - window.innerWidth));
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (track.current) ro.observe(track.current);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -travel]);
  const line = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div ref={section} className="relative hidden lg:block" style={{ height: `calc(100svh + ${travel}px)` }}>
      <div className="sticky top-0 flex h-svh items-center overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute -left-[20vw] top-1/2 aspect-square w-[70vw] -translate-y-1/2 bg-[radial-gradient(closest-side,rgb(65_105_225/0.12),transparent)]" />

        <motion.div ref={track} style={{ x }} className="px-gutter relative flex h-full items-center">
          <Intro />

          <ol className="relative flex">
            {/* Rail + progress */}
            <span aria-hidden className="absolute inset-x-0 top-[3.25rem] h-px bg-line" />
            <motion.span aria-hidden style={{ scaleX: line }} className="absolute inset-x-0 top-[3.25rem] h-px origin-left bg-accent-2/70" />
            {timeline.map((t, i) => (
              <li key={i} className="relative w-[clamp(15rem,19vw,19rem)] shrink-0 pr-10">
                <p className="text-[2.5rem] font-light tabular-nums leading-none tracking-[-0.04em] text-fg">{t.year}</p>
                <span aria-hidden className="relative mt-3 block size-2.5 rounded-full border border-accent-2 bg-ink" />
                <p className="label mt-8 text-fg-2">{String(i + 1).padStart(2, "0")}</p>
                <p className="mt-3 text-[1.1875rem] font-medium leading-snug tracking-[-0.015em]">{t.title}</p>
              </li>
            ))}
          </ol>
          <span className="w-[8vw] shrink-0" aria-hidden />
        </motion.div>
      </div>
    </div>
  );
}

function VerticalTimeline() {
  return (
    <div className="px-gutter py-[clamp(4rem,8vw,6rem)] lg:hidden">
      <Intro compact />
      <ol className="relative mt-14 border-l border-line pl-7">
        {timeline.map((t, i) => (
          <Reveal as="li" key={i} y={16} className="relative pb-10 last:pb-0">
            <span aria-hidden className="absolute -left-[calc(1.75rem+5px)] top-2 size-2.5 rounded-full border border-accent-2 bg-ink" />
            <p className="text-[1.75rem] font-light tabular-nums leading-none tracking-[-0.04em]">{t.year}</p>
            <p className="mt-3 text-[1.0625rem] font-medium leading-snug tracking-[-0.01em]">{t.title}</p>
          </Reveal>
        ))}
      </ol>
    </div>
  );
}
