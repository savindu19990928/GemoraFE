import React from 'react';
import { Stagger, StaggerItem } from './motion/Stagger';

interface SectionHeadingProps {
  eyebrow?: string;
  title: React.ReactNode;
  description?: string;
  align?: 'left' | 'center';
  className?: string;
}

/**
 * The rule, eyebrow, heading and description now arrive as four beats rather
 * than one slab — the difference is most obvious on a phone, where the heading
 * is usually the only thing on screen when it enters.
 */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  className = ''
}: SectionHeadingProps) {
  const centered = align === 'center';

  return (
    <Stagger
      step={0.09}
      className={`${centered ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'} ${className}`}>
      
      {eyebrow &&
      <StaggerItem
        as="span"
        motionType="fade"
        duration={0.4}
        className={`mb-4 flex items-center gap-3 text-[11px] uppercase tracking-widest2 text-gold ${
        centered ? 'justify-center' : ''}`
        }>
        
          <StaggerItem
          as="span"
          motionType="rule"
          duration={0.5}
          aria-hidden={true}
          className="h-px w-8 origin-left bg-gold/60" />
        
          {eyebrow}
        </StaggerItem>
      }
      <StaggerItem
        as="h2"
        motionType="blur"
        distance={18}
        duration={0.7}
        className="font-display text-3xl font-light leading-[1.15] text-cream sm:text-4xl lg:text-5xl">
        
        {title}
      </StaggerItem>
      {description &&
      <StaggerItem as="p" distance={16} duration={0.6} className="mt-5 text-[15px] leading-relaxed text-mist">
          {description}
        </StaggerItem>
      }
    </Stagger>);

}