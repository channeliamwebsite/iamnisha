"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useInView, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { hero } from "@/lib/content";
import { ease, easeExpo, intro } from "@/lib/motion";
import { useLowPower } from "@/lib/use-low-power";
import { FloatingPreviews } from "./FloatingPreviews";
import { PreviewRail } from "./PreviewRail";

/**
 * The opening scene. Desktop: a full-screen stage — portrait centre-right, ventures floating
 * around it at different depths, the identity statement bottom-left. Mobile: portrait first,
 * then the statement, then the ventures as a swipeable rail.
 */
export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion() ?? false;
  const lowPower = useLowPower();
  // Continuous motion runs only while the hero is on screen, and never on low-power devices.
  const inView = useInView(ref, { amount: 0.05 });
  const calm = reduce || lowPower;

  // Pointer parallax (fine pointers only), smoothed.
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const mx = useSpring(rawX, { stiffness: 60, damping: 20, mass: 0.6 });
  const my = useSpring(rawY, { stiffness: 60, damping: 20, mass: 0.6 });

  // Scroll: the scene recedes as the page moves on.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const portraitY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "10%"]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -80]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.55], [1, 0]);
  const glowX = useTransform(mx, (v) => v * 30);
  const portraitX = useTransform(mx, (v) => v * -8);

  const onPointerMove = (e: React.PointerEvent) => {
    if (calm || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    rawX.set(((e.clientX - r.left) / r.width) * 2 - 1);
    rawY.set(((e.clientY - r.top) / r.height) * 2 - 1);
  };

  const letters = Array.from(hero.name);

  return (
    <section
      ref={ref}
      onPointerMove={onPointerMove}
      onPointerLeave={() => {
        rawX.set(0);
        rawY.set(0);
      }}
      className="relative isolate flex min-h-svh flex-col overflow-hidden pb-14 md:block md:h-svh md:min-h-[640px] md:pb-0"
    >
      {/* ---------- Atmosphere ---------- */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_60%_0%,#111318_0%,#08090b_60%)]" />
        <motion.div
          style={{ x: glowX }}
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: intro.portrait, duration: 2.4, ease }}
          className="absolute left-1/2 top-[6%] aspect-square w-[150vw] -translate-x-1/2 bg-[radial-gradient(closest-side,rgb(65_105_225/0.30),rgb(65_105_225/0.07)_55%,transparent)] md:left-[60%] md:top-[2%] md:w-[95vh] lg:left-[57%]"
        />
        <div className="absolute left-1/2 top-[14%] aspect-square w-[70vw] -translate-x-1/2 bg-[radial-gradient(closest-side,rgb(169_191_255/0.10),transparent)] md:left-[60%] md:w-[42vh] lg:left-[57%]" />
        {/* Fine column rules */}
        <div className="absolute inset-0 hidden justify-between px-[25%] md:flex">
          <span className="w-px bg-fg/[0.04]" />
          <span className="w-px bg-fg/[0.04]" />
        </div>
        <div className="grain absolute inset-0" />
      </div>

      {/* ---------- Floating ventures (tablet & desktop) ---------- */}
      <FloatingPreviews mx={mx} my={my} reduce={reduce} still={calm || !inView} />

      {/* ---------- Portrait ---------- */}
      <motion.div
        style={{ y: portraitY, x: portraitX }}
        className="relative z-20 mx-auto mt-24 aspect-[555/1000] h-[58svh] max-h-[34rem] md:absolute md:bottom-0 md:left-[60%] md:mt-0 md:h-[74%] md:max-h-none md:-translate-x-1/2 lg:left-[57%] lg:h-[91%]"
      >
        <motion.div
          initial={reduce ? false : { clipPath: "inset(100% 0% 0% 0%)" }}
          animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
          transition={{ delay: intro.portrait, duration: 1.7, ease: easeExpo }}
          className="relative h-full w-full [mask-image:linear-gradient(to_bottom,#000_70%,transparent_99%)]"
        >
          <motion.div
            initial={reduce ? false : { scale: 1.14 }}
            animate={{ scale: 1 }}
            transition={{ delay: intro.portrait, duration: 2.4, ease: easeExpo }}
            className="relative h-full w-full origin-bottom"
          >
            <Image
              src={hero.portrait.src}
              alt={hero.portrait.alt}
              fill
              preload
              sizes="(min-width: 1024px) 34vw, (min-width: 768px) 50vw, 70vw"
              className="object-contain object-bottom"
            />
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Mobile facts, beside the portrait */}
      <motion.ul
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: intro.copy, duration: 1 }}
        className="label px-gutter absolute top-24 z-30 space-y-1.5 text-[0.625rem] text-fg-2 md:hidden"
      >
        {hero.facts.map((f) => (
          <li key={f}>{f}</li>
        ))}
      </motion.ul>

      {/* Scrim: keeps the statement legible and lets the stage dissolve into the next section */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 z-[25] hidden h-[50%] bg-gradient-to-t from-ink via-ink/55 to-transparent md:block" />

      {/* ---------- Statement ---------- */}
      <motion.div
        style={{ y: copyY, opacity: copyOpacity }}
        className="px-gutter relative z-30 -mt-20 md:absolute md:bottom-[7%] md:left-0 md:mt-0 md:w-[56%] md:pr-0 lg:w-[46%]"
      >
        <p className="label flex flex-wrap items-center gap-x-3 text-fg-2">
          <motion.span
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: intro.copy, duration: 0.8 }}
          >
            {hero.label}
          </motion.span>
          <span aria-hidden className="h-px w-6 bg-accent-2/60" />
          <span className="text-fg" aria-label={hero.name}>
            {letters.map((ch, i) => (
              <motion.span
                key={i}
                aria-hidden
                className="inline-block whitespace-pre"
                initial={reduce ? false : { opacity: 0, y: 8, filter: "blur(4px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ delay: intro.copy + 0.1 + i * 0.035, duration: 0.6, ease }}
              >
                {ch}
              </motion.span>
            ))}
          </span>
        </p>

        <h1 className="display mt-5 text-[clamp(2.75rem,11.5vw,3.75rem)] md:text-[clamp(3.25rem,7vw,5rem)] lg:text-[clamp(3.5rem,5.4vw,6.25rem)]">
          <span className="sr-only">{hero.name} — </span>
          {hero.lines.map((line, i) => (
            <span key={line} className="block overflow-hidden pb-[0.06em]">
              <motion.span
                className={`block ${i === hero.lines.length - 1 ? "italic text-accent-2" : ""}`}
                initial={reduce ? false : { y: "105%" }}
                animate={{ y: 0 }}
                transition={{ delay: intro.copy + 0.25 + i * 0.1, duration: 1.2, ease: easeExpo }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: intro.copy + 0.7, duration: 1, ease }}
        >
          <p className="mt-6 max-w-sm text-[0.9375rem] leading-relaxed text-fg-2">{hero.support}</p>
          <a
            href={hero.cta.href}
            className="group relative mt-8 inline-flex h-14 items-center gap-4 overflow-hidden rounded-full border border-line bg-fg/[0.04] pl-1.5 pr-7 backdrop-blur-sm"
          >
            <span aria-hidden className="absolute inset-0 origin-left scale-x-0 bg-accent transition-transform duration-700 ease-cine group-hover:scale-x-100 group-focus-visible:scale-x-100" />
            <span className="relative grid size-11 place-items-center rounded-full bg-fg text-ink transition-transform duration-700 ease-cine group-hover:rotate-[-45deg]">
              <svg aria-hidden viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M2 8h11M9 4l4 4-4 4" />
              </svg>
            </span>
            <span className="label relative text-fg">{hero.cta.label}</span>
          </a>
        </motion.div>
      </motion.div>

      {/* ---------- Mobile ventures ---------- */}
      <PreviewRail reduce={reduce} />

      {/* ---------- Scroll cue ---------- */}
      <motion.div
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: intro.previews + 0.8, duration: 1 }}
        className="px-gutter absolute bottom-[7%] right-0 z-30 hidden flex-col items-end gap-4 md:flex"
      >
        <p className="label hidden max-w-[12rem] text-right text-fg-2 lg:block">
          (04) Ventures — hover a preview to explore
        </p>
        <div className="label flex items-center gap-3 text-fg-2">
          Scroll
          <span aria-hidden className="relative block h-12 w-px overflow-hidden bg-line">
            <span className="absolute inset-x-0 top-0 h-1/2 bg-fg [animation:scroll-cue_2.2s_var(--ease-cine)_infinite]" />
          </span>
        </div>
      </motion.div>

      {/* ---------- Intro curtain (CSS, so it can never get stuck without JavaScript) ---------- */}
      <div
        aria-hidden
        className="intro-curtain pointer-events-none fixed inset-0 z-[60] grid place-items-center bg-ink [animation:curtain_0.4s_var(--ease-cine)_0.4s_forwards]"
      >
        <span className="block h-px w-[min(30vw,18rem)] origin-left bg-fg/40 [animation:line-draw_0.45s_var(--ease-cine)_both]" />
      </div>
    </section>
  );
}
