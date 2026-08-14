import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRightIcon } from 'lucide-react';
import { IMAGES } from '../../data/site';

export function BrandIntro() {
  return (
    <section className="border-y border-steel bg-coal py-20 lg:py-28" aria-labelledby="brand-intro-heading">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:items-center lg:gap-20">
        <div className="relative">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border border-steel">
            
            <img
              src={IMAGES.production}
              alt="Industrial sewing machines stitching cotton fabric in the Gemora production floor"
              className="h-[340px] w-full object-cover sm:h-[440px]" />
            
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="absolute -bottom-8 right-0 hidden w-56 border border-gold/40 bg-ink p-6 sm:block">
            
            <span className="font-display text-4xl font-light text-gold">100%</span>
            <p className="mt-2 text-[12px] leading-relaxed text-mist">
              In-house production and inspection before dispatch
            </p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>
          
          <span className="mb-4 flex items-center gap-3 text-[11px] uppercase tracking-widest2 text-gold">
            <span className="h-px w-8 bg-gold/60" aria-hidden="true" />
            About Gemora
          </span>
          <h2
            id="brand-intro-heading"
            className="font-display text-3xl font-light leading-tight text-cream sm:text-4xl lg:text-[2.75rem]">
            
            A promotional apparel partner, not just a printer
          </h2>
          <p className="mt-6 text-[15px] leading-relaxed text-mist">
            We specialise in premium custom T-shirts and branded clothing for businesses, schools,
            universities, sports teams, events and organisations. From concept to completion, we
            combine quality craftsmanship, modern printing technology and exceptional service to
            deliver apparel that represents your brand with confidence.
          </p>
          <blockquote className="mt-8 border-l border-gold/60 pl-6">
            <p className="font-display text-xl font-light italic leading-relaxed text-cream/90">
              “To empower brands and organisations with high-quality promotional apparel that creates
              lasting impressions.”
            </p>
            <footer className="mt-3 text-[11px] uppercase tracking-[0.14em] text-gold">
              Our Mission
            </footer>
          </blockquote>
          <Link
            to="/about"
            className="group mt-9 inline-flex items-center gap-2 border border-cream/25 px-7 py-3.5 text-[11px] uppercase tracking-widest2 text-cream transition hover:border-gold hover:text-gold">
            
            Read our story
            <ArrowUpRightIcon className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </motion.div>
      </div>
    </section>);

}