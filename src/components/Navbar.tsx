import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRightIcon, MailIcon, MenuIcon, PhoneIcon, XIcon } from 'lucide-react';
import { Logo } from './Logo';
import { SocialLinks } from './SocialLinks';
import { useQuote } from '../contexts/QuoteContext';
import { CONTACT, LOGO_IMAGE } from '../data/site';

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

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-silk ${
        scrolled || mobileOpen ?
        'border-b border-steel/80 bg-ink/95 py-3 backdrop-blur-xl' :
        'border-b border-transparent py-4 sm:py-5'}`
        }>
        
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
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
              
              <PhoneIcon className="h-3.5 w-3.5 text-gold" />
              {CONTACT.phone}
            </a>
            <button
              type="button"
              onClick={() => openQuote()}
              className="group relative hidden overflow-hidden border border-gold px-6 py-2.5 text-[11px] uppercase tracking-widest2 text-gold transition-colors hover:text-ink lg:block">
              
              <span className="absolute inset-0 -translate-y-full bg-gold transition-transform duration-400 ease-silk group-hover:translate-y-0" />
              <span className="relative">Get a Quote</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className={`relative flex h-11 w-11 items-center justify-center border transition-colors lg:hidden ${
              mobileOpen ? 'border-gold text-gold' : 'border-steel text-cream'}`
              }
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}>
              
              <AnimatePresence mode="wait" initial={false}>
                {mobileOpen ?
                <motion.span
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.25 }}>
                  
                    <XIcon className="h-5 w-5" />
                  </motion.span> :

                <motion.span
                  key="menu"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.25 }}>
                  
                    <MenuIcon className="h-5 w-5" />
                  </motion.span>
                }
              </AnimatePresence>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen &&
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-40 lg:hidden">
          
            <motion.nav
            aria-label="Mobile navigation"
            initial={{ y: '-100%' }}
            animate={{ y: 0 }}
            exit={{ y: '-100%' }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex h-full flex-col overflow-y-auto bg-ink px-5 pb-8 pt-24 sm:px-8">
            
              <img
              src={LOGO_IMAGE}
              alt=""
              aria-hidden="true"
              className="animate-float-slow pointer-events-none absolute -right-10 top-24 w-64 opacity-[0.05]" />
            

              <ul className="relative flex-1">
                {LINKS.map((link, i) =>
              <motion.li
                key={link.to}
                initial={{ opacity: 0, x: -24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.14 + i * 0.06, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="border-b border-steel/70">
                
                    <NavLink
                  to={link.to}
                  className={({ isActive }) =>
                  `group flex items-center justify-between py-4 ${
                  isActive ? 'text-gold' : 'text-cream'}`

                  }>
                  
                      <span className="flex items-baseline gap-4">
                        <span className="text-[10px] tracking-widest2 text-gold/60">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        <span className="font-display text-3xl font-light">{link.label}</span>
                      </span>
                      <ArrowRightIcon className="h-4 w-4 -translate-x-2 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
                    </NavLink>
                  </motion.li>
              )}
              </ul>

              <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="relative mt-8 space-y-5">
              
                <div className="grid gap-3 sm:grid-cols-2">
                  <a
                  href={CONTACT.phoneHref}
                  className="flex items-center gap-3 border border-steel px-4 py-3 text-[13px] text-cream transition hover:border-gold">
                  
                    <PhoneIcon className="h-4 w-4 text-gold" />
                    {CONTACT.phone}
                  </a>
                  <a
                  href={CONTACT.emailHref}
                  className="flex items-center gap-3 border border-steel px-4 py-3 text-[13px] text-cream transition hover:border-gold">
                  
                    <MailIcon className="h-4 w-4 text-gold" />
                    <span className="truncate">{CONTACT.email}</span>
                  </a>
                </div>

                <SocialLinks className="justify-center" />

                <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  openQuote();
                }}
                className="flex w-full items-center justify-center gap-2 border border-gold bg-gold px-6 py-5 text-[12px] uppercase tracking-widest2 text-ink">
                
                  Get a Quote
                  <ArrowRightIcon className="h-4 w-4" />
                </button>
              </motion.div>
            </motion.nav>
          </motion.div>
        }
      </AnimatePresence>
    </>);

}