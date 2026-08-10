import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { CONTACT } from '../data/site';

export function WhatsAppFab() {
  return (
    <motion.a
      href={CONTACT.whatsappHref}
      target="_blank"
      rel="noreferrer"
      initial={{ opacity: 0, scale: 0.6, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 1.4, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ scale: 1.05 }}
      className="group fixed bottom-5 right-5 z-40 flex items-center gap-3 border border-gold/60 bg-coal/95 px-4 py-3 shadow-lift backdrop-blur-sm transition hover:border-gold"
      aria-label="Chat with Gemora Apparel on WhatsApp">
      
      <span className="relative flex h-8 w-8 items-center justify-center bg-gold text-ink">
        <MessageCircle className="h-4 w-4" />
        <span className="absolute inset-0 animate-ping bg-gold/40" aria-hidden="true" />
      </span>
      <span className="hidden text-[11px] uppercase tracking-widest2 text-cream sm:block">
        WhatsApp Us
      </span>
    </motion.a>);

}