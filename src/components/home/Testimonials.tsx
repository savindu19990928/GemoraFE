import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeftIcon, ArrowRightIcon, QuoteIcon } from 'lucide-react';
import { SectionHeading } from '../SectionHeading';
import { TESTIMONIALS } from '../../data/site';

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const go = useCallback((next: number) => {
    setDirection(next > index ? 1 : -1);
    setIndex((next + TESTIMONIALS.length) % TESTIMONIALS.length);
  }, [index]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDirection(1);
      setIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 7000);
    return () => clearTimeout(timer);
  }, [index]);

  const active = TESTIMONIALS[index];

  return (
    <section
      className="texture-weave border-y border-steel bg-coal py-20 lg:py-28"
      aria-labelledby="testimonials-heading">
      
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Testimonials"
          align="center"
          title={<span id="testimonials-heading">Trusted by teams who reorder</span>} />
        

        <div className="relative mx-auto mt-14 max-w-3xl">
          <QuoteIcon
            className="absolute -top-6 left-1/2 h-10 w-10 -translate-x-1/2 text-gold/30"
            aria-hidden="true" />
          
          <div className="min-h-[240px] sm:min-h-[220px]">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.blockquote
                key={active.name}
                custom={direction}
                initial={{ opacity: 0, x: direction * 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction * -40 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="pt-10 text-center">
                
                <p className="font-display text-2xl font-light leading-relaxed text-cream sm:text-[28px]">
                  “{active.quote}”
                </p>
                <footer className="mt-8">
                  <span className="block text-[13px] tracking-wide text-gold">{active.name}</span>
                  <span className="mt-1 block text-[11px] uppercase tracking-[0.14em] text-mist">
                    {active.role}
                  </span>
                </footer>
              </motion.blockquote>
            </AnimatePresence>
          </div>

          <div className="mt-10 flex items-center justify-center gap-6">
            <button
              type="button"
              onClick={() => go(index - 1)}
              aria-label="Previous testimonial"
              className="border border-steel p-2.5 text-mist transition hover:border-gold hover:text-gold">
              
              <ArrowLeftIcon className="h-4 w-4" />
            </button>
            <div className="flex items-center gap-2">
              {TESTIMONIALS.map((item, i) =>
              <button
                key={item.name}
                type="button"
                onClick={() => go(i)}
                aria-label={`Show testimonial from ${item.name}`}
                aria-current={i === index}
                className={`h-1.5 transition-all duration-500 ${
                i === index ? 'w-8 bg-gold' : 'w-3 bg-steel hover:bg-mist/60'}`
                } />

              )}
            </div>
            <button
              type="button"
              onClick={() => go(index + 1)}
              aria-label="Next testimonial"
              className="border border-steel p-2.5 text-mist transition hover:border-gold hover:text-gold">
              
              <ArrowRightIcon className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>);

}