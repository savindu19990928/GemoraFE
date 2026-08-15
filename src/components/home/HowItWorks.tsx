import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { SectionHeading } from '../SectionHeading';
import { Stagger, StaggerItem } from '../motion/Stagger';
import { CtaButton } from '../CtaButton';
import { HOW_IT_WORKS } from '../../data/site';
import { useQuote } from '../../contexts/QuoteContext';
import { EASE_SILK } from '../../utils/motion';

export function HowItWorks() {
  const { openQuote } = useQuote();
  const listRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  /* On a phone the five steps are a vertical list, so the connector becomes a
     progress line: it fills exactly as far as the reader has scrolled. */
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ['start 82%', 'end 55%']
  });
  const drawn = useSpring(scrollYProgress, { stiffness: 120, damping: 26, restDelta: 0.001 });

  return (
    <section className="bg-ink py-20 lg:py-28" aria-labelledby="how-heading">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="How It Works"
          align="center"
          title={<span id="how-heading">Five steps from idea to delivery</span>}
          description="There is no online checkout. Every order is quoted, approved and produced with a person on the other side of the conversation." />
        

        <div ref={listRef} className="relative mt-14 sm:mt-16">
          {/* Desktop connector: one hairline drawn across the row */}
          <motion.span
            aria-hidden="true"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: '-8% 0px -8% 0px' }}
            transition={{ duration: 1.2, ease: EASE_SILK }}
            className="absolute left-0 right-0 top-6 hidden h-px origin-left bg-steel lg:block" />
          

          {/* Mobile rail: a dim track with a gold fill tied to scroll position,
               so the reader's progress through the five steps is visible. */}
          <span
            aria-hidden="true"
            className="absolute bottom-8 left-6 top-6 w-px bg-steel lg:hidden">
            
            <motion.span
              style={reduceMotion ? { scaleY: 1 } : { scaleY: drawn }}
              className="block h-full w-full origin-top bg-gold/70" />
            
          </span>

          <Stagger
            as="ol"
            step={0.11}
            delay={0.1}
            className="relative grid gap-8 sm:gap-10 lg:grid-cols-5 lg:gap-6">
            
            {HOW_IT_WORKS.map((item) =>
            <StaggerItem
              key={item.step}
              as="li"
              motionType="up"
              distance={30}
              duration={0.6}
              childStep={0.06}
              className="relative">
              
              <StaggerItem
                as="span"
                motionType="pop"
                className="relative z-10 flex h-12 w-12 items-center justify-center border border-gold/50 bg-ink font-display text-lg text-gold">
                
                {item.step}
              </StaggerItem>
              <StaggerItem
                as="h3"
                distance={14}
                duration={0.5}
                className="mt-6 font-display text-xl font-normal text-cream">
                
                {item.title}
              </StaggerItem>
              <StaggerItem
                as="p"
                distance={10}
                duration={0.5}
                className="mt-2.5 max-w-xs text-[13px] leading-relaxed text-mist lg:max-w-none">
                
                {item.body}
              </StaggerItem>
            </StaggerItem>
            )}
          </Stagger>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: '-8% 0px -8% 0px' }}
          transition={{ duration: 0.55, ease: EASE_SILK }}
          className="mt-16 flex justify-center">
          
          <CtaButton variant="gold" onClick={() => openQuote()} showArrow={false}>
            Start with step one
          </CtaButton>
        </motion.div>
      </div>
    </section>);

}