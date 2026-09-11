import React, { useRef } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue } from
'framer-motion';
import { SectionHeading } from '../SectionHeading';
import { Stagger, StaggerItem } from '../motion/Stagger';
import { CtaButton } from '../CtaButton';
import { HOW_IT_WORKS } from '../../data/site';
import { useQuote } from '../../contexts/QuoteContext';
import { EASE_SILK } from '../../utils/motion';

interface StepConnectorProps {
  progress: MotionValue<number>;
  from: number;
  to: number;
  still: boolean;
}

/**
 * The rail between two numbered steps. One segment per gap — so the line
 * starts under a badge and stops under the next one, never crossing the copy
 * and never dangling past the final step — and each segment fills across its
 * own slice of the section's scroll progress.
 */
function StepConnector({ progress, from, to, still }: StepConnectorProps) {
  const fill = useTransform(progress, [from, to], [0, 1], { clamp: true });

  return (
    <span
      aria-hidden="true"
      className="absolute -bottom-9 left-[23px] top-12 w-px bg-steel sm:-bottom-11 sm:left-[27px] sm:top-14">
      
      <motion.span
        style={still ? { scaleY: 1 } : { scaleY: fill }}
        className="block h-full w-full origin-top bg-gold/70" />
      
    </span>);

}

export function HowItWorks() {
  const { openQuote } = useQuote();
  const listRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  /* The five steps read as one vertical run at every width, with the number to
     the left of its own title and body. The connector fills exactly as far as
     the reader has scrolled. */
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ['start 82%', 'end 60%']
  });
  const drawn = useSpring(scrollYProgress, { stiffness: 120, damping: 26, restDelta: 0.001 });
  const gaps = Math.max(HOW_IT_WORKS.length - 1, 1);

  return (
    <section className="bg-ink py-20 lg:py-28" aria-labelledby="how-heading">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="How It Works"
          align="center"
          title={<span id="how-heading">Five steps from idea to delivery</span>}
          description="There is no online checkout. Every order is quoted, approved and produced with a person on the other side of the conversation." />
        

        <div ref={listRef} className="mx-auto mt-14 max-w-4xl sm:mt-16">
          <Stagger as="ol" step={0.11} delay={0.1} className="space-y-9 sm:space-y-11">
            {HOW_IT_WORKS.map((item, i) =>
            <StaggerItem
              key={item.step}
              as="li"
              motionType="up"
              distance={28}
              duration={0.6}
              childStep={0.06}
              className="relative flex items-start gap-5 sm:gap-7">
              
                {i < HOW_IT_WORKS.length - 1 &&
              <StepConnector
                progress={drawn}
                from={i / gaps}
                to={(i + 1) / gaps}
                still={Boolean(reduceMotion)} />

              }

                <StaggerItem
                as="span"
                motionType="pop"
                className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center border border-gold/50 bg-ink font-display text-lg text-gold sm:h-14 sm:w-14 sm:text-xl">
                
                  {item.step}
                </StaggerItem>

                <div className="min-w-0 flex-1 pt-1.5 sm:pt-3 lg:flex lg:items-baseline lg:gap-10">
                  <StaggerItem
                  as="h3"
                  distance={14}
                  duration={0.5}
                  className="font-display text-xl font-normal text-cream sm:text-2xl lg:w-64 lg:shrink-0">
                  
                    {item.title}
                  </StaggerItem>
                  <StaggerItem
                  as="p"
                  distance={10}
                  duration={0.5}
                  className="mt-2 max-w-xl text-[13px] leading-relaxed text-mist sm:text-sm lg:mt-0 lg:flex-1">
                  
                    {item.body}
                  </StaggerItem>
                </div>
              </StaggerItem>
            )}
          </Stagger>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: '0px 0px -30px 0px' }}
          transition={{ duration: 0.55, ease: EASE_SILK }}
          className="mt-16 flex justify-center">
          
          <CtaButton variant="gold" onClick={() => openQuote()} showArrow={false}>
            Start with step one
          </CtaButton>
        </motion.div>
      </div>
    </section>);

}