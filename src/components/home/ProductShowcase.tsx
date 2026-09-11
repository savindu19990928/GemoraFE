import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform } from
'framer-motion';
import { ArrowUpRightIcon } from 'lucide-react';
import { SectionHeading } from '../SectionHeading';
import { CtaButton } from '../CtaButton';
import { Stagger, StaggerItem } from '../motion/Stagger';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { useQuote } from '../../contexts/QuoteContext';
import { SIGNATURE_PIECES, type SignaturePiece } from '../../data/site';
import { EASE_SILK } from '../../utils/motion';

interface PanelProps {
  piece: SignaturePiece;
  index: number;
  onActive: (index: number) => void;
}

/**
 * One tall garment panel in the desktop column. It reports itself as active
 * while it holds the middle of the screen, and its photograph drifts and
 * settles from a slight over-scale as the panel crosses the viewport.
 */
function ShowcasePanel({ piece, index, onActive }: PanelProps) {
  const ref = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const inView = useInView(ref, { amount: 0.35 });

  useEffect(() => {
    if (inView) onActive(index);
  }, [inView, index, onActive]);

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.14, 1, 1.06]);
  const y = useTransform(scrollYProgress, [0, 1], ['-3%', '3%']);

  return (
    <motion.figure
      ref={ref}
      initial={{ opacity: 0, y: 44, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '0px 0px -40px 0px' }}
      transition={{ duration: 0.7, ease: EASE_SILK }}
      className="relative overflow-hidden border border-steel bg-ink">
      
      <div className="aspect-[4/5] w-full overflow-hidden">
        <motion.img
          src={piece.image}
          alt={piece.alt}
          loading="lazy"
          style={reduceMotion ? undefined : { scale, y }}
          className="h-full w-full object-cover" />
        
      </div>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink to-transparent" />
      
      <figcaption className="absolute inset-x-0 bottom-0 flex items-baseline gap-4 p-7">
        <span className="font-display text-2xl font-light text-gold/70">
          {String(index + 1).padStart(2, '0')}
        </span>
        <span className="font-display text-2xl font-light text-cream">{piece.name}</span>
      </figcaption>
    </motion.figure>);

}

export function ProductShowcase() {
  const { openQuote } = useQuote();
  const isDesktop = useMediaQuery('(min-width: 1024px)');
  const [active, setActive] = useState(0);
  const [mobileIndex, setMobileIndex] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);

  const handleActive = useCallback((index: number) => setActive(index), []);

  const onTrackScroll = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const step = el.scrollWidth / SIGNATURE_PIECES.length;
    setMobileIndex(Math.round(el.scrollLeft / step));
  }, []);

  const piece = SIGNATURE_PIECES[active] ?? SIGNATURE_PIECES[0];

  return (
    <section
    /* `overflow-clip`, never `overflow-hidden` — hidden would turn this
       section into a scroll container and kill the sticky spec panel. */
      className="relative overflow-clip bg-coal py-20 lg:py-32"
      aria-labelledby="showcase-heading">
      
      {/* Ambient wash — pure transform animation, no blur filters */}
      <span
        aria-hidden="true"
        className="animate-drift-b pointer-events-none absolute -left-40 top-1/4 h-[520px] w-[520px] rounded-full opacity-50"
        style={{ background: 'radial-gradient(circle, rgba(201,162,39,0.10), transparent 68%)' }} />
      

      <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Signature range"
            title={<span id="showcase-heading">Five pieces most orders start from</span>}
            description="Scroll through the shortlist we quote most often — the fabric weights, finishes and print methods behind each one." />
          
          <Link
            to="/catalog"
            className="group flex shrink-0 items-center gap-2 text-[11px] uppercase tracking-widest2 text-gold">
            
            All products
            <ArrowUpRightIcon className="h-3.5 w-3.5 transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>

        {isDesktop ? (
        /* Desktop: a pinned spec panel beside a scrolling column of garments */
        <div className="mt-16 grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="sticky top-28">
              <div className="flex items-baseline gap-3 border-b border-steel pb-5">
                <span className="font-display text-5xl font-light text-gold">
                  {String(active + 1).padStart(2, '0')}
                </span>
                <span className="text-[11px] uppercase tracking-widest2 text-mist">
                  / {String(SIGNATURE_PIECES.length).padStart(2, '0')}
                </span>
              </div>

              <div className="relative mt-8 min-h-[320px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={piece.id}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.28, ease: EASE_SILK }}>
                    
                    <span className="text-[10px] uppercase tracking-widest2 text-gold">
                      {piece.category}
                    </span>
                    <h3 className="mt-4 font-display text-4xl font-light leading-tight text-cream">
                      {piece.name}
                    </h3>
                    <p className="mt-5 max-w-md text-[15px] leading-relaxed text-mist">
                      {piece.blurb}
                    </p>
                    <ul className="mt-8 grid gap-x-6 gap-y-3 sm:grid-cols-2">
                      {piece.specs.map((spec, i) =>
                      <motion.li
                        key={spec}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.28, delay: 0.06 + i * 0.05, ease: EASE_SILK }}
                        className="flex items-start gap-2.5 text-[13px] leading-relaxed text-cream/75">
                        
                          <span
                          aria-hidden="true"
                          className="mt-2 h-1 w-1 shrink-0 bg-gold" />
                        
                          {spec}
                        </motion.li>
                      )}
                    </ul>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="mt-10 flex items-center gap-1.5" aria-hidden="true">
                {SIGNATURE_PIECES.map((item, i) =>
                <span key={item.id} className="h-px w-10 overflow-hidden bg-cream/15">
                    <motion.span
                    animate={{ scaleX: i <= active ? 1 : 0 }}
                    transition={{ duration: 0.4, ease: EASE_SILK }}
                    className="block h-full origin-left bg-gold" />
                  
                  </span>
                )}
              </div>

              <div className="mt-10">
                <CtaButton onClick={() => openQuote({ notes: `Product: ${piece.name}` })}>
                  Quote this piece
                </CtaButton>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-20 lg:col-span-7">
            {SIGNATURE_PIECES.map((item, i) =>
            <ShowcasePanel key={item.id} piece={item} index={i} onActive={handleActive} />
            )}
          </div>
          </div>) : (

        /* Mobile: a swipeable rail — each card enters as it is dragged into
           frame, then unpacks its own copy one line at a time. */
        <div>
          <Stagger
            innerRef={trackRef}
            onScroll={onTrackScroll}
            step={0.1}
            className="no-scrollbar -mx-5 mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-1 sm:-mx-8 sm:px-8 touch-pan-x overscroll-x-contain">
            
            {SIGNATURE_PIECES.map((item, i) =>
            <StaggerItem
              key={item.id}
              as="article"
              motionType="up"
              distance={28}
              duration={0.55}
              childStep={0.06}
              pressable
              className="w-[78vw] max-w-[340px] shrink-0 snap-center border border-steel bg-ink">
              
                <div className="relative aspect-[4/5] w-full overflow-hidden">
                  <StaggerItem as="figure" motionType="scale" duration={0.8} className="h-full">
                    <img
                    src={item.image}
                    alt={item.alt}
                    loading="lazy"
                    className="h-full w-full object-cover" />
                  
                  </StaggerItem>
                  <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink to-transparent" />
                
                  <StaggerItem
                  as="span"
                  motionType="pop"
                  className="absolute left-5 top-5 font-display text-xl font-light text-gold/80">
                  
                    {String(i + 1).padStart(2, '0')}
                  </StaggerItem>
                </div>
                <div className="p-5">
                  <StaggerItem
                  as="span"
                  motionType="right"
                  distance={12}
                  duration={0.45}
                  className="block text-[10px] uppercase tracking-widest2 text-gold">
                  
                    {item.category}
                  </StaggerItem>
                  <StaggerItem
                  as="h3"
                  distance={12}
                  duration={0.5}
                  className="mt-2.5 font-display text-xl font-light text-cream">
                  
                    {item.name}
                  </StaggerItem>
                  <StaggerItem
                  as="p"
                  distance={10}
                  duration={0.5}
                  className="mt-2.5 text-[13px] leading-relaxed text-mist">
                  
                    {item.blurb}
                  </StaggerItem>
                  <ul className="mt-4 space-y-2 border-t border-steel pt-4">
                    {item.specs.slice(0, 3).map((spec) =>
                  <StaggerItem
                    key={spec}
                    as="li"
                    motionType="right"
                    distance={10}
                    duration={0.4}
                    className="flex items-start gap-2.5 text-[12px] text-cream/70">
                    
                        <span aria-hidden="true" className="mt-1.5 h-1 w-1 shrink-0 bg-gold" />
                        {spec}
                      </StaggerItem>
                  )}
                  </ul>
                </div>
              </StaggerItem>
            )}
          </Stagger>

          <div className="mt-6 flex items-center gap-1.5" aria-hidden="true">
            {SIGNATURE_PIECES.map((item, i) =>
            <span key={item.id} className="h-px flex-1 overflow-hidden bg-cream/15">
                <motion.span
                animate={{ scaleX: i === mobileIndex ? 1 : 0 }}
                transition={{ duration: 0.3, ease: EASE_SILK }}
                className="block h-full origin-left bg-gold" />
              
              </span>
            )}
          </div>

          <div className="mt-8">
            <CtaButton fullWidth onClick={() => openQuote()}>
              Request a quotation
            </CtaButton>
          </div>
          </div>)
        }
      </div>
    </section>);

}