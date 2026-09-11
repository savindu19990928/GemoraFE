import React from 'react';
import { LOGO_MARK } from '../data/site';

interface BrandCrestProps {
  /** Sizing, positioning and opacity are supplied by the caller. */
  className?: string;
  /** Screen-reader label. Omitted (decorative) by default. */
  label?: string;
}

/**
 * The ZVR monogram, on its own.
 *
 * The supplied asset is the mark with no wordmark in it — the brand name is
 * set in type beside it (see `Logo`) so it stays crisp at every size. The
 * artwork is contained rather than cropped, and `mix-blend-screen` drops the
 * dark halo baked into the PNG into whichever dark surface the mark sits on.
 */
export function BrandCrest({ className = '', label }: BrandCrestProps) {
  return (
    <span
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={`block bg-center bg-no-repeat mix-blend-screen ${className}`}
      style={{
        backgroundImage: `url(${LOGO_MARK})`,
        backgroundSize: 'contain'
      }} />);


}