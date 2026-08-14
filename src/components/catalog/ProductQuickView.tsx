import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckIcon, XIcon } from 'lucide-react';
import type { Product } from '../../types';
import { formatPrice, productImage } from '../../utils/api';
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

export function ProductQuickView({ product, onClose }: ProductQuickViewProps) {
  const { openQuote } = useQuote();
  const [sizes, setSizes] = useState<string[]>([]);
  const [colour, setColour] = useState(COLOURS[0].name);
  const [quantity, setQuantity] = useState('50');

  useEffect(() => {
    if (!product) return;
    setSizes([]);
    setColour(COLOURS[0].name);
    setQuantity('50');
  }, [product]);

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
    if (!product) return;
    const detail = [
    product.name,
    `${quantity} pcs`,
    colour,
    sizes.length ? `Sizes: ${sizes.join(', ')}` : ''].

    filter(Boolean).
    join(' · ');
    onClose();
    openQuote({ reason: 'promo', product: detail });
  };

  return (
    <AnimatePresence>
      {product &&
      <div className="fixed inset-0 z-[65] flex items-start justify-center overflow-y-auto p-4 sm:p-6">
          <motion.button
          type="button"
          aria-label="Close product details"
          onClick={onClose}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 cursor-default bg-black/85 backdrop-blur-sm" />
        
          <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={product.name}
          initial={{ opacity: 0, y: 34, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 18, scale: 0.98 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="relative my-6 grid w-full max-w-4xl gap-0 border border-steel bg-coal shadow-lift lg:grid-cols-2">
          
            <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="absolute right-4 top-4 z-10 rounded-full border border-steel bg-coal/80 p-2 text-mist transition hover:border-gold hover:text-gold">
            
              <XIcon className="h-4 w-4" />
            </button>

            <div className="texture-weave flex items-center justify-center border-b border-steel bg-ink p-12 lg:border-b-0 lg:border-r">
              <motion.img
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              src={productImage(product)}
              alt={product.name}
              className="max-h-56 w-full object-contain" />
            
            </div>

            <div className="p-7 sm:p-9">
              <span className="text-[10px] uppercase tracking-widest2 text-gold">
                {product.category?.name}
              </span>
              <h2 className="mt-3 font-display text-3xl font-light leading-tight text-cream">
                {product.name}
              </h2>
              <p className="mt-4 text-[14px] leading-relaxed text-mist">{product.description}</p>

              <div className="mt-6 flex items-baseline gap-3 border-y border-steel py-4">
                <span className="font-display text-2xl font-light text-gold">
                  {formatPrice(product.price)}
                </span>
                <span className="text-[11px] uppercase tracking-[0.12em] text-mist">
                  indicative · bulk pricing on quote
                </span>
              </div>

              <div className="mt-6">
                <span className="mb-3 block text-[11px] uppercase tracking-[0.18em] text-mist">
                  Colour — {colour}
                </span>
                <div className="flex flex-wrap gap-2.5">
                  {COLOURS.map((option) =>
                <button
                  key={option.name}
                  type="button"
                  onClick={() => setColour(option.name)}
                  aria-label={option.name}
                  aria-pressed={colour === option.name}
                  title={option.name}
                  className={`flex h-8 w-8 items-center justify-center border transition ${
                  colour === option.name ? 'border-gold' : 'border-steel hover:border-mist'}`
                  }>
                  
                      <span className="h-5 w-5" style={{ backgroundColor: option.hex }} />
                    </button>
                )}
                </div>
              </div>

              <div className="mt-6">
                <span className="mb-3 block text-[11px] uppercase tracking-[0.18em] text-mist">
                  Sizes
                </span>
                <div className="flex flex-wrap gap-2">
                  {SIZES.map((size) => {
                  const active = sizes.includes(size);
                  return (
                    <button
                      key={size}
                      type="button"
                      aria-pressed={active}
                      onClick={() =>
                      setSizes((prev) =>
                      prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]
                      )
                      }
                      className={`min-w-[46px] border px-2.5 py-2 text-[11px] transition ${
                      active ?
                      'border-gold bg-gold text-ink' :
                      'border-steel text-mist hover:border-gold/60 hover:text-cream'}`
                      }>
                      
                        {size}
                      </button>);

                })}
                </div>
              </div>

              <div className="mt-6">
                <label
                htmlFor="qv-qty"
                className="mb-3 block text-[11px] uppercase tracking-[0.18em] text-mist">
                
                  Quantity
                </label>
                <input
                id="qv-qty"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value.replace(/\D/g, ''))}
                inputMode="numeric"
                className="w-32 border border-steel bg-ink/60 px-4 py-3 text-sm text-cream outline-none transition focus:border-gold" />
              
              </div>

              <dl className="mt-7 divide-y divide-steel border-y border-steel text-[12px]">
                {FABRIC_SPECS.map(([label, value]) =>
              <div key={label} className="flex justify-between gap-4 py-2.5">
                    <dt className="text-mist">{label}</dt>
                    <dd className="text-right text-cream/85">{value}</dd>
                  </div>
              )}
              </dl>

              <button
              type="button"
              onClick={requestQuote}
              className="mt-7 flex w-full items-center justify-center gap-2 border border-gold bg-gold px-6 py-4 text-[11px] uppercase tracking-widest2 text-ink transition hover:bg-gold-light">
              
                <CheckIcon className="h-3.5 w-3.5" />
                Request Quotation
              </button>
              <p className="mt-3 text-center text-[11px] text-mist">
                No online checkout — we reply with a tailored quotation.
              </p>
            </div>
          </motion.div>
        </div>
      }
    </AnimatePresence>);

}