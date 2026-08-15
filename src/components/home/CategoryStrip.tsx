import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRightIcon } from 'lucide-react';
import { SectionHeading } from '../SectionHeading';
import { Stagger, StaggerItem } from '../motion/Stagger';
import { useApiResource } from '../../hooks/useApiResource';
import { fetchCategories } from '../../utils/api';
import { LOGO_IMAGE } from '../../data/site';
import { EASE_SILK } from '../../utils/motion';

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
          
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-6% 0px -6% 0px' }}
            transition={{ duration: 0.5, delay: 0.25, ease: EASE_SILK }}
            className="shrink-0">
            
            <Link
              to="/catalog"
              className="group flex items-center gap-2 text-[11px] uppercase tracking-widest2 text-gold">
              
              Full catalog
              <ArrowUpRightIcon className="h-3.5 w-3.5 transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </motion.div>
        </div>

        {loading ?
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) =>
          <div key={i} className="relative h-52 overflow-hidden border border-steel bg-coal">
                <span
              aria-hidden="true"
              className="animate-shimmer absolute inset-y-0 -left-full w-1/2 bg-gradient-to-r from-transparent via-cream/[0.06] to-transparent" />
            
              </div>
          )}
          </div> : (

        /* Counter-direction to the services grid above. */
        <Stagger step={0.08} className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((category, i) =>
          <StaggerItem
            key={category.id}
            motionType="left"
            distance={30}
            duration={0.55}
            childStep={0.05}
            pressable
            className="h-full">
            
                <Link
              to={`/catalog?category=${category.id}`}
              className="group relative flex h-full flex-col justify-between overflow-hidden border border-steel bg-coal p-7 transition-colors duration-500 hover:border-gold/60">
              
                  <img
                src={LOGO_IMAGE}
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-6 -right-4 w-28 opacity-[0.07] transition-all duration-700 ease-silk group-hover:scale-110 group-hover:opacity-[0.16]" />
              
                  <div className="relative">
                    <StaggerItem
                  as="span"
                  motionType="right"
                  distance={12}
                  duration={0.45}
                  className="block text-[10px] uppercase tracking-widest2 text-gold">
                  
                      Category {String(i + 1).padStart(2, '0')}
                    </StaggerItem>
                    <StaggerItem
                  as="h3"
                  distance={12}
                  duration={0.5}
                  className="mt-4 font-display text-2xl font-light text-cream">
                  
                      {category.name}
                    </StaggerItem>
                    <StaggerItem
                  as="p"
                  distance={10}
                  duration={0.5}
                  className="mt-3 max-w-xs text-[13px] leading-relaxed text-mist">
                  
                      {category.description}
                    </StaggerItem>
                  </div>
                  <StaggerItem
                as="span"
                motionType="fade"
                duration={0.4}
                className="relative mt-8 inline-flex items-center gap-2 text-[10px] uppercase tracking-widest2 text-cream/70 transition-colors duration-200 group-hover:text-gold">
                
                    View products
                    <ArrowUpRightIcon className="h-3 w-3" aria-hidden="true" />
                  </StaggerItem>
                </Link>
              </StaggerItem>
          )}
          </Stagger>)
        }
      </div>
    </section>);

}