import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRightIcon } from 'lucide-react';
import { SectionHeading } from '../SectionHeading';
import { ServiceIcon } from '../ServiceIcon';
import { SERVICES } from '../../data/site';

export function ServicesPreview() {
  return (
    <section className="bg-ink py-20 lg:py-28" aria-labelledby="services-preview-heading">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Our Services"
            title={
            <span id="services-preview-heading">
                Everything your brand needs to <span className="italic text-gold">wear well</span>
              </span>
            }
            description="Seven production lines under one roof — so a corporate rollout, a school batch order and a tournament kit can all be handled by the same team." />
          
          <Link
            to="/services"
            className="group flex shrink-0 items-center gap-2 text-[11px] uppercase tracking-widest2 text-gold">
            
            All services
            <ArrowUpRightIcon className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        <div className="mt-14 grid gap-px border border-steel bg-steel sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service, i) =>
          <motion.article
            key={service.slug}
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: i % 4 * 0.08, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -4 }}
            className="group relative bg-coal p-7 transition-colors duration-500 hover:bg-graphite">
            
              <span className="absolute inset-x-0 top-0 h-px w-0 bg-gold transition-all duration-500 ease-silk group-hover:w-full" />
              <span className="flex h-11 w-11 items-center justify-center border border-steel text-gold transition-colors duration-500 group-hover:border-gold">
                <ServiceIcon name={service.icon} />
              </span>
              <h3 className="mt-6 font-display text-xl font-normal text-cream">{service.title}</h3>
              <p className="mt-3 text-[13px] leading-relaxed text-mist">{service.summary}</p>
              <Link
              to={`/services#${service.slug}`}
              className="mt-5 inline-flex items-center gap-2 text-[10px] uppercase tracking-widest2 text-gold/80 transition hover:text-gold">
              
                Details
                <ArrowUpRightIcon className="h-3 w-3" />
              </Link>
            </motion.article>
          )}

          <div className="flex flex-col justify-between bg-gold p-7">
            <p className="font-display text-2xl font-light leading-snug text-ink">
              Not sure which fabric or print method suits your order?
            </p>
            <Link
              to="/contact"
              className="mt-6 inline-flex items-center gap-2 text-[10px] uppercase tracking-widest2 text-ink">
              
              Talk to our team
              <ArrowUpRightIcon className="h-3 w-3" />
            </Link>
          </div>
        </div>
      </div>
    </section>);

}