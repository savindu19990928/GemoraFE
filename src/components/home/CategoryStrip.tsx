import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRightIcon } from 'lucide-react';
import { SectionHeading } from '../SectionHeading';
import { useApiResource } from '../../hooks/useApiResource';
import { fetchCategories } from '../../utils/api';
import { LOGO_IMAGE } from '../../data/site';

export function CategoryStrip() {
  const { data, loading } = useApiResource(fetchCategories, []);
  const categories = (data ?? []).slice(0, 6);

  return (
    <section className="bg-ink py-20 lg:py-28" aria-labelledby="categories-heading">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Catalog"
            title={<span id="categories-heading">Browse by category</span>}
            description="Explore our production range, then request a quotation for the styles, colours and quantities you need." />
          
          <Link
            to="/catalog"
            className="group flex shrink-0 items-center gap-2 text-[11px] uppercase tracking-widest2 text-gold">
            
            Full catalog
            <ArrowUpRightIcon className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {loading ?
          Array.from({ length: 6 }).map((_, i) =>
          <div key={i} className="h-52 animate-pulse border border-steel bg-coal" />
          ) :
          categories.map((category, i) =>
          <motion.div
            key={category.id}
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: i % 3 * 0.09, ease: [0.22, 1, 0.36, 1] }}>
            
                  <Link
              to={`/catalog?category=${category.id}`}
              className="group relative flex h-full flex-col justify-between overflow-hidden border border-steel bg-coal p-7 transition-colors duration-500 hover:border-gold/60">
              
                    <img
                src={LOGO_IMAGE}
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-6 -right-4 w-28 opacity-[0.07] transition-all duration-700 ease-silk group-hover:opacity-[0.16] group-hover:scale-110" />
              
                    <div className="relative">
                      <span className="text-[10px] uppercase tracking-widest2 text-gold">
                        Category {String(i + 1).padStart(2, '0')}
                      </span>
                      <h3 className="mt-4 font-display text-2xl font-light text-cream">
                        {category.name}
                      </h3>
                      <p className="mt-3 max-w-xs text-[13px] leading-relaxed text-mist">
                        {category.description}
                      </p>
                    </div>
                    <span className="relative mt-8 inline-flex items-center gap-2 text-[10px] uppercase tracking-widest2 text-cream/70 transition group-hover:text-gold">
                      View products
                      <ArrowUpRightIcon className="h-3 w-3" />
                    </span>
                  </Link>
                </motion.div>
          )}
        </div>
      </div>
    </section>);

}