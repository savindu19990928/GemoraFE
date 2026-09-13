import React from 'react';
import { BrandCrest } from './BrandCrest';
import { WORDMARK_IMAGE } from '../data/site';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  showWordmark?: boolean;
  className?: string;
  crestClassName?: string;
  wordmarkClassName?: string;
}

const crestSize: Record<'sm' | 'md' | 'lg', string> = {
  sm: 'h-8 w-10',
  md: 'h-10 w-12',
  lg: 'h-16 w-20'
};

const wordmarkSize: Record<'sm' | 'md' | 'lg', string> = {
  sm: 'h-6 sm:h-7 w-auto max-w-[100px] sm:max-w-[120px]',
  md: 'h-8 sm:h-9 w-auto max-w-[125px] sm:max-w-[155px]',
  lg: 'h-12 sm:h-14 w-auto max-w-[200px] sm:max-w-[250px]'
};

/**
 * The brand mark combines the ZVR monogram crest with the official
 * "ZEVORA CUSTOM" gold wordmark artwork, scaled responsively for each lockup size.
 */
export function Logo({
  size = 'md',
  showWordmark = true,
  className = '',
  crestClassName = '',
  wordmarkClassName = ''
}: LogoProps) {
  return (
    <span className={`flex items-center gap-2.5 sm:gap-3 ${className}`}>
      <BrandCrest
        label={showWordmark ? undefined : 'Zevora Custom'}
        className={`${crestClassName || crestSize[size]} shrink-0 transition-all duration-300`}
      />
      
      {showWordmark && (
        <img
          src={WORDMARK_IMAGE}
          alt="Zevora Custom"
          width={1024}
          height={371}
          decoding="async"
          draggable={false}
          className={`${wordmarkClassName || wordmarkSize[size]} object-contain select-none shrink-0 transition-all duration-300`}
        />
      )}
    </span>
  );
}