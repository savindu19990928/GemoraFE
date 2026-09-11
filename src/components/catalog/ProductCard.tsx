import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useMotionTemplate, useSpring, type Variants } from 'framer-motion';
import { ArrowUpRightIcon, EyeIcon } from 'lucide-react';
import type { Product } from '../../types';
import { productImage } from '../../utils/api';
import { LOGO_IMAGE } from '../../data/site';
import { useTilt } from '../../hooks/useTilt';
import { useReveal } from '../../hooks/useReveal';
import { StaggerItem } from '../motion/Stagger';
import { EASE_SILK, staggerDelay } from '../../utils/motion';

interface ProductCardProps {
  product: Product;
  index: number;
  view: 'grid' | 'list';
  onQuickView: (product: Product) => void;
}

const EXIT = {
  opacity: 0,
  y: -10,
  scale: 0.96,
  transition: { duration: 0.2, ease: 'easeOut' as const }
};

/**
 * The card lands — fade in, rise, settle from 0.95 — and then unpacks: the
 * photograph settles out of an over-scale, the index pops, and the copy
 * arrives line by line rather than all at once with the frame.
 */
function cardVariants(delay: number): Variants {
  return {
    hidden: { opacity: 0, y: 24, scale: 0.96 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.65,
        ease: EASE_SILK,
        delay,
        staggerChildren: 0.055,
        delayChildren: delay + 0.16
      }
    }
  };
}

/** A single band of light travelling across the photograph on hover. */
function ShineSweep() {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute inset-y-0 -left-1/3 z-[2] w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-cream/[0.14] to-transparent transition-transform duration-700 ease-silk group-hover:translate-x-[420%]" />);


}

export function ProductCard({ product, index, view, onQuickView }: ProductCardProps) {
  const [hovered, setHovered] = useState(false);
  const cardRef = useRef<HTMLElement>(null);

  /* The reveal is driven by `animate`, NOT `whileInView`, and `initial` flips
     to "visible" once the card has landed.
     Framer only passes variant labels down to descendants through
     `initial`/`animate`. Every line of copy here is a `StaggerItem` with
     variants and no state of its own, so it depends on that inheritance — and
     when the catalog swaps grid for list, React reuses this <article> but
     remounts its whole subtree. Those fresh children used to mount into an
     already-revealed parent, inherit `initial="hidden"`, and have nothing left
     to animate them: switching back to card view rendered black cards with the
     image and every line of text stuck at opacity 0. Handing late arrivals a
     *visible* starting label is what makes the swap safe in both directions. */
  const revealed = useReveal(cardRef);
  const firstRender = useRef(true);
  useEffect(() => {
    firstRender.current = false;
  });
  const reveal = revealed ? 'visible' : 'hidden';
  const initialLabel = firstRender.current ? 'hidden' : reveal;

  const image = productImage(product);
  // Live API rows may still ship the bare crest; those keep the framed
  // treatment, real garment photography gets the full bleed.
  const isCrest = image === LOGO_IMAGE;
  const variants = cardVariants(staggerDelay(index, 0.08, 0.4));

  const { enabled: tiltOn, rotateX, rotateY, glareX, glareY, onPointerMove, onPointerLeave } =
  useTilt({ max: 5 });
  const glare = useMotionTemplate`radial-gradient(240px circle at ${glareX} ${glareY}, rgba(201,162,39,0.16), transparent 65%)`;

  /* The hover lift rides a spring in `style` rather than an `animate` prop, so
     the card stays the variant parent for the copy inside it. */
  const liftY = useSpring(0, { stiffness: 320, damping: 28, mass: 0.5 });
  useEffect(() => {
    liftY.set(tiltOn && hovered ? -6 : 0);
  }, [tiltOn, hovered, liftY]);

  const handleLeave = useCallback(() => {
    setHovered(false);
    onPointerLeave();
  }, [onPointerLeave]);

  const imageClass = isCrest ?
  'texture-weave absolute inset-0 m-auto max-h-[58%] max-w-[56%] object-contain opacity-90 transition-transform duration-700 ease-silk group-hover:scale-[1.07]' :
  'h-full w-full object-cover transition-transform duration-700 ease-silk group-hover:scale-[1.07]';

  if (view === 'list') {
    return (
      <motion.article
        ref={cardRef}
        variants={variants}
        initial={initialLabel}
        animate={reveal}
        exit={EXIT}
        whileTap={{ scale: 0.99, transition: { duration: 0.14, ease: 'easeOut' } }}
        className="group relative flex w-full min-w-0 max-w-full flex-col gap-5 overflow-hidden border border-steel bg-coal p-4 transition-colors duration-300 hover:border-gold/50 sm:flex-row sm:items-center sm:gap-6 sm:p-5">
        
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-gold transition-transform duration-500 ease-silk group-hover:scale-x-100" />
        
        <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden border border-steel bg-ink sm:aspect-auto sm:h-32 sm:w-44">
          <StaggerItem as="figure" motionType="zoom" duration={0.7} className="h-full">
            <img src={image} alt={product.name} loading="lazy" className={imageClass} />
          </StaggerItem>
          <ShineSweep />
        </div>
        <div className="min-w-0 flex-1">
          <StaggerItem
            as="span"
            motionType="right"
            distance={12}
            duration={0.45}
            className="block text-[10px] uppercase tracking-widest2 text-gold">
            
            {product.category?.name}
          </StaggerItem>
          <StaggerItem
            as="h3"
            distance={12}
            duration={0.5}
            className="mt-2 break-words font-display text-xl font-normal text-cream">
            
            {product.name}
          </StaggerItem>
          <StaggerItem
            as="p"
            distance={10}
            duration={0.5}
            className="mt-2 max-w-xl break-words text-[13px] leading-relaxed text-mist">
            
            {product.description}
          </StaggerItem>
        </div>
        <StaggerItem
          motionType="fade"
          duration={0.45}
          className="flex shrink-0 flex-col items-start gap-3 sm:items-end">
          
          <span className="text-[10px] uppercase tracking-[0.14em] text-mist">
            Pricing on request
          </span>
          <motion.button
            whileTap={{ scale: 0.97, transition: { duration: 0.14, ease: 'easeOut' } }}
            type="button"
            onClick={() => onQuickView(product)}
            className="group/btn relative flex min-h-[44px] items-center gap-2 overflow-hidden border border-steel px-5 py-2.5 text-[10px] uppercase tracking-widest2 text-cream">
            
            <span
              aria-hidden="true"
              className="absolute inset-0 translate-y-full bg-gold transition-transform duration-300 ease-silk group-hover/btn:translate-y-0" />
            
            <span className="relative flex items-center gap-2 transition-colors duration-200 group-hover/btn:text-ink">
              <EyeIcon className="h-3.5 w-3.5" aria-hidden="true" />
              Details
            </span>
          </motion.button>
        </StaggerItem>
      </motion.article>);

  }

  return (
    <motion.article
      ref={cardRef}
      variants={variants}
      initial={initialLabel}
      animate={reveal}
      exit={EXIT}
      whileTap={{ scale: 0.985, transition: { duration: 0.14, ease: 'easeOut' } }}
      onPointerEnter={() => setHovered(true)}
      onPointerMove={onPointerMove}
      onPointerLeave={handleLeave}
      style={{ perspective: 1200, WebkitPerspective: 1200 }}
      className="group relative h-full w-full min-w-0 max-w-full">
      
      <motion.div
        style={
        tiltOn ? { rotateX, rotateY, y: liftY, transformStyle: 'preserve-3d', WebkitTransformStyle: 'preserve-3d' } : undefined
        }
        className="relative flex h-full flex-col overflow-hidden border border-steel bg-coal transition-[border-color,box-shadow] duration-300 ease-silk group-hover:border-gold/45 group-hover:shadow-lift">
        
        {/* Cursor-tracked glare — desktop only, and only while the pointer is over the card */}
        {tiltOn &&
        <motion.span
          aria-hidden="true"
          style={{ backgroundImage: glare }}
          className="pointer-events-none absolute inset-0 z-[2] opacity-0 transition-opacity duration-300 ease-out group-hover:opacity-100" />

        }

        {/* The frame closes on hover: a gold hairline draws left-to-right along
             the top and right-to-left along the bottom. */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-[3] h-px origin-left scale-x-0 bg-gold transition-transform duration-500 ease-silk group-hover:scale-x-100" />
        
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[3] h-px origin-right scale-x-0 bg-gold/70 transition-transform duration-500 ease-silk group-hover:scale-x-100" />
        

        <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-steel bg-ink">
          <StaggerItem as="figure" motionType="zoom" duration={0.7} className="h-full">
            <img src={image} alt={product.name} loading="lazy" className={imageClass} />
          </StaggerItem>
          <ShineSweep />

          {/* Keeps the copy below legible against the brighter garment shots */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-coal to-transparent" />
          

          {/* Position in the range — the same numbering language as the showcase */}
          <StaggerItem
            as="span"
            motionType="pop"
            aria-hidden={true}
            className="absolute left-4 top-4 z-[3] font-display text-sm font-light text-gold/70">
            
            {String(index + 1).padStart(2, '0')}
          </StaggerItem>

          {/* Desktop hover affordance — purely visual; the whole card is the control */}
          <motion.span
            aria-hidden="true"
            animate={{ opacity: hovered && tiltOn ? 1 : 0 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="pointer-events-none absolute inset-0 z-[4] hidden items-center justify-center bg-ink/70 lg:flex">
            
            <motion.span
              animate={
              hovered && tiltOn ? { y: 0, scale: 1, opacity: 1 } : { y: 10, scale: 0.94, opacity: 0 }
              }
              transition={{ duration: 0.26, ease: EASE_SILK }}
              className="flex items-center gap-2 border border-gold px-5 py-3 text-[10px] uppercase tracking-widest2 text-gold">
              
              <EyeIcon className="h-3.5 w-3.5" />
              View Details
            </motion.span>
          </motion.span>
        </div>

        <div className="flex min-w-0 flex-1 flex-col p-5 sm:p-6">
          <StaggerItem
            as="span"
            motionType="right"
            distance={12}
            duration={0.45}
            className="block text-[10px] uppercase tracking-widest2 text-gold">
            
            {product.category?.name}
          </StaggerItem>
          <StaggerItem
            as="h3"
            distance={12}
            duration={0.5}
            className="mt-3 break-words font-display text-lg font-normal leading-snug text-cream">
            
            {product.name}
          </StaggerItem>
          <StaggerItem
            as="p"
            distance={10}
            duration={0.5}
            className="mt-2.5 line-clamp-3 break-words text-[13px] leading-relaxed text-mist">
            
            {product.description}
          </StaggerItem>

          <StaggerItem
            motionType="fade"
            duration={0.45}
            className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-steel pt-4 sm:mt-6">
            
            <span className="min-w-0 text-[10px] uppercase tracking-[0.14em] text-mist">
              Pricing on request
            </span>
            <span className="flex shrink-0 items-center gap-1.5 text-[10px] uppercase tracking-widest2 text-cream/70 transition-colors duration-200 group-hover:text-gold lg:hidden">
              Details
              <ArrowUpRightIcon className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
            </span>
          </StaggerItem>
        </div>
      </motion.div>

      {/* One control covering the whole card: a full-size touch target on
           mobile, and the hover trigger on desktop. No nested interactives. */}
      <button
        type="button"
        onClick={() => onQuickView(product)}
        className="absolute inset-0 z-10 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-ink">
        
        <span className="sr-only">View details for {product.name}</span>
      </button>
    </motion.article>);

}