import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform
} from
  'framer-motion';
import { ChevronDownIcon } from 'lucide-react';
import { useQuote } from '../../contexts/QuoteContext';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { AnimatedCounter } from '../AnimatedCounter';
import { CtaButton } from '../CtaButton';
import { smoothScrollToY } from '../../utils/signals';
import { IMAGES, STATS } from '../../data/site';
import { BrandCrest } from '../BrandCrest';
import { EASE_SILK } from '../../utils/motion';

const HEADLINE = ['Custom', 'Promotional', 'T-Shirts', 'for', 'Businesses,', 'Events', '&', 'Teams'];
const ACCENT_WORD = 'T-Shirts';

/** The hero plays as a looping banner — one frame of the factory at a time. */
const FRAMES = [
  {
    src: IMAGES.hero,
    label: 'On our floor',
    alt: 'Our sewing lines in Colombo, with machine operators finishing cotton T-shirts under task lighting'
  },
  {
    src: IMAGES.production,
    label: 'Precision stitching',
    alt: 'One of our operators guiding navy cotton fabric through a computerised direct-drive industrial sewing machine'
  },
  {
    src: IMAGES.printing,
    label: 'Italian inks',
    alt: 'A print technician pulling gold Italian ink across a screen onto a black cotton T-shirt'
  },
  {
    src: IMAGES.yarn,
    label: 'Combed cotton yarn',
    alt: 'Cones of premium combed cotton yarn feeding a modern circular knitting machine'
  }];


const FRAME_MS = 4800;

export function Hero() {
  const { openQuote } = useQuote();
  const reduceMotion = useReducedMotion();
  const finePointer = useMediaQuery('(pointer: fine)');
  const [frame, setFrame] = useState(0);
  const [prevFrame, setPrevFrame] = useState<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  /* The banner keeps turning for everyone: it is a slow cross-fade with no
     movement, which is safe under a reduced-motion preference. The ken-burns
     drift layered on top is the part that stays gated (see below).
     Uses document visibility listener to pause on iOS/mobile tab switch or screen lock. */
  useEffect(() => {
    let timer: ReturnType<typeof setInterval> | null = null;

    const startTimer = () => {
      if (timer) clearInterval(timer);
      timer = setInterval(() => {
        setFrame((f) => {
          setPrevFrame(f);
          return (f + 1) % FRAMES.length;
        });
      }, FRAME_MS);
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        if (timer) clearInterval(timer);
        timer = null;
      } else {
        startTimer();
      }
    };

    startTimer();
    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => {
      if (timer) clearInterval(timer);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  /* Parallax: the photograph sinks slower than the page and the copy lifts
     away slightly faster, so the hero reads as depth rather than one flat plate. */
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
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
      className="relative flex min-h-screen min-h-[100svh] items-center overflow-hidden bg-ink isolate">

      <motion.div
        className="absolute inset-0 z-0"
        style={
          reduceMotion
            ? undefined
            : {
                y: bgY,
                scale: bgScale,
                willChange: 'transform',
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden',
                transform: 'translateZ(0)',
                WebkitTransform: 'translateZ(0)',
                transformStyle: 'flat',
                WebkitTransformStyle: 'flat',
              }
        }>

        {/* Render all frames permanently and fade them to prevent 
             DOM insertion flashes and decoding 'tearing'.
             A solid two-tier stacking order ensures zero brightness dip
             or background bleed-through during crossfading. */}
        {FRAMES.map((item, index) => {
          const isCurrent = frame === index;
          const isPrevious = prevFrame === index;
          const isVisible = isCurrent || isPrevious;

          // Incoming frame is on top (zIndex 2) fading in smoothly from 0 to 1.
          // Outgoing frame stays solid underneath (zIndex 1, opacity 1) until covered.
          // Inactive frames are hidden at zIndex 0.
          // In WebKit/Safari, providing both zIndex and translate3d Z depth prevents z-fighting:
          const zIndex = isCurrent ? 2 : isPrevious ? 1 : 0;
          const translateZ = isCurrent ? 'translate3d(0, 0, 1px)' : 'translate3d(0, 0, 0px)';

          return (
            <motion.div
              key={item.src}
              initial={false}
              animate={{
                opacity: isCurrent ? 1 : isPrevious ? 1 : 0,
              }}
              style={{
                zIndex,
                willChange: isVisible ? 'opacity' : 'auto',
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden',
                transform: translateZ,
                WebkitTransform: translateZ,
              }}
              transition={{ duration: 1.2, ease: [0.25, 0.1, 0.25, 1] }}
              className="absolute inset-0 pointer-events-none">

              <img
                src={item.src}
                alt={item.alt}
                loading={index === 0 ? 'eager' : 'lazy'}
                decoding="async"
                draggable={false}
                style={{
                  willChange: isVisible ? 'transform' : 'auto',
                  backfaceVisibility: 'hidden',
                  WebkitBackfaceVisibility: 'hidden',
                  transform: 'translateZ(0)',
                  WebkitTransform: 'translateZ(0)',
                  WebkitTouchCallout: 'none',
                  userSelect: 'none',
                }}
                className={`h-full w-full object-cover object-right sm:object-center ${
                  reduceMotion || !isVisible ? '' : 'animate-ken-burns'
                }`}
              />

            </motion.div>
          );
        })}

        <div className="absolute inset-0 z-10 pointer-events-none bg-ink/78 sm:bg-ink/72" />
        <div
          className="absolute inset-0 z-10 pointer-events-none"
          style={{
            background:
              'linear-gradient(to top, rgba(7,8,10,0.98) 0%, rgba(7,8,10,0.6) 55%, rgba(7,8,10,0.55) 100%)'
          }} />

        <div
          className="absolute inset-0 z-10 hidden sm:block pointer-events-none"
          style={{
            background:
              'linear-gradient(to right, rgba(7,8,10,0.95) 0%, rgba(7,8,10,0.7) 45%, rgba(7,8,10,0.2) 100%)'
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
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.16 }}
            transition={{ duration: 1.8, delay: 0.4, ease: EASE_SILK }}
            className="w-full">

            <BrandCrest className="animate-float-slow aspect-square w-full" />
          </motion.div>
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
          className="relative mb-6 inline-flex items-center gap-2.5 overflow-hidden border border-gold/40 bg-ink/60 px-3.5 py-2 backdrop-blur-sm sm:mb-7 sm:gap-3 sm:px-4">

          <span
            aria-hidden="true"
            className="animate-shimmer absolute inset-y-0 -left-full w-1/2 bg-gradient-to-r from-transparent via-gold/25 to-transparent" />

          <motion.span
            animate={{ opacity: [1, 0.25, 1] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
            className="relative h-1.5 w-1.5 bg-gold" />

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

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.95, ease: EASE_SILK }}
          className="mt-6 max-w-xl text-[14px] leading-relaxed text-cream/70 sm:mt-8 sm:text-base">

          From a single team kit to ten thousand campaign tees — Zevora Custom manufactures premium
          branded clothing with Japanese precision machinery, the finest cotton yarn and Italian
          printing inks. Every order is quoted personally, never checked out online.
        </motion.p>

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
                <motion.span
                  key={`${item.src}-${frame === i}`}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: frame === i ? 1 : 0 }}
                  transition={{
                    duration: frame === i && !reduceMotion ? FRAME_MS / 1000 : 0.25,
                    ease: 'linear'
                  }}
                  className="block h-full origin-left bg-gold" />

              </span>
            )}
          </div>
          <div className="mt-3 relative h-4 overflow-hidden">
            <AnimatePresence>
              <motion.span
                key={active.label}
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                exit={{ y: '-100%', opacity: 0 }}
                transition={{ duration: 0.3, ease: EASE_SILK }}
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