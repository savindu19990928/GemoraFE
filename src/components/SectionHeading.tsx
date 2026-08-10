import React from 'react';
import { motion } from 'framer-motion';

interface SectionHeadingProps {
  eyebrow?: string;
  title: React.ReactNode;
  description?: string;
  align?: 'left' | 'center';
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  className = ''
}: SectionHeadingProps) {
  const centered = align === 'center';
  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`${centered ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'} ${className}`}>
      
      {eyebrow &&
      <span
        className={`mb-4 flex items-center gap-3 text-[11px] uppercase tracking-widest2 text-gold ${
        centered ? 'justify-center' : ''}`
        }>
        
          <span className="h-px w-8 bg-gold/60" aria-hidden="true" />
          {eyebrow}
        </span>
      }
      <h2 className="font-display text-3xl font-light leading-[1.15] text-cream sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {description && <p className="mt-5 text-[15px] leading-relaxed text-mist">{description}</p>}
    </motion.div>);

}