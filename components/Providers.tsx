"use client";

import { MotionConfig } from "motion/react";
import type { ReactNode } from "react";

/**
 * reducedMotion="user": when the visitor asks for reduced motion, Motion skips transform and
 * layout animations site-wide (opacity fades remain) — including entrances the server rendered.
 */
export function Providers({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
