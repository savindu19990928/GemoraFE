import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BrandLoader } from './BrandLoader';
import { subscribeBusy } from '../utils/cursorSignals';

const MIN_VISIBLE_MS = 600;
const MAX_VISIBLE_MS = 3200;

/**
 * First-paint only. Holds the ink canvas with the crest loader while the
 * initial route settles, then clears. It never returns on later navigations —
 * pages own their own in-place loading states from that point on.
 */
export function BootOverlay() {
  const [busy, setBusy] = useState(true);
  const [minElapsed, setMinElapsed] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => subscribeBusy(setBusy), []);

  useEffect(() => {
    const min = setTimeout(() => setMinElapsed(true), MIN_VISIBLE_MS);
    // Never let a stalled request trap the page behind the overlay.
    const max = setTimeout(() => setDone(true), MAX_VISIBLE_MS);
    return () => {
      clearTimeout(min);
      clearTimeout(max);
    };
  }, []);

  useEffect(() => {
    if (done || busy || !minElapsed) return;
    const t = setTimeout(() => setDone(true), 120);
    return () => clearTimeout(t);
  }, [busy, minElapsed, done]);

  useEffect(() => {
    if (done) return;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [done]);

  return (
    <AnimatePresence>
      {!done &&
      <motion.div
        initial={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
        className="fixed inset-0 z-[200] flex items-center justify-center bg-ink px-6">
        
          <BrandLoader size="lg" label="Gemora Apparel" />
        </motion.div>
      }
    </AnimatePresence>);

}