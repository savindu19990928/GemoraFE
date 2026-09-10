import React from 'react';
import { BrandCrest } from './BrandCrest';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  showWordmark?: boolean;
  className?: string;
}

const crestSize: Record<'sm' | 'md' | 'lg', string> = {
  sm: 'h-8 w-10',
  md: 'h-10 w-12',
  lg: 'h-16 w-20'
};

const wordSize: Record<'sm' | 'md' | 'lg', string> = {
  sm: 'text-lg',
  md: 'text-2xl',
  lg: 'text-4xl'
};

export function Logo({ size = 'md', showWordmark = true, className = '' }: LogoProps) {
  return (
    <span className={`flex items-center gap-3 ${className}`}>
      <BrandCrest
        label="Zevora Custom"
        className={`${crestSize[size]} shrink-0`} />
      
      {showWordmark &&
      <span className="flex flex-col leading-none">
          <span className={`font-display ${wordSize[size]} tracking-[0.22em] text-cream`}>
            ZEVORA
          </span>
          <span className="mt-1 text-[9px] uppercase tracking-widest2 text-gold/80">Custom</span>
        </span>
      }
    </span>);

}