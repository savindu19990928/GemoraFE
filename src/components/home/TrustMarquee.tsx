import React from 'react';
import { motion } from 'framer-motion';
import { TRUST_MARKS } from '../../data/site';
import { EASE_SILK } from '../../utils/motion';

interface RowProps {
  items: string[];
  reverse?: boolean;
}

function Row({ items, reverse = false }: RowProps) {
  const loop = [...items, ...items];
  return (
    <div
      className={`flex w-max items-center gap-10 px-5 sm:gap-12 ${
      reverse ? 'animate-marquee-reverse' : 'animate-marquee'}`
      }>
      
      {loop.map((mark, i) =>
      <span key={`${mark}-${i}`} className="flex items-center gap-10 whitespace-nowrap sm:gap-12">
          <span className="text-[10px] uppercase tracking-widest2 text-mist sm:text-[11px]">
            {mark}
          </span>
          <span className="h-1 w-1 shrink-0 rotate-45 bg-gold/70" aria-hidden="true" />
        </span>
      )}
    </div>);

}

/**
 * Two rows travelling against each other. The opposing directions give the
 * strip a sense of scale on a narrow screen, where a single line of marks
 * would otherwise read as static text.
 */
export function TrustMarquee() {
  const half = Math.ceil(TRUST_MARKS.length / 2);
  const offset = [...TRUST_MARKS.slice(half), ...TRUST_MARKS.slice(0, half)];

  return (
    <motion.section
      aria-label="What we produce"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: '-5% 0px -5% 0px' }}
      transition={{ duration: 0.5, ease: EASE_SILK }}
      className="texture-weave relative overflow-hidden border-y border-steel bg-coal py-4 sm:py-5">
      
      {/* Edge scrims so marks arrive and leave rather than being cut off */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-coal to-transparent sm:w-24" />
      
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-coal to-transparent sm:w-24" />
      

      <Row items={TRUST_MARKS} />
      <div className="mt-2.5 sm:mt-3">
        <Row items={offset} reverse />
      </div>
    </motion.section>);

}