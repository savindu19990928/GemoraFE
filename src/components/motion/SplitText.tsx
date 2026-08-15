import React from 'react';
import { motion } from 'framer-motion';
import { EASE_SILK, staggerParent, VIEWPORT_SOFT } from '../../utils/motion';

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

const WORD = {
  hidden: { opacity: 0, y: '0.5em', filter: 'blur(6px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.6, ease: EASE_SILK }
  }
};

/**
 * Reveals a headline word by word. On a phone, where a heading is often the
 * only thing on screen, this is what makes the section feel like it arrives
 * rather than simply being there.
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

  return (
    <Tag
      id={id}
      variants={staggerParent(step, delay)}
      initial="hidden"
      {...onMount ? { animate: 'visible' } : { whileInView: 'visible', viewport: VIEWPORT_SOFT }}
      className={className}
      aria-label={text}>
      
      {words.map((word, i) => {
        const clean = word.replace(/[^\p{L}\p{N}-]/gu, '').toLowerCase();
        const accent = marks.includes(clean);
        return (
          <motion.span
            key={`${word}-${i}`}
            variants={WORD}
            aria-hidden="true"
            className={`mr-[0.26em] inline-block ${accent ? highlightClassName : ''}`}>
            
            {word}
          </motion.span>);

      })}
    </Tag>);

}