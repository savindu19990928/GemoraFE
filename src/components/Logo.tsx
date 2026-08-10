import React from 'react';
import { LOGO_IMAGE } from '../data/site';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  showWordmark?: boolean;
  className?: string;
}

const crestSize: Record<'sm' | 'md' | 'lg', string> = {
  sm: 'h-7 w-9',
  md: 'h-9 w-12',
  lg: 'h-16 w-24'
};

const wordSize: Record<'sm' | 'md' | 'lg', string> = {
  sm: 'text-lg',
  md: 'text-2xl',
  lg: 'text-4xl'
};

export function Logo({ size = 'md', showWordmark = true, className = '' }: LogoProps) {
  return (
    <span className={`flex items-center gap-3 ${className}`}>
      <img
        src={LOGO_IMAGE}
        alt="Gemora crown crest"
        className={`${crestSize[size]} object-contain`} />
      
      {showWordmark &&
      <span className="flex flex-col leading-none">
          <span className={`font-display ${wordSize[size]} tracking-[0.22em] text-cream`}>
            GEMORA
          </span>
          <span className="mt-1 text-[9px] uppercase tracking-widest2 text-gold/80">Apparel</span>
        </span>
      }
    </span>);

}