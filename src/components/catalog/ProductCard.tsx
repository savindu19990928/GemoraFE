import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRightIcon, EyeIcon } from 'lucide-react';
import type { Product } from '../../types';
import { productImage } from '../../utils/api';

interface ProductCardProps {
  product: Product;
  index: number;
  view: 'grid' | 'list';
  onQuickView: (product: Product) => void;
}

export function ProductCard({ product, index, view, onQuickView }: ProductCardProps) {
  const image = productImage(product);
  const delay = Math.min(index * 0.04, 0.32);

  if (view === 'list') {
    return (
      <motion.article
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, transition: { duration: 0.18, ease: 'easeOut' } }}
        transition={{ duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}
        className="group flex w-full min-w-0 max-w-full flex-col gap-5 overflow-hidden border border-steel bg-coal p-4 transition-colors duration-300 hover:border-gold/50 sm:flex-row sm:items-center sm:gap-6 sm:p-5">
        
        <div className="texture-weave flex aspect-[16/10] w-full shrink-0 items-center justify-center overflow-hidden border border-steel bg-ink sm:aspect-auto sm:h-32 sm:w-40">
          <img
            src={image}
            alt={product.name}
            loading="lazy"
            className="max-h-[62%] max-w-[58%] object-contain opacity-90 transition-transform duration-500 ease-silk group-hover:scale-105 sm:max-h-[64%] sm:max-w-[62%]" />
          
        </div>
        <div className="min-w-0 flex-1">
          <span className="text-[10px] uppercase tracking-widest2 text-gold">
            {product.category?.name}
          </span>
          <h3 className="mt-2 break-words font-display text-xl font-normal text-cream">
            {product.name}
          </h3>
          <p className="mt-2 max-w-xl break-words text-[13px] leading-relaxed text-mist">
            {product.description}
          </p>
        </div>
        <div className="flex shrink-0 flex-col items-start gap-3 sm:items-end">
          <span className="text-[10px] uppercase tracking-[0.14em] text-mist">
            Pricing on request
          </span>
          <motion.button
            whileTap={{ scale: 0.97 }}
            type="button"
            onClick={() => onQuickView(product)}
            className="flex items-center gap-2 border border-steel px-5 py-2.5 text-[10px] uppercase tracking-widest2 text-cream transition-colors duration-200 hover:border-gold hover:text-gold">
            
            <EyeIcon className="h-3.5 w-3.5" />
            Details
          </motion.button>
        </div>
      </motion.article>);

  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 22 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, transition: { duration: 0.18, ease: 'easeOut' } }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
      className="group flex h-full w-full min-w-0 max-w-full flex-col overflow-hidden border border-steel bg-coal transition-colors duration-300 hover:border-gold/50">
      
      {/* Fluid aspect box rather than fixed heights, so the frame scales with
           the card at every width instead of cropping on narrow screens. */}
      <div className="texture-weave relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden border-b border-steel bg-ink sm:aspect-[4/3]">
        <img
          src={image}
          alt={product.name}
          loading="lazy"
          className="max-h-[62%] max-w-[58%] object-contain opacity-90 transition-transform duration-700 ease-silk group-hover:scale-110" />
        
        {/* Gold sweep on hover — desktop only, where a pointer exists */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-px origin-left scale-x-0 bg-gold transition-transform duration-500 ease-silk group-hover:scale-x-100 lg:block" />
        
        <div className="absolute inset-0 hidden items-center justify-center bg-ink/85 opacity-0 transition-opacity duration-200 ease-out group-hover:opacity-100 lg:flex">
          <button
            type="button"
            onClick={() => onQuickView(product)}
            className="flex items-center gap-2 border border-gold px-5 py-3 text-[10px] uppercase tracking-widest2 text-gold transition-colors duration-200 hover:bg-gold hover:text-ink">
            
            <EyeIcon className="h-3.5 w-3.5" />
            View Details
          </button>
        </div>
      </div>

      <div className="flex min-w-0 flex-1 flex-col p-5 sm:p-6">
        <span className="text-[10px] uppercase tracking-widest2 text-gold">
          {product.category?.name}
        </span>
        <h3 className="mt-3 break-words font-display text-lg font-normal leading-snug text-cream">
          {product.name}
        </h3>
        <p className="mt-2.5 line-clamp-3 break-words text-[13px] leading-relaxed text-mist">
          {product.description}
        </p>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-steel pt-4 sm:mt-6">
          <span className="min-w-0 text-[10px] uppercase tracking-[0.14em] text-mist">
            Pricing on request
          </span>
          <motion.button
            whileTap={{ scale: 0.96 }}
            type="button"
            onClick={() => onQuickView(product)}
            className="flex shrink-0 items-center gap-1.5 border border-steel px-4 py-2.5 text-[10px] uppercase tracking-widest2 text-cream transition-colors duration-200 hover:border-gold hover:text-gold lg:hidden">
            
            Details
            <ArrowUpRightIcon className="h-3.5 w-3.5 text-gold" />
          </motion.button>
        </div>
      </div>
    </motion.article>);

}