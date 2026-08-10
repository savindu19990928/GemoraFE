import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Phone, X } from 'lucide-react';
import { Logo } from './Logo';
import { useQuote } from '../contexts/QuoteContext';
import { CONTACT } from '../data/site';

const LINKS = [
{ to: '/', label: 'Home' },
{ to: '/catalog', label: 'Catalog' },
{ to: '/services', label: 'Our Services' },
{ to: '/about', label: 'About Us' },
{ to: '/gallery', label: 'Gallery' },
{ to: '/contact', label: 'Contact' }];


export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { openQuote } = useQuote();
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setMobileOpen(false), [location.pathname]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-silk ${
      scrolled ?
      'border-b border-steel/80 bg-ink/92 py-3 backdrop-blur-xl' :
      'border-b border-transparent py-5'}`
      }>
      
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 sm:px-8">
        <Link to="/" aria-label="Gemora Apparel home" className="shrink-0">
          <Logo size={scrolled ? 'sm' : 'md'} />
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
          {LINKS.map((link) =>
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) =>
            `relative px-4 py-2 text-[12px] uppercase tracking-[0.16em] transition-colors ${
            isActive ? 'text-gold' : 'text-cream/75 hover:text-cream'}`

            }>
            
              {({ isActive }) =>
            <>
                  {link.label}
                  {isActive &&
              <motion.span
                layoutId="nav-underline"
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-x-3 -bottom-0.5 h-px bg-gold" />

              }
                </>
            }
            </NavLink>
          )}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={CONTACT.phoneHref}
            className="hidden items-center gap-2 text-[12px] tracking-wide text-cream/75 transition hover:text-gold xl:flex">
            
            <Phone className="h-3.5 w-3.5 text-gold" />
            {CONTACT.phone}
          </a>
          <button
            type="button"
            onClick={() => openQuote()}
            className="group relative overflow-hidden border border-gold px-5 py-2.5 text-[11px] uppercase tracking-widest2 text-gold transition-colors hover:text-ink sm:px-6">
            
            <span className="absolute inset-0 -translate-y-full bg-gold transition-transform duration-400 ease-silk group-hover:translate-y-0" />
            <span className="relative">Get a Quote</span>
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="border border-steel p-2.5 text-cream transition hover:border-gold hover:text-gold lg:hidden"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}>
            
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen &&
        <motion.nav
          aria-label="Mobile navigation"
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="overflow-hidden border-t border-steel bg-ink/98 backdrop-blur-xl lg:hidden">
          
            <ul className="mx-auto max-w-7xl px-5 py-4 sm:px-8">
              {LINKS.map((link, i) =>
            <motion.li
              key={link.to}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.05 + i * 0.045, duration: 0.35 }}
              className="border-b border-steel/60 last:border-0">
              
                  <NavLink
                to={link.to}
                className={({ isActive }) =>
                `block py-3.5 text-sm uppercase tracking-[0.16em] ${
                isActive ? 'text-gold' : 'text-cream/80'}`

                }>
                
                    {link.label}
                  </NavLink>
                </motion.li>
            )}
            </ul>
          </motion.nav>
        }
      </AnimatePresence>
    </header>);

}