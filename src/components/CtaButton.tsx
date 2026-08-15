import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRightIcon } from 'lucide-react';

type CtaVariant = 'solid' | 'outline' | 'gold' | 'ghost';

interface CtaButtonProps {
  children: React.ReactNode;
  variant?: CtaVariant;
  /** Renders a router link instead of a button. */
  to?: string;
  onClick?: () => void;
  type?: 'button' | 'submit';
  showArrow?: boolean;
  fullWidth?: boolean;
  className?: string;
  ariaLabel?: string;
}

const BASE =
'group relative inline-flex items-center justify-center overflow-hidden px-8 py-4 text-[11px] uppercase tracking-widest2 min-h-[52px] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-ink';

const SHELL: Record<CtaVariant, string> = {
  solid: 'border border-gold bg-gold text-ink',
  outline: 'border border-cream/25 text-cream hover:border-gold',
  gold: 'border border-gold text-gold',
  ghost: 'border border-transparent text-gold'
};

/** The fill that rises behind the label on hover — transform only, no repaint. */
const SWEEP: Record<CtaVariant, string> = {
  solid: 'bg-gold-light',
  outline: 'bg-gold',
  gold: 'bg-gold',
  ghost: 'bg-gold/10'
};

/** Variants whose fill is light enough that the label must flip to ink. */
const INVERTS_ON_HOVER: CtaVariant[] = ['outline', 'gold'];

/**
 * The site's one call-to-action. A fill rises from the bottom edge, the label
 * lifts a hair with it and the arrow steps forward — a single 240ms gesture
 * rather than three unrelated hover effects.
 */
export function CtaButton({
  children,
  variant = 'solid',
  to,
  onClick,
  type = 'button',
  showArrow = true,
  fullWidth = false,
  className = '',
  ariaLabel
}: CtaButtonProps) {
  const classes = `${BASE} ${SHELL[variant]} ${fullWidth ? 'w-full' : ''} ${className}`;

  const inner =
  <>
      <span
      aria-hidden="true"
      className={`absolute inset-0 translate-y-full transition-transform duration-300 ease-silk group-hover:translate-y-0 ${SWEEP[variant]}`} />
    
      <span
      className={`relative flex items-center gap-2.5 transition-colors duration-200 ${
      INVERTS_ON_HOVER.includes(variant) ? 'group-hover:text-ink' : ''}`
      }>
      
        {children}
        {showArrow &&
      <ArrowRightIcon
        className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 ease-out group-hover:translate-x-1"
        aria-hidden="true" />

      }
      </span>
    </>;


  if (to) {
    return (
      <motion.div whileTap={{ scale: 0.98 }} className={fullWidth ? 'w-full' : 'inline-flex'}>
        <Link to={to} aria-label={ariaLabel} className={classes}>
          {inner}
        </Link>
      </motion.div>);

  }

  return (
    <motion.button
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.14, ease: 'easeOut' }}
      type={type}
      onClick={onClick}
      aria-label={ariaLabel}
      className={classes}>
      
      {inner}
    </motion.button>);

}