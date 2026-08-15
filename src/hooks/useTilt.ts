import { useCallback } from 'react';
import { useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import { useMediaQuery } from './useMediaQuery';
import { SPRING_TILT } from '../utils/motion';

interface TiltOptions {
  /** Maximum rotation in degrees on either axis. Keep this small — 6 or under. */
  max?: number;
}

/**
 * A restrained cursor-driven 3D tilt for cards, plus the light glare that
 * tracks with it. Pointer-only: touch devices and anyone who has asked for
 * reduced motion get `enabled: false` and no listeners at all, so mobile never
 * pays for a desktop affordance.
 */
export function useTilt({ max = 5 }: TiltOptions = {}) {
  const finePointer = useMediaQuery('(pointer: fine)');
  const reduceMotion = useReducedMotion();
  const enabled = finePointer && !reduceMotion;

  // -0.5 .. 0.5, measured from the centre of the element.
  const px = useMotionValue(0);
  const py = useMotionValue(0);

  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [max, -max]), SPRING_TILT);
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-max, max]), SPRING_TILT);
  const glareX = useTransform(px, [-0.5, 0.5], ['0%', '100%']);
  const glareY = useTransform(py, [-0.5, 0.5], ['0%', '100%']);

  const onPointerMove = useCallback(
    (event: React.PointerEvent<HTMLElement>) => {
      if (!enabled) return;
      const rect = event.currentTarget.getBoundingClientRect();
      px.set((event.clientX - rect.left) / rect.width - 0.5);
      py.set((event.clientY - rect.top) / rect.height - 0.5);
    },
    [enabled, px, py]
  );

  const onPointerLeave = useCallback(() => {
    px.set(0);
    py.set(0);
  }, [px, py]);

  return { enabled, rotateX, rotateY, glareX, glareY, onPointerMove, onPointerLeave };
}