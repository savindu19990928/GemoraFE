import type { Transition, Variants } from 'framer-motion';

/**
 * One shared motion vocabulary for the whole site. Every reveal, stagger and
 * hover in Zevora Custom reads from this file so the timing feels like one hand made
 * it rather than thirty different components guessing.
 */

/** The house curve — a long, decelerating settle. Matches `ease-silk` in Tailwind. */
export const EASE_SILK = [0.22, 1, 0.36, 1] as const;

/** Per-item stagger, capped so the last card in a long grid is never late. */
export function staggerDelay(index: number, step = 0.09, max = 0.45): number {
  return Math.min(index * step, max);
}

/**
 * A parent that owns the rhythm of its children. Children carry only their
 * own shape; the order and spacing live here, so a heading's rule, eyebrow,
 * words and description arrive as one phrase instead of one block.
 */
export function staggerParent(step = 0.08, delay = 0): Variants {
  return {
    hidden: {},
    visible: { transition: { staggerChildren: step, delayChildren: delay } }
  };
}

/** Shared viewport config so every section triggers at the same point. Uses px margin for Safari WebKit reliability. */
export const VIEWPORT = { once: true, margin: '0px 0px -40px 0px' } as const;

/** Triggers a little earlier — for groups that need to finish before the fold. */
export const VIEWPORT_SOFT = { once: true, margin: '0px 0px -10px 0px' } as const;

/** A short, confident settle for badges and icons that should feel physical. */
export const SPRING_POP: Transition = {
  type: 'spring',
  stiffness: 420,
  damping: 26,
  mass: 0.7
};

export const SPRING_TILT: Transition = {
  type: 'spring',
  stiffness: 220,
  damping: 24,
  mass: 0.5
};