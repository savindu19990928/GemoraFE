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
  sm: 'text-[15px]',
  md: 'text-xl',
  lg: 'text-3xl'
};

const subSize: Record<'sm' | 'md' | 'lg', string> = {
  sm: 'text-[8px]',
  md: 'text-[10px]',
  lg: 'text-[13px]'
};

/**
 * The mark carries no type of its own, so the brand name is set in Cinzel —
 * the face used in the supplied lockup artwork — and stays sharp at any size.
 */
export function Logo({ size = 'md', showWordmark = true, className = '' }: LogoProps) {
  return (
    <span className={`flex items-center gap-3 ${className}`}>
      <BrandCrest
        label={showWordmark ? undefined : 'Zevora Custom'}
        className={`${crestSize[size]} shrink-0`} />
      
      {showWordmark &&
      <span className="flex flex-col leading-none">
          <span className={`font-brand font-semibold ${wordSize[size]} tracking-[0.14em] text-cream`}>
            ZEVORA
          </span>
          <span
          className={`mt-1.5 font-brand ${subSize[size]} tracking-[0.34em] text-gold`}>
          
            CUSTOM
          </span>
        </span>
      }
    </span>);

}