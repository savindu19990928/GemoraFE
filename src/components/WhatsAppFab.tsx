import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { MessageCircleIcon } from 'lucide-react';
import { CONTACT } from '../data/site';
import { EASE_SILK } from '../utils/motion';

export function WhatsAppFab() {
  const reduceMotion = useReducedMotion();

  return (
    <motion.a
      href={CONTACT.whatsappHref}
      target="_blank"
      rel="noreferrer"
      initial={{ opacity: 0, scale: 0.6, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 1.4, duration: 0.6, ease: EASE_SILK }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.92 }}
      className="group fixed bottom-4 right-4 z-30 flex items-center gap-3 border border-gold/60 bg-coal/95 px-3.5 py-3 shadow-lift backdrop-blur-sm transition-colors hover:border-gold sm:bottom-5 sm:right-5 sm:px-4"
      aria-label="Chat with Gemora Apparel on WhatsApp">
      
      {/* A slow lean, not a bounce — enough to catch the eye on a phone where
           this is the only persistent action on screen. */}
      <motion.span
        animate={reduceMotion ? undefined : { y: [0, -2.5, 0] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
        className="relative flex h-8 w-8 items-center justify-center bg-gold text-ink">
        
        <MessageCircleIcon className="h-4 w-4" />
        <span className="absolute inset-0 animate-ping bg-gold/40" aria-hidden="true" />
      </motion.span>
      <span className="hidden text-[11px] uppercase tracking-widest2 text-cream sm:block">
        WhatsApp Us
      </span>
    </motion.a>);

}