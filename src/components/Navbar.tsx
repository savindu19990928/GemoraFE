import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRightIcon, MenuIcon, XIcon } from 'lucide-react';
import { Logo } from './Logo';
import { SocialLinks } from './SocialLinks';
import { useQuote } from '../contexts/QuoteContext';
import { BrandCrest } from './BrandCrest';
import { EASE_SILK } from '../utils/motion';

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
          <Link to="/" aria-label="Zevora Custom home" className="shrink-0">
            <Logo
              crestClassName={
                scrolled
                  ? 'h-9 sm:h-10 w-11 sm:w-12'
                  : 'h-11 sm:h-12 w-14 sm:w-16'
              }
              wordmarkClassName={
                scrolled
                  ? 'h-7 sm:h-8 w-auto max-w-[115px] sm:max-w-[135px]'
                  : 'h-9 sm:h-10 w-auto max-w-[145px] sm:max-w-[175px]'
              }
            />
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
                  transition={{ duration: 0.45, ease: EASE_SILK }}
                  className="absolute inset-x-3 -bottom-0.5 h-px bg-gold" />

                }
                  </>
              }
              </NavLink>
            )}
          </nav>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => openQuote()}
              className="group relative hidden overflow-hidden border border-gold px-6 py-2.5 text-[11px] uppercase tracking-widest2 text-gold transition-colors hover:text-ink lg:block">
              
              <span className="absolute inset-0 -translate-y-full bg-gold transition-transform duration-400 ease-silk group-hover:translate-y-0" />
              <span className="relative">Request for Quote</span>
            </button>

            <motion.button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              whileTap={{ scale: 0.88 }}
              transition={{ duration: 0.12, ease: 'easeOut' }}
              className={`relative flex h-11 w-11 items-center justify-center border transition-colors lg:hidden ${
              mobileOpen ? 'border-gold text-gold' : 'border-steel text-cream'}`
              }
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}>
              
              <AnimatePresence mode="wait" initial={false}>
                {mobileOpen ?
                <motion.span
                  key="close"
                  initial={{ rotate: -90, opacity: 0, scale: 0.7 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: 90, opacity: 0, scale: 0.7 }}
                  transition={{ duration: 0.22, ease: EASE_SILK }}>
                  
                    <XIcon className="h-5 w-5" />
                  </motion.span> :

                <motion.span
                  key="menu"
                  initial={{ rotate: 90, opacity: 0, scale: 0.7 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: -90, opacity: 0, scale: 0.7 }}
                  transition={{ duration: 0.22, ease: EASE_SILK }}>
                  
                    <MenuIcon className="h-5 w-5" />
                  </motion.span>
                }
              </AnimatePresence>
            </motion.button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
        /* A motion element so AnimatePresence waits for the panels below to
           finish sliding out before this unmounts. */
        <motion.div className="fixed inset-0 z-40 lg:hidden">
            {/* Two panels drop in sequence — the gold sliver behind reads as a
               curtain being drawn rather than a box appearing. */}
            <motion.span
            aria-hidden="true"
            initial={{ y: '-100%' }}
            animate={{ y: 0 }}
            exit={{ y: '-100%' }}
            transition={{ duration: 0.44, ease: EASE_SILK }}
            className="absolute inset-0 bg-gold/25" />
          
            <motion.nav
            aria-label="Mobile navigation"
            initial={{ y: '-100%' }}
            animate={{ y: 0 }}
            exit={{ y: '-100%' }}
            transition={{ duration: 0.5, delay: 0.07, ease: EASE_SILK }}
            className="relative flex h-full flex-col overflow-y-auto bg-ink px-5 pb-8 pt-24 sm:px-8">
            
              <BrandCrest className="animate-float-slow pointer-events-none absolute -right-10 top-24 aspect-square w-64 opacity-[0.12]" />

              <motion.ul
              initial="hidden"
              animate="visible"
              variants={{ visible: { transition: { staggerChildren: 0.06, delayChildren: 0.2 } } }}
              style={{ perspective: 900 }}
              className="relative flex-1">
              
                {LINKS.map((link, i) =>
              <motion.li
                key={link.to}
                variants={{
                  hidden: { opacity: 0, x: -30, rotateX: -50 },
                  visible: {
                    opacity: 1,
                    x: 0,
                    rotateX: 0,
                    transition: { duration: 0.5, ease: EASE_SILK }
                  }
                }}
                whileTap={{ scale: 0.975 }}
                className="relative origin-top">
                
                    <NavLink
                  to={link.to}
                  className={({ isActive }) =>
                  `group flex items-center justify-between py-4 ${
                  isActive ? 'text-gold' : 'text-cream'}`

                  }>
                  
                      {({ isActive }) =>
                  <>
                          <span className="flex items-baseline gap-4">
                            <span className="text-[10px] tracking-widest2 text-gold/60">
                              {String(i + 1).padStart(2, '0')}
                            </span>
                            <span className="font-display text-3xl font-light">{link.label}</span>
                          </span>
                          {/* Always visible on touch — a hover-only arrow was
                         dead weight on a phone. */}
                          <motion.span
                      animate={
                      isActive ? { x: [0, 5, 0], opacity: 1 } : { x: 0, opacity: 0.45 }
                      }
                      transition={
                      isActive ?
                      { duration: 1.8, repeat: Infinity, ease: 'easeInOut' } :
                      { duration: 0.2, ease: 'easeOut' }
                      }
                      className="shrink-0 text-gold">
                      
                            <ArrowRightIcon className="h-4 w-4" />
                          </motion.span>
                        </>
                  }
                    </NavLink>
                    <motion.span
                  aria-hidden="true"
                  variants={{
                    hidden: { scaleX: 0 },
                    visible: { scaleX: 1, transition: { duration: 0.55, ease: EASE_SILK } }
                  }}
                  className="absolute inset-x-0 bottom-0 block h-px origin-left bg-steel/70" />
                
                  </motion.li>
              )}
              </motion.ul>

              <motion.div
              initial="hidden"
              animate="visible"
              variants={{ visible: { transition: { staggerChildren: 0.08, delayChildren: 0.55 } } }}
              className="relative mt-8 space-y-5">
              
                <motion.div
                variants={{
                  hidden: { opacity: 0, y: 16 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: EASE_SILK } }
                }}>
                
                  <SocialLinks className="justify-center" />
                </motion.div>

                <motion.button
                variants={{
                  hidden: { opacity: 0, y: 20, scale: 0.96 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    transition: { duration: 0.45, ease: EASE_SILK }
                  }
                }}
                whileTap={{ scale: 0.97 }}
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  openQuote();
                }}
                className="group relative flex w-full items-center justify-center gap-2 overflow-hidden border border-gold bg-gold px-6 py-5 text-[12px] uppercase tracking-widest2 text-ink">
                
                  <span
                  aria-hidden="true"
                  className="absolute inset-0 translate-y-full bg-gold-light transition-transform duration-300 ease-silk group-active:translate-y-0" />
                
                  <span className="relative flex items-center gap-2">
                    Request for Quote
                    <ArrowRightIcon className="h-4 w-4" />
                  </span>
                </motion.button>
              </motion.div>
            </motion.nav>
          </motion.div>)
        }
      </AnimatePresence>
    </>);

}