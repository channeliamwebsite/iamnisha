"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { chapters, type Chapter } from "@/lib/content";
import { ease, easeExpo } from "@/lib/motion";
import { SectionLabel, SplitHeading } from "@/components/ui/Reveal";

/**
 * "From telling stories to building ecosystems" — five chapters.
 * Desktop: the text scrolls, the picture stage stays pinned and changes with the chapter in view.
 * Mobile: each chapter carries its own picture, in reading order.
 */
export function Journey() {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion() ?? false;

  return (
    <section id="about" aria-labelledby="about-title" className="relative py-[clamp(5rem,12vw,10rem)]">
      <div className="px-gutter">
        <SectionLabel index="02">The journey beyond journalism</SectionLabel>
        <div id="about-title">
          <SplitHeading
            lines={["From telling stories", "to building ecosystems."]}
            accent={[1]}
            className="mt-8 max-w-5xl text-[clamp(2.75rem,7vw,7rem)]"
          />
        </div>
      </div>

      <div className="px-gutter mt-[clamp(3rem,8vw,7rem)] lg:grid lg:grid-cols-[1fr_1.1fr] lg:gap-[6vw]">
        {/* Chapters */}
        <ol>
          {chapters.map((c, i) => (
            <ChapterText key={c.index} chapter={c} index={i} onActive={setActive} />
          ))}
        </ol>

        {/* Pinned stage (desktop) */}
        <div className="hidden lg:block">
          <div className="sticky top-0 flex h-svh items-center">
            <div className="relative aspect-[4/5] w-full overflow-hidden border border-line bg-card">
              <AnimatePresence initial={false}>
                <motion.div
                  key={active}
                  className="absolute inset-0"
                  initial={reduce ? { opacity: 0, zIndex: 1 } : { clipPath: "inset(100% 0 0 0)", zIndex: 1 }}
                  animate={reduce ? { opacity: 1, zIndex: 1 } : { clipPath: "inset(0% 0 0 0)", zIndex: 1 }}
                  exit={{ opacity: 0.999, zIndex: 0 }}
                  transition={{ duration: 1.1, ease: easeExpo }}
                >
                  <motion.div
                    className="absolute inset-0"
                    initial={reduce ? false : { scale: 1.15 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 1.6, ease: easeExpo }}
                  >
                    <Image
                      src={chapters[active].image.src}
                      alt={chapters[active].image.alt}
                      fill
                      sizes="45vw"
                      className="object-cover"
                    />
                  </motion.div>
                  <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-ink/20" />
                </motion.div>
              </AnimatePresence>

              {/* Chapter index overlay */}
              <div className="absolute inset-x-0 bottom-0 z-10 flex items-end justify-between p-6">
                <ul className="label flex gap-3">
                  {chapters.map((c, i) => (
                    <li
                      key={c.index}
                      className={`transition-colors duration-500 ${i === active ? "text-fg" : "text-fg/35"}`}
                      aria-current={i === active ? "step" : undefined}
                    >
                      {c.index}
                    </li>
                  ))}
                </ul>
                <AnimatePresence mode="wait">
                  <motion.p
                    key={active}
                    className="label text-accent-2"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.4, ease }}
                  >
                    {chapters[active].years}
                  </motion.p>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ChapterText({ chapter, index, onActive }: { chapter: Chapter; index: number; onActive: (i: number) => void }) {
  const ref = useRef<HTMLLIElement>(null);
  // The chapter whose middle crosses the centre of the screen is the active one.
  const inView = useInView(ref, { margin: "-45% 0px -45% 0px" });
  const reduce = useReducedMotion();

  useEffect(() => {
    if (inView) onActive(index);
  }, [inView, index, onActive]);

  return (
    <li ref={ref} className="flex min-h-[70svh] flex-col justify-center border-t border-line py-14 first:border-t-0 lg:min-h-svh lg:py-0">
      {/* Mobile picture */}
      <div className="relative mb-8 aspect-[4/3] overflow-hidden border border-line lg:hidden">
        <Image src={chapter.image.src} alt={chapter.image.alt} fill sizes="100vw" className="object-cover" />
        <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/70 to-transparent" />
      </div>

      <motion.div
        initial={reduce ? false : { opacity: 0.25 }}
        animate={{ opacity: inView || reduce ? 1 : 0.25 }}
        transition={{ duration: 0.6, ease }}
        className="max-lg:!opacity-100"
      >
        <p className="label flex items-center gap-3">
          <span className="text-accent-2">{chapter.index}</span>
          <span aria-hidden className="h-px w-8 bg-line" />
          <span className="text-fg-2">{chapter.years}</span>
        </p>
        <h3 className="display mt-6 text-[clamp(2.5rem,5vw,4.5rem)]">{chapter.title}</h3>
        <p className="mt-6 max-w-md text-[1.0625rem] leading-relaxed text-fg-2">{chapter.text}</p>
      </motion.div>
    </li>
  );
}
