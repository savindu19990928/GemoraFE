import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRightIcon } from 'lucide-react';
import { useQuote } from '../contexts/QuoteContext';
import { CONTACT, LOGO_IMAGE } from '../data/site';

interface CtaBannerProps {
  title?: string;
  description?: string;
}

export function CtaBanner({
  title = 'Tell us what you need. We will price it properly.',
  description = 'Share your quantity, colours and artwork — you will receive a detailed quotation with fabric options and a production timeline, usually within one business day.'
}: CtaBannerProps) {
  const { openQuote } = useQuote();

  return (
    <section className="relative overflow-hidden border-y border-steel bg-graphite py-20 lg:py-24">
      <img
        src={LOGO_IMAGE}
        alt=""
        aria-hidden="true"
        className="animate-float-slow pointer-events-none absolute -left-16 top-1/2 w-[40vw] max-w-[420px] -translate-y-1/2 opacity-[0.06]" />
      
      <motion.div
        initial={{ opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="relative mx-auto flex max-w-7xl flex-col items-start gap-10 px-5 sm:px-8 lg:flex-row lg:items-center lg:justify-between">
        
        <div className="max-w-2xl">
          <span className="mb-4 flex items-center gap-3 text-[11px] uppercase tracking-widest2 text-gold">
            <span className="h-px w-8 bg-gold/60" aria-hidden="true" />
            Request for Quote
          </span>
          <h2 className="font-display text-3xl font-light leading-tight text-cream sm:text-4xl lg:text-[2.75rem]">
            {title}
          </h2>
          <p className="mt-5 text-[15px] leading-relaxed text-mist">{description}</p>
        </div>
        <div className="flex w-full shrink-0 flex-col gap-3 sm:w-auto sm:flex-row lg:flex-col">
          <motion.button
            whileTap={{ scale: 0.97 }}
            type="button"
            onClick={() => openQuote()}
            className="group flex items-center justify-center gap-2 border border-gold bg-gold px-8 py-4 text-[11px] uppercase tracking-widest2 text-ink transition hover:bg-gold-light">
            
            Request for Quote
            <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
          </motion.button>
          <motion.a
            whileTap={{ scale: 0.97 }}
            href={CONTACT.whatsappHref}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-center border border-cream/25 px-8 py-4 text-[11px] uppercase tracking-widest2 text-cream transition hover:border-gold hover:text-gold">
            
            WhatsApp Us
          </motion.a>
          <Link
            to="/contact"
            className="flex items-center justify-center px-8 py-2 text-[11px] uppercase tracking-widest2 text-mist transition hover:text-gold">
            
            All contact details
          </Link>
        </div>
      </motion.div>
    </section>);

}