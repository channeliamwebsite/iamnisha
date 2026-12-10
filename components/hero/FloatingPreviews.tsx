"use client";

import { useRef, useState, type CSSProperties } from "react";
import { AnimatePresence, motion, useTransform, type MotionValue } from "motion/react";
import { ventures, type Venture } from "@/lib/content";
import { ease, easeExpo, intro } from "@/lib/motion";
import { PreviewCard } from "./PreviewCard";

/**
 * Placement around the portrait (percent of the hero). Cards sit beside and above the head —
 * never over the face or the headline. `depth` drives size, parallax and drift: nearer cards
 * move more. `side` turns each card toward the centre.
 */
const layout = [
  { lg: [5, 22], md: [5, 20], depth: 0.75, side: -1, drift: 22, period: 11 },
  { lg: [24, 13], md: [30, 12], depth: 1, side: -1, drift: -18, period: 13 },
  { lg: [68, 12], md: [64, 18], depth: 0.85, side: 1, drift: 20, period: 12 },
  { lg: [80, 40], md: [73, 36], depth: 1.15, side: 1, drift: -24, period: 14 },
] as const;

type Props = { mx: MotionValue<number>; my: MotionValue<number>; reduce: boolean; /** pause the drift */ still: boolean };

export function FloatingPreviews({ mx, my, reduce, still }: Props) {
  const [active, setActive] = useState<number | null>(null);

  return (
    <div className="pointer-events-none absolute inset-0 hidden md:block" aria-label="Ventures" role="list">
      {ventures.map((venture, i) => (
        <FloatingCard
          key={venture.index}
          i={i}
          venture={venture}
          mx={mx}
          my={my}
          reduce={reduce}
          still={still}
          active={active}
          setActive={setActive}
        />
      ))}
    </div>
  );
}

function FloatingCard({
  i,
  venture,
  mx,
  my,
  reduce,
  still,
  active,
  setActive,
}: Props & { i: number; venture: Venture; active: number | null; setActive: (i: number | null) => void }) {
  const spot = layout[i];
  const isActive = active === i;
  const dimmed = active !== null && !isActive;
  // Other cards step away from the one in focus.
  const away = active === null || isActive ? 0 : Math.sign(spot.lg[0] - layout[active].lg[0]) * 36;
  const rightAligned = spot.lg[0] > 60;
  const lastPointer = useRef<string>("mouse");

  // Mouse parallax: nearer cards travel further.
  const px = useTransform(mx, (v) => v * 22 * spot.depth);
  const py = useTransform(my, (v) => v * 12 * spot.depth);

  const style = {
    "--l": `${spot.lg[0]}%`,
    "--t": `${spot.lg[1]}%`,
    "--lmd": `${spot.md[0]}%`,
    "--tmd": `${spot.md[1]}%`,
    zIndex: isActive ? 40 : Math.round(spot.depth * 10),
  } as CSSProperties;

  return (
    <motion.div
      role="listitem"
      style={{ ...style, x: px, y: py }}
      className="absolute left-(--lmd) top-(--tmd) w-[clamp(150px,24vw,210px)] lg:left-(--l) lg:top-(--t) lg:w-[clamp(160px,14vw,270px)]"
    >
      {/* Entrance: each card arrives from its own side */}
      <motion.div
        initial={reduce ? false : { opacity: 0, x: spot.side * 160, scale: 0.9 }}
        animate={{ opacity: 1, x: 0, scale: 1 }}
        transition={{ delay: intro.previews + i * 0.12, duration: 1.4, ease: easeExpo }}
      >
        {/* Continuous drift — slow, different period per card for depth */}
        <motion.div
          animate={still ? { x: 0, y: 0 } : { x: [0, spot.drift, 0], y: [0, -6, 0] }}
          transition={still ? { duration: 0.8, ease } : { duration: spot.period, repeat: Infinity, ease: "easeInOut" }}
        >
          <motion.a
            href={venture.href}
            className="pointer-events-auto block outline-none"
            style={{ transformPerspective: 1200 }}
            onPointerDown={(e) => (lastPointer.current = e.pointerType)}
            onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
            onPointerLeave={(e) => e.pointerType === "mouse" && setActive(null)}
            onFocus={(e) => e.currentTarget.matches(":focus-visible") && setActive(i)}
            onBlur={() => setActive(null)}
            onClick={(e) => {
              // Touch: first tap opens the card's details, second tap follows the link.
              if (!isActive && lastPointer.current !== "mouse") {
                e.preventDefault();
                setActive(i);
              }
            }}
            animate={{
              rotateY: isActive ? 0 : spot.side * -14,
              scale: (isActive ? 1.14 : 1) * (0.86 + 0.14 * spot.depth),
              opacity: dimmed ? 0.28 : spot.depth < 0.8 ? 0.75 : 1,
              x: away,
            }}
            transition={{ duration: 0.7, ease }}
            aria-label={`${venture.title} — ${venture.tagline}. ${venture.description}`}
          >
            <PreviewCard venture={venture} active={isActive} sizes="(min-width: 1024px) 18vw, 26vw" />
          </motion.a>

          <AnimatePresence>
            {isActive && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.45, ease }}
                className={`pointer-events-none absolute top-full mt-5 w-[17rem] border border-line bg-ink-2/95 p-4 backdrop-blur-md ${
                  rightAligned ? "right-0" : "left-0"
                }`}
              >
                <p className="label flex justify-between text-fg-2">
                  <span>{venture.index} / Venture</span>
                  <span className="text-accent-2">{venture.tagline}</span>
                </p>
                <p className="headline mt-3 text-[1.375rem] leading-tight">{venture.title}</p>
                <p className="mt-2 text-[0.8125rem] leading-relaxed text-fg-2">{venture.description}</p>
                <p className="label mt-4 text-fg">Explore venture →</p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
