import React from 'react';
import { motion } from 'framer-motion';
import { EyeIcon, FileTextIcon } from 'lucide-react';
import type { Product } from '../../types';
import { formatPrice, productImage } from '../../utils/api';

interface ProductCardProps {
  product: Product;
  index: number;
  view: 'grid' | 'list';
  onQuickView: (product: Product) => void;
  onQuote: (product: Product) => void;
}

export function ProductCard({ product, index, view, onQuickView, onQuote }: ProductCardProps) {
  const image = productImage(product);

  if (view === 'list') {
    return (
      <motion.article
        layout
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: Math.min(index * 0.04, 0.3) }}
        className="group flex flex-col gap-6 border border-steel bg-coal p-5 transition-colors duration-500 hover:border-gold/50 sm:flex-row sm:items-center">
        
        <div className="texture-weave flex h-32 w-full shrink-0 items-center justify-center border border-steel bg-ink sm:w-40">
          <img
            src={image}
            alt={product.name}
            className="h-20 w-24 object-contain opacity-90 transition-transform duration-700 ease-silk group-hover:scale-105" />
          
        </div>
        <div className="min-w-0 flex-1">
          <span className="text-[10px] uppercase tracking-widest2 text-gold">
            {product.category?.name}
          </span>
          <h3 className="mt-2 font-display text-xl font-normal text-cream">{product.name}</h3>
          <p className="mt-2 max-w-xl text-[13px] leading-relaxed text-mist">{product.description}</p>
        </div>
        <div className="flex shrink-0 flex-col items-start gap-3 sm:items-end">
          <span className="text-[13px] text-cream">{formatPrice(product.price)}</span>
          <span className="text-[10px] uppercase tracking-[0.12em] text-mist">Bulk price on quote</span>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => onQuickView(product)}
              className="border border-steel px-4 py-2.5 text-[10px] uppercase tracking-widest2 text-cream transition hover:border-gold hover:text-gold">
              
              Details
            </button>
            <button
              type="button"
              onClick={() => onQuote(product)}
              className="border border-gold bg-gold px-4 py-2.5 text-[10px] uppercase tracking-widest2 text-ink transition hover:bg-gold-light">
              
              Get Quote
            </button>
          </div>
        </div>
      </motion.article>);

  }

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: Math.min(index * 0.04, 0.35), ease: [0.22, 1, 0.36, 1] }}
      className="group flex flex-col border border-steel bg-coal transition-colors duration-500 hover:border-gold/50">
      
      <div className="texture-weave relative flex h-56 items-center justify-center overflow-hidden border-b border-steel bg-ink">
        <img
          src={image}
          alt={product.name}
          className="h-28 w-36 object-contain opacity-90 transition-transform duration-[900ms] ease-silk group-hover:scale-110" />
        
        <div className="absolute inset-0 hidden items-center justify-center gap-2 bg-ink/85 opacity-0 transition-opacity duration-400 group-hover:opacity-100 lg:flex">
          <button
            type="button"
            onClick={() => onQuickView(product)}
            className="flex items-center gap-2 border border-cream/30 px-4 py-2.5 text-[10px] uppercase tracking-widest2 text-cream transition hover:border-gold hover:text-gold">
            
            <EyeIcon className="h-3.5 w-3.5" />
            Details
          </button>
          <button
            type="button"
            onClick={() => onQuote(product)}
            className="flex items-center gap-2 border border-gold bg-gold px-4 py-2.5 text-[10px] uppercase tracking-widest2 text-ink transition hover:bg-gold-light">
            
            <FileTextIcon className="h-3.5 w-3.5" />
            Quote
          </button>
        </div>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <span className="text-[10px] uppercase tracking-widest2 text-gold">
          {product.category?.name}
        </span>
        <h3 className="mt-3 font-display text-lg font-normal leading-snug text-cream">
          {product.name}
        </h3>
        <p className="mt-2.5 line-clamp-3 flex-1 text-[13px] leading-relaxed text-mist">
          {product.description}
        </p>
        <div className="mt-5 flex items-end justify-between border-t border-steel pt-4">
          <span className="text-[13px] text-cream">{formatPrice(product.price)}</span>
          <span className="text-[10px] uppercase tracking-[0.12em] text-mist">per piece</span>
        </div>

        {/* Touch devices get permanent actions instead of the hover overlay */}
        <div className="mt-4 grid grid-cols-2 gap-2 lg:hidden">
          <motion.button
            whileTap={{ scale: 0.96 }}
            type="button"
            onClick={() => onQuickView(product)}
            className="border border-steel py-3 text-[10px] uppercase tracking-widest2 text-cream">
            
            Details
          </motion.button>
          <motion.button
            whileTap={{ scale: 0.96 }}
            type="button"
            onClick={() => onQuote(product)}
            className="border border-gold bg-gold py-3 text-[10px] uppercase tracking-widest2 text-ink">
            
            Quote
          </motion.button>
        </div>
      </div>
    </motion.article>);

}