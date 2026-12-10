/** Shared motion tokens: one easing family and one intro timeline for the whole site. */
export const ease = [0.22, 1, 0.36, 1] as const; // cinematic ease-out
export const easeExpo = [0.16, 1, 0.3, 1] as const;

/** Intro timeline (seconds). The dark curtain lifts first; everything else is placed after it. */
export const intro = {
  curtain: 1.05, // curtain fully gone
  portrait: 0.55, // portrait mask starts opening
  nav: 1.0,
  copy: 1.1,
  previews: 1.35,
};
