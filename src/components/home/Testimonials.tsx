import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowLeftIcon, ArrowRightIcon, QuoteIcon } from 'lucide-react';
import { SectionHeading } from '../SectionHeading';
import { TESTIMONIALS } from '../../data/site';
import { EASE_SILK } from '../../utils/motion';

const AUTOPLAY_MS = 7000;

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const reduceMotion = useReducedMotion();

  const go = useCallback(
    (next: number) => {
      setDirection(next > index ? 1 : -1);
      setIndex((next + TESTIMONIALS.length) % TESTIMONIALS.length);
    },
    [index]
  );

  useEffect(() => {
    const timer = setTimeout(() => {
      setDirection(1);
      setIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, AUTOPLAY_MS);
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
          <motion.span
            initial={{ opacity: 0, scale: 0.5, rotate: -12 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
            viewport={{ once: true, margin: '0px 0px -30px 0px' }}
            transition={{ type: 'spring', stiffness: 380, damping: 24, mass: 0.7 }}
            className="absolute -top-6 left-1/2 -translate-x-1/2 text-gold/30"
            aria-hidden="true">
            
            <QuoteIcon className="h-10 w-10" />
          </motion.span>

          {/* Swipeable on touch: the quote follows the drag and settles or
               advances, so the carousel answers the gesture people try first. */}
          <div className="min-h-[260px] sm:min-h-[220px]">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.blockquote
                key={active.name}
                custom={direction}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.16}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -60) go(index + 1);else
                  if (info.offset.x > 60) go(index - 1);
                }}
                initial={{ opacity: 0, x: direction * 48, scale: 0.97 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: direction * -48, scale: 0.97 }}
                transition={{ duration: 0.45, ease: EASE_SILK }}
                className="cursor-grab pt-10 text-center active:cursor-grabbing touch-pan-y select-none">
                
                <motion.p
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.08, ease: EASE_SILK }}
                  className="select-none font-display text-2xl font-light leading-relaxed text-cream sm:text-[28px]">
                  
                  “{active.quote}”
                </motion.p>
                <motion.footer
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.16, ease: EASE_SILK }}
                  className="mt-8">
                  
                  <span className="block text-[13px] tracking-wide text-gold">{active.name}</span>
                  <span className="mt-1 block text-[11px] uppercase tracking-[0.14em] text-mist">
                    {active.role}
                  </span>
                </motion.footer>
              </motion.blockquote>
            </AnimatePresence>
          </div>

          <span className="mt-6 block text-center text-[10px] uppercase tracking-widest2 text-mist/70 sm:hidden">
            Swipe for more
          </span>

          <div className="mt-6 flex items-center justify-center gap-5 sm:mt-10 sm:gap-6">
            <motion.button
              whileTap={{ scale: 0.9 }}
              transition={{ duration: 0.12, ease: 'easeOut' }}
              type="button"
              onClick={() => go(index - 1)}
              aria-label="Previous testimonial"
              className="flex h-11 w-11 items-center justify-center border border-steel text-mist transition-colors duration-200 hover:border-gold hover:text-gold">
              
              <ArrowLeftIcon className="h-4 w-4" />
            </motion.button>

            <div className="flex items-center gap-2">
              {TESTIMONIALS.map((item, i) =>
              <button
                key={item.name}
                type="button"
                onClick={() => go(i)}
                aria-label={`Show testimonial from ${item.name}`}
                aria-current={i === index}
                className="flex h-6 items-center">
                
                  {/* The active dot stretches into a bar and refills on a
                     timer, so the carousel shows its own pacing. */}
                  <motion.span
                  animate={{ width: i === index ? 32 : 12 }}
                  transition={{ duration: 0.35, ease: EASE_SILK }}
                  className={`relative block h-1.5 overflow-hidden ${
                  i === index ? 'bg-gold/25' : 'bg-steel'}`
                  }>
                  
                    {i === index &&
                  <motion.span
                    key={`fill-${index}`}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{
                      duration: reduceMotion ? 0 : AUTOPLAY_MS / 1000,
                      ease: 'linear'
                    }}
                    className="absolute inset-0 origin-left bg-gold" />

                  }
                  </motion.span>
                </button>
              )}
            </div>

            <motion.button
              whileTap={{ scale: 0.9 }}
              transition={{ duration: 0.12, ease: 'easeOut' }}
              type="button"
              onClick={() => go(index + 1)}
              aria-label="Next testimonial"
              className="flex h-11 w-11 items-center justify-center border border-steel text-mist transition-colors duration-200 hover:border-gold hover:text-gold">
              
              <ArrowRightIcon className="h-4 w-4" />
            </motion.button>
          </div>
        </div>
      </div>
    </section>);

}