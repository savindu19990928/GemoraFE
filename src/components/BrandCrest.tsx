import React from 'react';
import { LOGO_IMAGE } from '../data/site';

interface BrandCrestProps {
  /** Sizing, positioning and opacity are supplied by the caller. */
  className?: string;
  /** Screen-reader label. Omitted (decorative) by default. */
  label?: string;
}

/**
 * The ZVR monogram lifted out of the supplied stacked brand asset.
 *
 * The artwork ships as a square lockup (monogram above the wordmark) on a
 * black field, so it is framed as a background and positioned on the monogram
 * alone. `mix-blend-screen` drops the black field into whichever dark surface
 * the mark sits on, which is every surface it is used on.
 */
export function BrandCrest({ className = '', label }: BrandCrestProps) {
  return (
    <span
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={`block bg-no-repeat mix-blend-screen ${className}`}
      style={{
        backgroundImage: `url(${LOGO_IMAGE})`,
        backgroundSize: '235%',
        backgroundPosition: '53% 30%'
      }} />);


}