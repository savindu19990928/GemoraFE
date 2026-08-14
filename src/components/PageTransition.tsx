import React from 'react';
import { motion } from 'framer-motion';
import { useLocation } from 'react-router-dom';

/** Gives every route a soft entrance so navigation never feels like a hard cut. */
export function PageTransition({ children }: {children: React.ReactNode;}) {
  const { pathname } = useLocation();

  return (
    <motion.div
      key={pathname}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}>
      
      {children}
    </motion.div>);

}