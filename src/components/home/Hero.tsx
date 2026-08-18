import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform } from
'framer-motion';
import { ChevronDownIcon } from 'lucide-react';
import { useQuote } from '../../contexts/QuoteContext';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { AnimatedCounter } from '../AnimatedCounter';
import { CtaButton } from '../CtaButton';
import { smoothScrollToY } from '../../utils/cursorSignals';
import { IMAGES, LOGO_IMAGE, STATS } from '../../data/site';
import { EASE_SILK } from '../../utils/motion';

const HEADLINE = ['Custom', 'Promotional', 'T-Shirts', 'for', 'Businesses,', 'Events', '&', 'Teams'];
const ACCENT_WORD = 'T-Shirts';

/** The hero plays as a looping banner — one frame of the factory at a time. */
const FRAMES = [
{
  src: IMAGES.hero,
  label: 'Premium blanks',
  alt: 'Folded and hanging premium blank promotional T-shirts in a dark studio'
},
{
  src: IMAGES.production,
  label: 'Precision stitching',
  alt: 'Sewing floor with precision machinery in production'
},
{
  src: IMAGES.printing,
  label: 'Italian inks',
  alt: 'Screen printing a branded logo onto a T-shirt'
},
{
  src: IMAGES.yarn,
  label: 'Combed cotton yarn',
  alt: 'Spools of premium cotton yarn ready for knitting'
}];


const FRAME_MS = 4800;

export function Hero() {
  const { openQuote } = useQuote();
  const reduceMotion = useReducedMotion();
  const finePointer = useMediaQuery('(pointer: fine)');
  const [frame, setFrame] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    FRAMES.forEach((f) => {
      const img = new Image();
      img.src = f.src;
    });
  }, []);

  useEffect(() => {
    if (reduceMotion) return;
    const timer = setInterval(() => setFrame((f) => (f + 1) % FRAMES.length), FRAME_MS);
    return () => clearInterval(timer);
  }, [reduceMotion]);

  /* Parallax: the photograph sinks slower than the page and the copy lifts
     away slightly faster, so the hero reads as depth rather than one flat plate. */
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] });
  /* Translate only. Scaling this wrapper forced the browser to re-rasterize
     every photograph inside it on each scroll frame, which is what made the
     dark mask flash and the scroll stutter. */
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '-14%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  /* Pointer parallax — the crest and the hairline marks lag behind the cursor
     at different rates, so the layers separate as the mouse moves. Desktop
     only: touch devices never mount the listener. */
  const pointerParallax = finePointer && !reduceMotion;
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const softSpring = { stiffness: 55, damping: 20, mass: 0.8 };
  const sx = useSpring(px, softSpring);
  const sy = useSpring(py, softSpring);
  const crestX = useTransform(sx, [-0.5, 0.5], [30, -30]);
  const crestY = useTransform(sy, [-0.5, 0.5], [20, -20]);
  const markX = useTransform(sx, [-0.5, 0.5], [-46, 46]);
  const markY = useTransform(sy, [-0.5, 0.5], [-28, 28]);

  const onPointerMove = useCallback(
    (event: React.PointerEvent<HTMLElement>) => {
      if (!pointerParallax) return;
      const rect = event.currentTarget.getBoundingClientRect();
      px.set((event.clientX - rect.left) / rect.width - 0.5);
      py.set((event.clientY - rect.top) / rect.height - 0.5);
    },
    [pointerParallax, px, py]
  );

  const active = FRAMES[frame];
  /* The underline lands just after the last word of the headline. */
  const accentDelay = 0.3 + HEADLINE.length * 0.07 + 0.15;

  return (
    <section
      ref={sectionRef}
      onPointerMove={onPointerMove}
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-ink">
      
      <motion.div
        className="absolute inset-0"
        style={
        reduceMotion ?
        undefined :
        { y: bgY, willChange: 'transform', backfaceVisibility: 'hidden' }
        }>
        
        {/* Every frame stays mounted and stacked. Only the incoming frame
             fades — the one underneath is held at full opacity until it is
             completely covered, so the shot never dips to black mid-cut and the
             ken-burns drift is never restarted by a remount. */}
        {FRAMES.map((item, i) => {
          const depth = (frame - i + FRAMES.length) % FRAMES.length;
          return (
            <motion.div
              key={item.src}
              initial={{ opacity: 0 }}
              animate={{ opacity: depth === 0 ? [0, 1] : 1 }}
              transition={{ duration: 1.2, ease: 'easeOut' }}
              style={{ zIndex: FRAMES.length - depth }}
              className="absolute inset-0">
              
              <img
                src={item.src}
                alt={i === frame ? item.alt : ''}
                aria-hidden={i === frame ? undefined : true}
                /* Only the two frames that can actually be on screen drift.
                   Animating all four promoted four full-viewport layers and
                   blew past the compositor's budget; frames deeper than this
                   are fully covered, so stopping them is invisible. */
                className={`h-full w-full object-cover object-right sm:object-center ${
                !reduceMotion && depth <= 1 ? 'animate-ken-burns' : ''}`
                } />
              
            </motion.div>);

        })}

        {/* One mask instead of three stacked translucent layers — the same
             reading contrast in a single paint, so a dropped raster can no
             longer expose a half-composited stack. */}
        <div
          className="absolute inset-0"
          style={{
            zIndex: FRAMES.length + 1,
            background:
            'linear-gradient(to top, rgba(7,8,10,0.99) 0%, rgba(7,8,10,0.88) 55%, rgba(7,8,10,0.86) 100%)'
          }} />
        
        <div
          className="absolute inset-0 hidden sm:block"
          style={{
            zIndex: FRAMES.length + 2,
            background:
            'linear-gradient(to right, rgba(7,8,10,0.9) 0%, rgba(7,8,10,0.45) 45%, rgba(7,8,10,0) 100%)'
          }} />
        
      </motion.div>

      {/* Two gold washes drifting against each other — the only thing moving
           in the background between frame changes. Transform-only. */}
      <span
        aria-hidden="true"
        className="animate-drift-a pointer-events-none absolute -left-32 top-[-10%] h-[70vh] w-[70vh] rounded-full"
        style={{ background: 'radial-gradient(circle, rgba(201,162,39,0.13), transparent 66%)' }} />
      
      <span
        aria-hidden="true"
        className="animate-drift-b pointer-events-none absolute bottom-[-20%] right-[-10%] h-[75vh] w-[75vh] rounded-full"
        style={{ background: 'radial-gradient(circle, rgba(231,201,106,0.09), transparent 68%)' }} />
      

      {/* Crest watermark on its own parallax layer — the CSS float keeps the
           drift, the wrapper carries the pointer offset. */}
      <motion.div
        aria-hidden="true"
        style={pointerParallax ? { x: crestX, y: crestY } : undefined}
        className="pointer-events-none absolute inset-0">
        
        {/* Placement lives on this wrapper so the float keyframes are the only
             thing writing a transform on the image itself. */}
        <div className="absolute left-1/2 top-[38%] w-[86vw] max-w-[420px] -translate-x-1/2 -translate-y-1/2 lg:left-auto lg:right-[-2rem] lg:top-1/2 lg:w-[46vw] lg:max-w-[620px] lg:translate-x-0">
          <motion.img
            src={LOGO_IMAGE}
            alt=""
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.07 }}
            transition={{ duration: 1.8, delay: 0.4, ease: EASE_SILK }}
            className="animate-float-slow w-full" />
          
        </div>
      </motion.div>

      {/* Floating hairline marks — a nearer layer, so they travel further */}
      <motion.div
        aria-hidden="true"
        style={pointerParallax ? { x: markX, y: markY } : undefined}
        className="pointer-events-none absolute inset-0 hidden lg:block">
        
        <span className="animate-float-mark absolute right-[18%] top-[22%] h-16 w-px bg-gradient-to-b from-transparent via-gold/50 to-transparent" />
        <span
          className="animate-float-mark absolute right-[9%] top-[62%] h-1.5 w-1.5 rotate-45 border border-gold/45"
          style={{ animationDelay: '-4s' }} />
        
        <span
          className="animate-float-mark absolute left-[52%] top-[16%] h-24 w-px bg-gradient-to-b from-transparent via-cream/20 to-transparent"
          style={{ animationDelay: '-7s' }} />
        
        <span
          className="animate-float-mark absolute right-[28%] top-[76%] h-10 w-px bg-gradient-to-b from-gold/40 to-transparent"
          style={{ animationDelay: '-2s' }} />
        
      </motion.div>

      <motion.div
        style={reduceMotion ? undefined : { y: contentY, opacity: contentOpacity }}
        className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-16 pt-28 sm:px-8 sm:pb-24 sm:pt-32">
        
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: EASE_SILK }}
          className="relative mb-6 inline-flex items-center gap-2.5 overflow-hidden border border-gold/40 bg-ink/60 px-3.5 py-2 sm:mb-7 sm:gap-3 sm:px-4">
          
          <span className="relative h-1.5 w-1.5 bg-gold" />
          <span className="relative text-[9px] uppercase tracking-widest2 text-gold sm:text-[10px]">
            Premium Apparel · Sri Lanka
          </span>
        </motion.div>

        {/* Each word rises out of its own mask — an editorial reveal rather
             than a blur, and cheaper to run than animating a filter. */}
        <h1
          aria-label={HEADLINE.join(' ')}
          className="max-w-4xl font-display text-[2.35rem] font-light leading-[1.08] text-cream xs:text-[2.7rem] sm:text-6xl lg:text-[4.6rem]">
          
          {HEADLINE.map((word, i) => {
            const accent = word === ACCENT_WORD;
            return (
              <span
                key={`${word}-${i}`}
                aria-hidden="true"
                className="relative mr-[0.28em] inline-block overflow-hidden pb-[0.14em] pr-[0.08em] align-bottom">
                
                <motion.span
                  initial={{ y: '118%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.7, delay: 0.3 + i * 0.07, ease: EASE_SILK }}
                  className={`inline-block ${accent ? 'italic text-gold' : ''}`}>
                  
                  {word}
                </motion.span>
                {accent &&
                <motion.span
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.6, delay: accentDelay, ease: EASE_SILK }}
                  className="absolute bottom-[0.02em] left-0 right-[0.08em] block h-[2px] origin-left bg-gold/70" />

                }
              </span>);

          })}
        </h1>

        <p className="mt-6 max-w-xl text-[14px] leading-relaxed text-cream/70 sm:mt-8 sm:text-base">
          From a single team kit to ten thousand campaign tees — Gemora Apparel manufactures premium
          branded clothing with Japanese precision machinery, the finest cotton yarn and Italian
          printing inks. Every order is quoted personally, never checked out online.
        </p>

        <motion.div
          initial="hidden"
          animate="visible"
          variants={{ visible: { transition: { staggerChildren: 0.1, delayChildren: 1.08 } } }}
          className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
          
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 18, scale: 0.96 },
              visible: {
                opacity: 1,
                y: 0,
                scale: 1,
                transition: { type: 'spring', stiffness: 380, damping: 26, mass: 0.7 }
              }
            }}
            className="w-full sm:w-auto">
            
            <CtaButton onClick={() => openQuote()} fullWidth className="sm:w-auto">
              Request for Quote
            </CtaButton>
          </motion.div>
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 18, scale: 0.96 },
              visible: {
                opacity: 1,
                y: 0,
                scale: 1,
                transition: { type: 'spring', stiffness: 380, damping: 26, mass: 0.7 }
              }
            }}
            className="w-full sm:w-auto">
            
            <CtaButton to="/catalog" variant="outline" showArrow={false} fullWidth className="sm:w-auto">
              Browse Catalog
            </CtaButton>
          </motion.div>
        </motion.div>

        {/* Frame indicator — reads as a running banner, not a control. The
             caption names whatever the current frame is showing. */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.3 }}
          className="mt-8"
          aria-hidden="true">
          
          <div className="flex items-center gap-2">
            {FRAMES.map((item, i) =>
            <span key={item.src} className="h-px w-8 overflow-hidden bg-cream/20 sm:w-10">
                {/* Stable element: the fill replays via keyframes instead of
                   remounting, which is what made the bars flicker. */}
                <motion.span
                initial={{ scaleX: 0 }}
                animate={{ scaleX: frame === i ? [0, 1] : 0 }}
                transition={{
                  duration: frame === i && !reduceMotion ? FRAME_MS / 1000 : 0.25,
                  ease: 'linear'
                }}
                className="block h-full origin-left bg-gold" />
              
              </span>
            )}
          </div>
          {/* Captions cross over each other in place, so the line is never empty
               between two labels. */}
          <div className="relative mt-3 h-4 overflow-hidden">
            <AnimatePresence initial={false}>
              <motion.span
                key={active.label}
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                exit={{ y: '-100%', opacity: 0 }}
                transition={{ duration: 0.28, ease: EASE_SILK }}
                className="absolute inset-x-0 top-0 block text-[10px] uppercase tracking-widest2 text-mist">
                
                {active.label}
              </motion.span>
            </AnimatePresence>
          </div>
        </motion.div>

        <motion.dl
          initial="hidden"
          animate="visible"
          variants={{ visible: { transition: { staggerChildren: 0.09, delayChildren: 1.4 } } }}
          className="mt-10 grid max-w-2xl grid-cols-2 gap-x-6 gap-y-6 border-t border-cream/10 pt-8 sm:mt-12 sm:grid-cols-4 sm:gap-x-8">
          
          {STATS.map((stat) =>
          <motion.div
            key={stat.label}
            variants={{
              hidden: { opacity: 0, y: reduceMotion ? 0 : 14 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.5, ease: EASE_SILK, staggerChildren: 0.1 }
              }
            }}>
            
              <motion.span
              aria-hidden="true"
              variants={{
                hidden: { scaleX: 0 },
                visible: { scaleX: 1, transition: { duration: 0.5, ease: EASE_SILK } }
              }}
              className="mb-3 block h-px w-6 origin-left bg-gold/50" />
            
              <dt className="sr-only">{stat.label}</dt>
              <dd>
                <AnimatedCounter
                value={stat.value}
                className="block font-display text-[1.75rem] font-light text-gold sm:text-3xl" />
              
                <span className="mt-1 block text-[10px] uppercase tracking-[0.14em] text-mist sm:text-[11px]">
                  {stat.label}
                </span>
              </dd>
            </motion.div>
          )}
        </motion.dl>
      </motion.div>

      <motion.button
        type="button"
        onClick={() => smoothScrollToY(window.innerHeight - 72)}
        aria-label="Scroll to the next section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        whileTap={{ scale: 0.94 }}
        transition={{ delay: 1.7, duration: 0.6 }}
        className="group absolute bottom-6 left-1/2 hidden -translate-x-1/2 sm:block">
        
        <span className="flex flex-col items-center gap-2 text-mist transition-colors duration-200 group-hover:text-cream">
          <motion.span
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            className="flex flex-col items-center gap-2">
            
            <span className="text-[9px] uppercase tracking-widest2">Scroll</span>
            <ChevronDownIcon className="h-4 w-4 text-gold" />
          </motion.span>
          {/* A line that keeps drawing downward — the cue points somewhere */}
          <motion.span
            aria-hidden="true"
            animate={{ scaleY: [0, 1, 0], opacity: [0, 1, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            className="block h-8 w-px origin-top bg-gradient-to-b from-gold/70 to-transparent" />
          
        </span>
      </motion.button>
    </section>);

}