import React from 'react';
import { TRUST_MARKS } from '../../data/site';

export function TrustMarquee() {
  const items = [...TRUST_MARKS, ...TRUST_MARKS];

  return (
    <section
      aria-label="What we produce"
      className="texture-weave overflow-hidden border-y border-steel bg-coal py-5">
      
      <div className="flex w-max animate-marquee items-center gap-12 px-6">
        {items.map((mark, i) =>
        <span key={`${mark}-${i}`} className="flex items-center gap-12 whitespace-nowrap">
            <span className="text-[11px] uppercase tracking-widest2 text-mist">{mark}</span>
            <span className="h-1 w-1 shrink-0 rotate-45 bg-gold/70" aria-hidden="true" />
          </span>
        )}
      </div>
    </section>);

}