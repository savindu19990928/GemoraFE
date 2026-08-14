import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeading } from '../SectionHeading';
import { HOW_IT_WORKS } from '../../data/site';
import { useQuote } from '../../contexts/QuoteContext';

export function HowItWorks() {
  const { openQuote } = useQuote();

  return (
    <section className="bg-ink py-20 lg:py-28" aria-labelledby="how-heading">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="How It Works"
          align="center"
          title={<span id="how-heading">Five steps from idea to delivery</span>}
          description="There is no online checkout. Every order is quoted, approved and produced with a person on the other side of the conversation." />
        

        <ol className="relative mt-14 grid gap-8 sm:mt-16 sm:gap-10 lg:grid-cols-5 lg:gap-6">
          <motion.span
            aria-hidden="true"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
            className="absolute left-0 right-0 top-6 hidden h-px origin-left bg-steel lg:block" />
          
          <motion.span
            aria-hidden="true"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
            className="absolute bottom-8 left-6 top-6 w-px origin-top bg-steel lg:hidden" />
          
          {HOW_IT_WORKS.map((item, i) =>
          <motion.li
            key={item.step}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.65, delay: 0.15 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="relative">
            
              <span className="relative z-10 flex h-12 w-12 items-center justify-center border border-gold/50 bg-ink font-display text-lg text-gold">
                {item.step}
              </span>
              <h3 className="mt-6 font-display text-xl font-normal text-cream">{item.title}</h3>
              <p className="mt-2.5 max-w-xs text-[13px] leading-relaxed text-mist lg:max-w-none">
                {item.body}
              </p>
            </motion.li>
          )}
        </ol>

        <div className="mt-16 flex justify-center">
          <button
            type="button"
            onClick={() => openQuote()}
            className="border border-gold px-8 py-4 text-[11px] uppercase tracking-widest2 text-gold transition hover:bg-gold hover:text-ink">
            
            Start with step one
          </button>
        </div>
      </div>
    </section>);

}