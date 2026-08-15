import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { PlusIcon } from 'lucide-react';
import { Stagger, StaggerItem } from './motion/Stagger';
import { FAQS } from '../data/site';
import { EASE_SILK } from '../utils/motion';

export function FaqAccordion({ limit }: {limit?: number;}) {
  const [open, setOpen] = useState<number | null>(0);
  const items = limit ? FAQS.slice(0, limit) : FAQS;

  return (
    <Stagger step={0.06} className="divide-y divide-steel border-y border-steel">
      {items.map((faq, i) => {
        const isOpen = open === i;
        return (
          <StaggerItem key={faq.q} motionType="up" distance={18} duration={0.5}>
            <h3>
              <motion.button
                type="button"
                onClick={() => setOpen(isOpen ? null : i)}
                whileTap={{ scale: 0.99 }}
                transition={{ duration: 0.12, ease: 'easeOut' }}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-6 py-6 text-left transition-colors hover:text-gold">
                
                <span
                  className={`font-display text-lg font-normal transition-colors duration-200 sm:text-xl ${
                  isOpen ? 'text-gold' : 'text-cream'}`
                  }>
                  
                  {faq.q}
                </span>
                <motion.span
                  animate={{ rotate: isOpen ? 45 : 0, scale: isOpen ? 1.15 : 1 }}
                  transition={{ duration: 0.3, ease: EASE_SILK }}
                  className="shrink-0 text-gold"
                  aria-hidden="true">
                  
                  <PlusIcon className="h-4 w-4" />
                </motion.span>
              </motion.button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen &&
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3, ease: EASE_SILK }}
                className="overflow-hidden">
                
                  {/* The answer rises inside the opening panel, so the reveal
                     reads as one gesture instead of a box growing. */}
                  <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.28, delay: 0.06, ease: EASE_SILK }}
                  className="max-w-2xl pb-7 text-[14px] leading-relaxed text-mist">
                  
                    {faq.a}
                  </motion.p>
                </motion.div>
              }
            </AnimatePresence>
          </StaggerItem>);

      })}
    </Stagger>);

}