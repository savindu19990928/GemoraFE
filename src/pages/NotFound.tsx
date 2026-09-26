import React from 'react';
import { Link } from 'react-router-dom';
import { Logo } from '../components/Logo';
import { SeoHead } from '../components/SeoHead';

export function NotFound() {
  return (
    <main className="flex min-h-[100svh] items-center justify-center bg-ink px-6 py-32">
      <SeoHead
        title="Page Not Found | Zevora Custom"
        description="The requested page could not be found on Zevora Custom."
        noindex={true}
      />
      <div className="max-w-md text-center">
        <Logo size="lg" showWordmark={false} className="justify-center opacity-60" />
        <p className="mt-8 text-[11px] uppercase tracking-widest2 text-gold">Error 404</p>
        <h1 className="mt-4 font-display text-4xl font-light text-cream">
          This page has been unstitched
        </h1>
        <p className="mt-4 text-[14px] leading-relaxed text-mist">
          The page you are looking for no longer exists. Let&apos;s get you back to the catalog.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            to="/"
            className="border border-gold bg-gold px-7 py-3.5 text-[11px] uppercase tracking-widest2 text-ink transition hover:bg-gold-light">
            
            Back Home
          </Link>
          <Link
            to="/catalog"
            className="border border-cream/25 px-7 py-3.5 text-[11px] uppercase tracking-widest2 text-cream transition hover:border-gold hover:text-gold">
            
            Browse Catalog
          </Link>
        </div>
      </div>
    </main>);

}