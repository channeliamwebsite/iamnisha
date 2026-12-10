"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { ventureLogos, ventures, type Venture } from "@/lib/content";
import { trimLogo } from "@/lib/cloudinary";
import { SectionLabel, SplitHeading } from "@/components/ui/Reveal";

/** Each venture's own light, so the four showcases read as distinct worlds. */
const tints = ["65 105 225", "214 92 138", "230 168 72", "94 190 170"];

/**
 * Four full-bleed showcases that stack: each card pins under the navigation and the next
 * one slides over it, while the cards beneath recede slightly. Plain sticky positioning —
 * the reader's scroll drives everything.
 */
export function Ventures() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  return (
    <section id="ventures" aria-labelledby="ventures-title" className="py-[clamp(5rem,12vw,10rem)]">
      <div className="px-gutter">
        <SectionLabel index="03">The ecosystem</SectionLabel>
        <div id="ventures-title">
          <SplitHeading
            lines={["Ideas become movements", "when people come together."]}
            accent={[1]}
            className="mt-8 max-w-6xl text-[clamp(2.75rem,7vw,7rem)]"
          />
        </div>
      </div>

      <div ref={ref} className="px-gutter mt-[clamp(3rem,7vw,6rem)]">
        {ventures.map((v, i) => (
          <VentureCard key={v.index} venture={v} i={i} total={ventures.length} progress={scrollYProgress} />
        ))}
      </div>
    </section>
  );
}

function VentureCard({ venture, i, total, progress }: { venture: Venture; i: number; total: number; progress: MotionValue<number> }) {
  const reduce = useReducedMotion();
  // Cards underneath shrink a little as later cards cover them.
  const scale = useTransform(progress, [i / total, 1], [1, reduce ? 1 : 1 - (total - 1 - i) * 0.045]);
  const dim = useTransform(progress, [i / total, (i + 1) / total], [0, i < total - 1 ? 0.5 : 0]);
  const tint = tints[i % tints.length];

  return (
    <div className="sticky top-[max(4.5rem,8svh)] h-[min(80svh,52rem)] min-h-[34rem] pb-6">
      <motion.a
        href={venture.href}
        style={{ scale }}
        className="group relative flex h-full origin-top flex-col justify-between overflow-hidden border border-line bg-card p-[clamp(1.25rem,3vw,3rem)]"
      >
        <Image
          src={venture.image}
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-70 transition-[transform,opacity] duration-[1.6s] ease-cine group-hover:scale-105 group-hover:opacity-90"
        />
        {/* Venture light + legibility gradient */}
        <span
          aria-hidden
          className="absolute inset-0"
          style={{
            background: `linear-gradient(to top, #08090b 8%, rgb(8 9 11 / 0.55) 45%, rgb(8 9 11 / 0.15)), radial-gradient(80% 60% at 85% 0%, rgb(${tint} / 0.35), transparent 70%)`,
          }}
        />
        <motion.span aria-hidden style={{ opacity: dim }} className="pointer-events-none absolute inset-0 bg-ink" />

        <div className="relative flex items-start justify-between gap-6">
          <p className="label flex items-center gap-2.5 text-fg/80">
            <span aria-hidden className="size-1.5 rounded-full" style={{ backgroundColor: `rgb(${tint})`, boxShadow: `0 0 12px rgb(${tint})` }} />
            <span className="text-fg">{venture.index}</span> / {String(total).padStart(2, "0")} — {venture.tagline}
          </p>
          <span className="relative block h-10 w-28 sm:h-12 sm:w-36">
            <Image src={trimLogo(ventureLogos[venture.index])} alt={`${venture.title} logo`} fill sizes="144px" className="object-contain object-right" />
          </span>
        </div>

        <div className="relative grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <h3 className="display text-[clamp(2.75rem,8vw,8.5rem)] leading-[0.9]">{venture.title}</h3>
          <div className="lg:pb-3">
            <p className="max-w-md text-[0.9375rem] leading-relaxed text-fg/80 sm:text-base">{venture.description}</p>
            <span className="label mt-8 inline-flex items-center gap-4 text-fg">
              <span
                className="grid size-11 place-items-center rounded-full border border-fg/30 transition-[background-color,border-color,transform] duration-500 ease-cine group-hover:-rotate-45 group-hover:border-transparent group-hover:bg-(--tint)"
                style={{ ["--tint" as string]: `rgb(${tint})` }}
              >
                <svg aria-hidden viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M2 8h11M9 4l4 4-4 4" />
                </svg>
              </span>
              Explore project
            </span>
          </div>
        </div>
      </motion.a>
    </div>
  );
}
