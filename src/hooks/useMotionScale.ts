import { useEffect, useState } from 'react';

/**
 * How much travel a reveal gets at this viewport width.
 *
 * A 30px rise reads as a considered arrival on a 1440px desktop and as a jolt
 * on a 390px phone, where the same element occupies a third of the screen.
 * Scaling the distance (rather than switching animation off on small screens)
 * keeps every device animated while keeping the motion proportional — and
 * short travel is also what keeps reveals cheap on mobile GPUs.
 *
 * One shared resize listener serves every subscriber, so a page with a hundred
 * animated items still only measures the viewport once per resize.
 */
function measure(): number {
  if (typeof window === 'undefined') return 1;
  const width = window.innerWidth;
  if (width < 480) return 0.5;
  if (width < 640) return 0.62;
  if (width < 1024) return 0.8;
  return 1;
}

let current = measure();
const listeners = new Set<(value: number) => void>();

function broadcast() {
  const next = measure();
  if (next === current) return;
  current = next;
  listeners.forEach((listener) => listener(next));
}

export function useMotionScale(): number {
  const [scale, setScale] = useState(current);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    listeners.add(setScale);
    if (listeners.size === 1) window.addEventListener('resize', broadcast, { passive: true });
    broadcast();
    setScale(current);
    return () => {
      listeners.delete(setScale);
      if (listeners.size === 0) window.removeEventListener('resize', broadcast);
    };
  }, []);

  return scale;
}