import React, { useEffect, useRef } from 'react';
import { motion, type Variants } from 'framer-motion';
import { useReveal } from '../../hooks/useReveal';
import { useMotionScale } from '../../hooks/useMotionScale';
import { EASE_SILK, staggerParent } from '../../utils/motion';

type Heading = 'h1' | 'h2' | 'h3' | 'p' | 'span';

interface SplitTextProps {
  text: string;
  as?: Heading;
  className?: string;
  id?: string;
  /** Gap between words. Long headlines want a tighter step. */
  step?: number;
  delay?: number;
  /** Words rendered in the accent style — matched case-insensitively. */
  highlight?: string[];
  highlightClassName?: string;
  /** Reveal on mount rather than on scroll. */
  onMount?: boolean;
}

/** Below the tablet breakpoint the blur is dropped: animating a filter on a
 *  phone GPU stutters, and travel alone carries the same beat. */
function wordVariants(scale: number): Variants {
  const blurred = scale >= 0.7;
  return {
    hidden: { opacity: 0, y: '0.5em', ...(blurred ? { filter: 'blur(6px)' } : {}) },
    visible: {
      opacity: 1,
      y: 0,
      ...(blurred ? { filter: 'blur(0px)' } : {}),
      transition: { duration: 0.6, ease: EASE_SILK }
    }
  };
}

/**
 * Reveals a headline word by word. On a phone, where a heading is often the
 * only thing on screen, this is what makes the section feel like it arrives
 * rather than simply being there.
 *
 * The reveal is driven by `animate` rather than `whileInView` so the words —
 * which carry no state of their own — always inherit a label they can animate
 * to, including on engines where the intersection observer never fires.
 */
export function SplitText({
  text,
  as = 'h2',
  className = '',
  id,
  step = 0.045,
  delay = 0,
  highlight = [],
  highlightClassName = 'italic text-gold',
  onMount = false
}: SplitTextProps) {
  const Tag = motion[as] as typeof motion.h2;
  const marks = highlight.map((word) => word.toLowerCase());
  const words = text.split(' ');
  const scale = useMotionScale();

  const ref = useRef<HTMLHeadingElement | null>(null);
  const revealed = useReveal(ref, { immediate: onMount });
  const firstRender = useRef(true);
  useEffect(() => {
    firstRender.current = false;
  });

  const label = revealed ? 'visible' : 'hidden';
  const word = wordVariants(scale);

  return (
    <Tag
      ref={ref}
      id={id}
      variants={staggerParent(step, delay)}
      initial={firstRender.current ? 'hidden' : label}
      animate={label}
      className={className}
      aria-label={text}>
      
      {words.map((item, i) => {
        const clean = item.replace(/[^\p{L}\p{N}-]/gu, '').toLowerCase();
        const accent = marks.includes(clean);
        return (
          <motion.span
            key={`${item}-${i}`}
            variants={word}
            aria-hidden="true"
            className={`mr-[0.26em] inline-block ${accent ? highlightClassName : ''}`}>
            
            {item}
          </motion.span>);

      })}
    </Tag>);

}