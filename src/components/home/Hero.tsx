import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRightIcon, ChevronDownIcon } from 'lucide-react';
import { useQuote } from '../../contexts/QuoteContext';
import { AnimatedCounter } from '../AnimatedCounter';
import { smoothScrollToY } from '../../utils/cursorSignals';
import { IMAGES, LOGO_IMAGE, STATS } from '../../data/site';

const HEADLINE = ['Custom', 'Promotional', 'T-Shirts', 'for', 'Businesses,', 'Events', '&', 'Teams'];

/** The hero plays as a looping banner — one frame of the factory at a time. */
const FRAMES = [
{ src: IMAGES.hero, alt: 'Folded and hanging premium blank promotional T-shirts in a dark studio' },
{ src: IMAGES.production, alt: 'Sewing floor with precision machinery in production' },
{ src: IMAGES.printing, alt: 'Screen printing a branded logo onto a T-shirt' },
{ src: IMAGES.yarn, alt: 'Spools of premium cotton yarn ready for knitting' }];


const FRAME_MS = 4800;

export function Hero() {
  const { openQuote } = useQuote();
  const reduceMotion = useReducedMotion();
  const [frame, setFrame] = useState(0);

  useEffect(() => {
    if (reduceMotion) return;
    const timer = setInterval(() => setFrame((f) => (f + 1) % FRAMES.length), FRAME_MS);
    return () => clearInterval(timer);
  }, [reduceMotion]);

  const active = FRAMES[frame];

  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden bg-ink">
      <div className="absolute inset-0">
        <AnimatePresence mode="sync">
          <motion.div
            key={active.src}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: 'easeInOut' }}
            className="absolute inset-0">
            
            <img
              src={active.src}
              alt={active.alt}
              className={`h-full w-full object-cover object-right sm:object-center ${
              reduceMotion ? '' : 'animate-ken-burns'}`
              } />
            
          </motion.div>
        </AnimatePresence>

        <div className="absolute inset-0 bg-ink/78 sm:bg-ink/72" />
        <div
          className="absolute inset-0"
          style={{
            background:
            'linear-gradient(to top, rgba(7,8,10,0.98) 0%, rgba(7,8,10,0.6) 55%, rgba(7,8,10,0.55) 100%)'
          }} />
        
        <div
          className="absolute inset-0 hidden sm:block"
          style={{
            background:
            'linear-gradient(to right, rgba(7,8,10,0.95) 0%, rgba(7,8,10,0.7) 45%, rgba(7,8,10,0.2) 100%)'
          }} />
        
      </div>

      {/* Crest watermark — centered behind the copy on mobile, off to the side on desktop */}
      <motion.img
        src={LOGO_IMAGE}
        alt=""
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 0.07, scale: 1 }}
        transition={{ duration: 2, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="animate-float-slow pointer-events-none absolute left-1/2 top-[38%] w-[86vw] max-w-[420px] -translate-x-1/2 -translate-y-1/2 lg:left-auto lg:right-[-2rem] lg:top-1/2 lg:w-[46vw] lg:max-w-[620px] lg:translate-x-0" />
      

      <div className="relative mx-auto w-full max-w-7xl px-5 pb-16 pt-28 sm:px-8 sm:pb-24 sm:pt-32">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-6 inline-flex items-center gap-2.5 border border-gold/40 bg-ink/60 px-3.5 py-2 backdrop-blur-sm sm:mb-7 sm:gap-3 sm:px-4">
          
          <motion.span
            animate={{ opacity: [1, 0.25, 1] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
            className="h-1.5 w-1.5 bg-gold" />
          
          <span className="text-[9px] uppercase tracking-widest2 text-gold sm:text-[10px]">
            Premium Apparel · Sri Lanka
          </span>
        </motion.div>

        <h1 className="max-w-4xl font-display text-[2.35rem] font-light leading-[1.08] text-cream xs:text-[2.7rem] sm:text-6xl lg:text-[4.6rem]">
          {HEADLINE.map((word, i) =>
          <motion.span
            key={`${word}-${i}`}
            initial={{ opacity: 0, y: 32, filter: 'blur(8px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.85, delay: 0.28 + i * 0.075, ease: [0.22, 1, 0.36, 1] }}
            className={`mr-[0.28em] inline-block ${word === 'T-Shirts' ? 'italic text-gold' : ''}`}>
            
              {word}
            </motion.span>
          )}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.95 }}
          className="mt-6 max-w-xl text-[14px] leading-relaxed text-cream/70 sm:mt-8 sm:text-base">
          
          From a single team kit to ten thousand campaign tees — Gemora Apparel manufactures premium
          branded clothing with Japanese precision machinery, the finest cotton yarn and Italian
          printing inks. Every order is quoted personally, never checked out online.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.1 }}
          className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
          
          <button
            type="button"
            onClick={() => openQuote()}
            className="group relative w-full overflow-hidden border border-gold bg-gold px-8 py-4 text-[11px] uppercase tracking-widest2 text-ink sm:w-auto">
            
            <span className="absolute inset-0 translate-y-full bg-gold-light transition-transform duration-300 ease-silk group-hover:translate-y-0" />
            <span className="relative flex items-center justify-center gap-2">
              Request for Quote
              <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-200 ease-out group-hover:translate-x-1" />
            </span>
          </button>
          <Link
            to="/catalog"
            className="w-full border border-cream/25 px-8 py-4 text-center text-[11px] uppercase tracking-widest2 text-cream transition-colors duration-200 hover:border-gold hover:text-gold sm:w-auto">
            
            Browse Catalog
          </Link>
        </motion.div>

        {/* Frame indicator — reads as a running banner, not a control */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.25 }}
          className="mt-8 flex items-center gap-2"
          aria-hidden="true">
          
          {FRAMES.map((item, i) =>
          <span key={item.src} className="h-px w-8 overflow-hidden bg-cream/20 sm:w-10">
              <motion.span
              key={`${item.src}-${frame === i}`}
              initial={{ scaleX: frame === i ? 0 : 0 }}
              animate={{ scaleX: frame === i ? 1 : 0 }}
              transition={{
                duration: frame === i && !reduceMotion ? FRAME_MS / 1000 : 0.25,
                ease: 'linear'
              }}
              className="block h-full origin-left bg-gold" />
            
            </span>
          )}
        </motion.div>

        <motion.dl
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.35 }}
          className="mt-10 grid max-w-2xl grid-cols-2 gap-x-6 gap-y-6 border-t border-cream/10 pt-8 sm:mt-12 sm:grid-cols-4 sm:gap-x-8">
          
          {STATS.map((stat) =>
          <div key={stat.label}>
              <dt className="sr-only">{stat.label}</dt>
              <dd>
                <AnimatedCounter
                value={stat.value}
                className="block font-display text-[1.75rem] font-light text-gold sm:text-3xl" />
              
                <span className="mt-1 block text-[10px] uppercase tracking-[0.14em] text-mist sm:text-[11px]">
                  {stat.label}
                </span>
              </dd>
            </div>
          )}
        </motion.dl>
      </div>

      <motion.button
        type="button"
        onClick={() => smoothScrollToY(window.innerHeight - 72)}
        aria-label="Scroll to the next section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        whileTap={{ scale: 0.94 }}
        transition={{ delay: 1.7, duration: 0.8 }}
        className="group absolute bottom-6 left-1/2 hidden -translate-x-1/2 sm:block">
        
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          className="flex flex-col items-center gap-2 text-mist transition-colors duration-200 group-hover:text-cream">
          
          <span className="text-[9px] uppercase tracking-widest2">Scroll</span>
          <ChevronDownIcon className="h-4 w-4 text-gold" />
        </motion.span>
      </motion.button>
    </section>);

}