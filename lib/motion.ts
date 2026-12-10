/** Shared motion tokens: one easing family and one intro timeline for the whole site. */
export const ease = [0.22, 1, 0.36, 1] as const; // cinematic ease-out
export const easeExpo = [0.16, 1, 0.3, 1] as const;

/**
 * Intro timeline (seconds). The CSS curtain (Hero) starts lifting at 0.4s and is gone by 0.8s;
 * the portrait starts opening underneath it so the largest image paints early.
 */
export const intro = {
  portrait: 0.3,
  nav: 0.75,
  copy: 0.8,
  previews: 1.05,
};
