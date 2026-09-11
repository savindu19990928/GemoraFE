import React from 'react';
import { motion } from 'framer-motion';
import { BrandCrest } from './BrandCrest';

interface BrandLoaderProps {
  /** Short status line shown beneath the crest. */
  label?: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const RING: Record<'sm' | 'md' | 'lg', string> = {
  sm: 'h-16 w-16',
  md: 'h-24 w-24',
  lg: 'h-28 w-28'
};

const CREST: Record<'sm' | 'md' | 'lg', string> = {
  sm: 'h-6 w-8',
  md: 'h-9 w-12',
  lg: 'h-11 w-16'
};

/**
 * The centred loading state for the whole product: the brand crest held
 * inside a turning gold ring. Used anywhere a page or section is waiting on
 * data so the wait always looks like the same brand moment.
 */
export function BrandLoader({ label = 'Loading', size = 'md', className = '' }: BrandLoaderProps) {
  /* A loading indicator is functional feedback, not decoration, so it keeps
     turning even for visitors who prefer reduced motion — otherwise the wait
     looks like a frozen page. (iOS reports reduced motion in Low Power Mode,
     which is exactly when a request is slow enough to need the indicator.) */
  return (
    <div
      role="status"
      aria-live="polite"
      className={`flex flex-col items-center justify-center ${className}`}>
      
      <div className={`relative ${RING[size]}`}>
        <span className="absolute inset-0 rounded-full border border-steel" aria-hidden="true" />

        {/* Leading arc — the main sense of progress */}
        <motion.span
          aria-hidden="true"
          animate={{ rotate: 360 }}
          transition={{ duration: 1.1, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-0 rounded-full border-2 border-transparent border-t-gold" />
        

        {/* Counter-turning inner ring, quieter and slower */}
        <motion.span
          aria-hidden="true"
          animate={{ rotate: -360 }}
          transition={{ duration: 2.8, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-[7px] rounded-full border border-dashed border-gold/30" />
        

        {/* The crest is centred by the flex wrapper, never by a CSS translate:
             the pulse animation writes its own transform and would otherwise
             overwrite the centring and knock the logo off the ring's middle. */}
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            aria-hidden="true"
            animate={{ scale: [1, 1.06, 1], opacity: [0.72, 1, 0.72] }}
            transition={{ duration: 1.9, repeat: Infinity, ease: 'easeInOut' }}
            className={CREST[size]}>
            
            <BrandCrest className="h-full w-full" />
          </motion.div>
        </div>
      </div>

      <div className="mt-5 flex items-center gap-2.5">
        <span className="text-[11px] uppercase tracking-widest2 text-mist">{label}</span>
        <span className="flex items-center gap-1" aria-hidden="true">
          {[0, 1, 2].map((i) =>
          <motion.span
            key={i}
            animate={{ opacity: [0.2, 1, 0.2] }}
            transition={{ duration: 1.1, repeat: Infinity, ease: 'easeInOut', delay: i * 0.16 }}
            className="h-1 w-1 rounded-full bg-gold" />

          )}
        </span>
      </div>
      <span className="sr-only">Content is loading</span>
    </div>);

}