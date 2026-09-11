import React, { useEffect, useRef, useState } from 'react';
import { animate } from 'framer-motion';
import { useReveal } from '../hooks/useReveal';

interface AnimatedCounterProps {
  value: string;
  className?: string;
}

/**
 * Counts up the numeric part of a stat (e.g. "1.4M", "900+") when it scrolls
 * into view. The reveal runs through `useReveal` rather than a bare
 * intersection observer: if the observer never fires — as it can on iOS
 * Safari — the stat would sit at "0" forever, which is worse than no count-up.
 */
export function AnimatedCounter({ value, className = '' }: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const revealed = useReveal(ref);
  const match = value.match(/^([\d.]+)(.*)$/);
  const target = match ? Number.parseFloat(match[1]) : null;
  const suffix = match ? match[2] : '';
  const decimals = match && match[1].includes('.') ? 1 : 0;
  const [display, setDisplay] = useState('0');

  useEffect(() => {
    if (!revealed || target === null) return;
    const controls = animate(0, target, {
      duration: 1.6,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setDisplay(latest.toFixed(decimals))
    });
    return () => controls.stop();
  }, [revealed, target, decimals]);

  return (
    <span ref={ref} className={className}>
      {target === null ? value : `${display}${suffix}`}
    </span>);

}