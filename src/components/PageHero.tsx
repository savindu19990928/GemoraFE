import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronRightIcon } from 'lucide-react';
import { LOGO_IMAGE } from '../data/site';

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description?: string;
  image?: string;
  children?: React.ReactNode;
}

export function PageHero({ eyebrow, title, description, image, children }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-steel bg-ink pb-16 pt-36 sm:pb-20 sm:pt-44">
      {image ?
      <>
          <motion.img
          src={image}
          alt=""
          aria-hidden="true"
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.4 }}
          transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 h-full w-full object-cover" />
        
          <div className="absolute inset-0 bg-ink/70" />
        </> :

      <img
        src={LOGO_IMAGE}
        alt=""
        aria-hidden="true"
        className="animate-float-slow pointer-events-none absolute -right-12 top-1/2 w-[70vw] max-w-[280px] -translate-y-1/2 opacity-[0.06] lg:right-[-4rem] lg:w-[34vw] lg:max-w-[440px] lg:opacity-[0.05]" />

      }

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <motion.nav
          aria-label="Breadcrumb"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-7 flex items-center gap-2 text-[11px] uppercase tracking-[0.14em] text-mist">
          
          <Link to="/" className="transition hover:text-gold">
            Home
          </Link>
          <ChevronRightIcon className="h-3 w-3 text-gold/70" />
          <span className="text-cream/70">{eyebrow}</span>
        </motion.nav>

        <motion.h1
          initial={{ opacity: 0, y: 26, filter: 'blur(6px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl font-display text-[2.1rem] font-light leading-[1.1] text-cream xs:text-4xl sm:text-5xl lg:text-6xl">
          
          {title}
        </motion.h1>

        {description &&
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.18 }}
          className="mt-6 max-w-2xl text-[15px] leading-relaxed text-mist">
          
            {description}
          </motion.p>
        }

        {children &&
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.3 }}
          className="mt-9">
          
            {children}
          </motion.div>
        }
      </div>
    </section>);

}