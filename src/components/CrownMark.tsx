import React from 'react';

/** The Gemora crest reduced to its crown, for places too small for the full logo. */
export function CrownMark({ className = '' }: {className?: string;}) {
  return (
    <svg viewBox="0 0 32 27" fill="none" className={className} aria-hidden="true" focusable="false">
      <path
        d="M2.4 8.4 L9 13.6 L16 4.2 L23 13.6 L29.6 8.4 L27 21.4 H5 L2.4 8.4 Z"
        fill="currentColor" />
      
      <rect x="4.6" y="22.7" width="22.8" height="2.6" fill="currentColor" />
      <circle cx="16" cy="3" r="2.1" fill="currentColor" />
      <circle cx="2.4" cy="7.2" r="1.8" fill="currentColor" />
      <circle cx="29.6" cy="7.2" r="1.8" fill="currentColor" />
    </svg>);

}