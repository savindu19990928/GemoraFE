import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRightIcon } from 'lucide-react';
import { SectionHeading } from '../SectionHeading';
import { ServiceIcon } from '../ServiceIcon';
import { Stagger, StaggerItem } from '../motion/Stagger';
import { SERVICES } from '../../data/site';
import { EASE_SILK } from '../../utils/motion';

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
          
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '0px 0px -20px 0px' }}
            transition={{ duration: 0.5, delay: 0.25, ease: EASE_SILK }}
            className="shrink-0">
            
            <Link
              to="/services"
              className="group flex items-center gap-2 text-[11px] uppercase tracking-widest2 text-gold">
              
              All services
              <ArrowUpRightIcon className="h-3.5 w-3.5 transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </motion.div>
        </div>

        {/* This section arrives from the left; the showcase below it rises and
             the category strip after that comes from the right. */}
        <Stagger
          step={0.07}
          className="mt-14 grid gap-px border border-steel bg-steel sm:grid-cols-2 lg:grid-cols-4">
          
          {SERVICES.map((service) =>
          <StaggerItem
            key={service.slug}
            as="article"
            motionType="right"
            distance={26}
            duration={0.55}
            childStep={0.05}
            pressable
            className="group relative bg-coal p-6 transition-colors duration-500 hover:bg-graphite sm:p-7">
            
              <span
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-px w-0 bg-gold transition-all duration-500 ease-silk group-hover:w-full" />
            
              <StaggerItem
              as="span"
              motionType="pop"
              className="flex h-11 w-11 items-center justify-center border border-steel text-gold transition-colors duration-500 group-hover:border-gold">
              
                <ServiceIcon name={service.icon} />
              </StaggerItem>
              <StaggerItem
              as="h3"
              distance={12}
              duration={0.5}
              className="mt-6 font-display text-xl font-normal text-cream">
              
                {service.title}
              </StaggerItem>
              <StaggerItem
              as="p"
              distance={10}
              duration={0.5}
              className="mt-3 text-[13px] leading-relaxed text-mist">
              
                {service.summary}
              </StaggerItem>
              <StaggerItem as="div" motionType="fade" duration={0.4} className="mt-5">
                <Link
                to={`/services#${service.slug}`}
                className="inline-flex items-center gap-2 text-[10px] uppercase tracking-widest2 text-gold/80 transition-colors duration-200 hover:text-gold">
                
                  Details
                  <ArrowUpRightIcon className="h-3 w-3" aria-hidden="true" />
                </Link>
              </StaggerItem>
            </StaggerItem>
          )}

          <StaggerItem
            motionType="scale"
            duration={0.55}
            childStep={0.08}
            className="flex flex-col justify-between bg-gold p-6 sm:p-7">
            
            <StaggerItem
              as="p"
              distance={12}
              duration={0.5}
              className="font-display text-2xl font-light leading-snug text-ink">
              
              Not sure which fabric or print method suits your order?
            </StaggerItem>
            <StaggerItem as="div" motionType="fade" duration={0.4} className="mt-6">
              <Link
                to="/contact"
                className="group inline-flex items-center gap-2 text-[10px] uppercase tracking-widest2 text-ink">
                
                Talk to our team
                <ArrowUpRightIcon className="h-3 w-3 transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </StaggerItem>
          </StaggerItem>
        </Stagger>
      </div>
    </section>);

}