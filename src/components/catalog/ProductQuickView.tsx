import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRightIcon, XIcon } from 'lucide-react';
import type { Product } from '../../types';
import { productImage } from '../../utils/api';
import { LOGO_IMAGE } from '../../data/site';
import { useQuote } from '../../contexts/QuoteContext';

const SIZES = ['XS', 'S', 'M', 'L', 'XL', '2XL', '3XL', '4XL', '5XL'];

const COLOURS = [
{ name: 'Black', hex: '#101215' },
{ name: 'White', hex: '#f4f1ea' },
{ name: 'Navy', hex: '#1b2a41' },
{ name: 'Charcoal', hex: '#3a3f45' },
{ name: 'Maroon', hex: '#5c1a24' },
{ name: 'Forest', hex: '#1f3a2c' },
{ name: 'Royal Blue', hex: '#1d4ed8' },
{ name: 'Gold', hex: '#c9a227' }];


const FABRIC_SPECS = [
['Fabric', 'Combed premium cotton / performance blend'],
['Weight', '160 – 240 GSM depending on style'],
['Printing', 'Screen, DTF, sublimation or embroidery'],
['Minimum order', '25 pieces per design'],
['Lead time', '7 – 10 working days after approval']];


interface ProductQuickViewProps {
  product: Product | null;
  onClose: () => void;
}

/**
 * Product detail. On phones it is a bottom sheet pinned to the viewport with
 * its own internal scroll, so the panel can never grow taller than the screen
 * and get clipped; from `sm` up it becomes a centred dialog with the same
 * fixed header and quote footer always in reach.
 */
export function ProductQuickView({ product, onClose }: ProductQuickViewProps) {
  const { openQuote } = useQuote();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (product) {
      document.addEventListener('keydown', onKey);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [product, onClose]);

  const requestQuote = () => {
    onClose();
    openQuote();
  };

  // A live row without its own photo still falls back to the crest; that one
  // gets framed rather than cropped to fill.
  const isCrest = product ? productImage(product) === LOGO_IMAGE : false;

  return (
    <AnimatePresence>
      {product &&
      <div className="fixed inset-0 z-[65] flex items-end justify-center sm:items-center sm:p-6">
          <motion.button
          type="button"
          aria-label="Close product details"
          onClick={onClose}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          className="absolute inset-0 cursor-default bg-black/85 backdrop-blur-sm" />
        

          <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="quick-view-title"
          initial={{ opacity: 0, y: 28, scale: 0.99 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.99 }}
          transition={{ duration: 0.28, ease: [0.23, 1, 0.32, 1] }}
          className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden border border-steel bg-coal shadow-lift sm:max-h-[88vh]">
          
            {/* Header — the identity of the garment, always visible */}
            <div className="flex items-start justify-between gap-4 border-b border-steel px-5 py-4 sm:px-8 sm:py-5">
              <div className="min-w-0">
                <span className="text-[10px] uppercase tracking-widest2 text-gold">
                  {product.category?.name}
                </span>
                <h2
                id="quick-view-title"
                className="mt-1.5 truncate font-display text-xl font-light leading-tight text-cream sm:text-2xl">
                
                  {product.name}
                </h2>
              </div>
              <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="shrink-0 rounded-full border border-steel p-2 text-mist transition-colors duration-200 hover:border-gold hover:text-gold">
              
                <XIcon className="h-4 w-4" />
              </button>
            </div>

            {/* Everything else scrolls inside the panel, never past the screen */}
            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
              <div className="grid lg:grid-cols-2">
                <div className="relative aspect-[4/3] overflow-hidden border-b border-steel bg-ink lg:aspect-auto lg:min-h-[380px] lg:border-b-0 lg:border-r">
                  <motion.img
                  initial={{ opacity: 0, scale: 1.06 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.28, delay: 0.06, ease: [0.23, 1, 0.32, 1] }}
                  src={productImage(product)}
                  alt={product.name}
                  className={
                  isCrest ?
                  'texture-weave absolute inset-0 m-auto max-h-[55%] max-w-[55%] object-contain' :
                  'absolute inset-0 h-full w-full object-cover'
                  } />
                
                </div>

                <div className="p-5 sm:p-8">
                  <p className="text-[13px] leading-relaxed text-mist sm:text-[14px]">
                    {product.description}
                  </p>

                  <div className="mt-5 border-y border-steel py-4">
                    <span className="font-display text-xl font-light text-gold sm:text-2xl">
                      Pricing on request
                    </span>
                    <p className="mt-1.5 text-[12px] leading-relaxed text-mist">
                      We do not publish rates — every order is priced against your quantity, fabric
                      and print method. Send a request and our team replies with a full quotation.
                    </p>
                  </div>

                  <div className="mt-6">
                    <span className="mb-3 block text-[11px] uppercase tracking-[0.18em] text-mist">
                      Available colours
                    </span>
                    <ul className="flex flex-wrap gap-2.5">
                      {COLOURS.map((option) =>
                    <li
                      key={option.name}
                      title={option.name}
                      className="flex h-8 w-8 items-center justify-center border border-steel">
                      
                          <span
                        className="h-5 w-5"
                        style={{ backgroundColor: option.hex }}
                        aria-hidden="true" />
                      
                          <span className="sr-only">{option.name}</span>
                        </li>
                    )}
                    </ul>
                  </div>

                  <div className="mt-6">
                    <span className="mb-3 block text-[11px] uppercase tracking-[0.18em] text-mist">
                      Size range
                    </span>
                    <ul className="flex flex-wrap gap-2">
                      {SIZES.map((size) =>
                    <li
                      key={size}
                      className="min-w-[42px] border border-steel px-2.5 py-2 text-center text-[11px] text-mist">
                      
                          {size}
                        </li>
                    )}
                    </ul>
                  </div>

                  <dl className="mt-7 divide-y divide-steel border-y border-steel text-[12px]">
                    {FABRIC_SPECS.map(([label, value]) =>
                  <div key={label} className="flex justify-between gap-4 py-2.5">
                        <dt className="shrink-0 text-mist">{label}</dt>
                        <dd className="min-w-0 text-right text-cream/85">{value}</dd>
                      </div>
                  )}
                  </dl>
                </div>
              </div>
            </div>

            {/* The one action, pinned so it is reachable at any scroll position */}
            <div className="border-t border-steel bg-coal px-5 py-4 sm:px-8 sm:py-5">
              <motion.button
              whileTap={{ scale: 0.98 }}
              type="button"
              onClick={requestQuote}
              className="group flex w-full items-center justify-center gap-2 border border-gold bg-gold px-6 py-3.5 text-[11px] uppercase tracking-widest2 text-ink transition-colors duration-200 hover:bg-gold-light">
              
                Request for Quote
                <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-200 ease-out group-hover:translate-x-1" />
              </motion.button>
              <p className="mt-2.5 text-center text-[11px] text-mist">
                No online checkout — we reply with a tailored quotation.
              </p>
            </div>
          </motion.div>
        </div>
      }
    </AnimatePresence>);

}