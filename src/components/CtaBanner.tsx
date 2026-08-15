import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Stagger, StaggerItem } from './motion/Stagger';
import { CtaButton } from './CtaButton';
import { useQuote } from '../contexts/QuoteContext';
import { CONTACT, LOGO_IMAGE } from '../data/site';

interface CtaBannerProps {
  title?: string;
  description?: string;
}

export function CtaBanner({
  title = 'Tell us what you need. We will price it properly.',
  description = 'Share your quantity, colours and artwork — you will receive a detailed quotation with fabric options and a production timeline, usually within one business day.'
}: CtaBannerProps) {
  const { openQuote } = useQuote();

  return (
    <section className="relative overflow-clip border-y border-steel bg-graphite py-20 lg:py-24">
      <img
        src={LOGO_IMAGE}
        alt=""
        aria-hidden="true"
        className="animate-float-slow pointer-events-none absolute -left-16 top-1/2 w-[40vw] max-w-[420px] -translate-y-1/2 opacity-[0.06]" />
      
      {/* A gold wash drifting behind the copy — the section is otherwise a flat
           slab on a phone. */}
      <span
        aria-hidden="true"
        className="animate-drift-a pointer-events-none absolute -right-24 top-0 h-[420px] w-[420px] rounded-full"
        style={{ background: 'radial-gradient(circle, rgba(201,162,39,0.12), transparent 68%)' }} />
      

      <div className="relative mx-auto flex max-w-7xl flex-col items-start gap-10 px-5 sm:px-8 lg:flex-row lg:items-center lg:justify-between">
        <Stagger step={0.09} className="max-w-2xl">
          <StaggerItem
            as="span"
            motionType="fade"
            duration={0.4}
            className="mb-4 flex items-center gap-3 text-[11px] uppercase tracking-widest2 text-gold">
            
            <StaggerItem
              as="span"
              motionType="rule"
              duration={0.5}
              aria-hidden={true}
              className="h-px w-8 origin-left bg-gold/60" />
            
            Request for Quote
          </StaggerItem>
          <StaggerItem
            as="h2"
            motionType="blur"
            distance={18}
            duration={0.7}
            className="font-display text-3xl font-light leading-tight text-cream sm:text-4xl lg:text-[2.75rem]">
            
            {title}
          </StaggerItem>
          <StaggerItem as="p" distance={16} className="mt-5 text-[15px] leading-relaxed text-mist">
            {description}
          </StaggerItem>
        </Stagger>

        <Stagger
          step={0.08}
          delay={0.18}
          className="flex w-full shrink-0 flex-col gap-3 sm:w-auto sm:flex-row lg:flex-col">
          
          <StaggerItem motionType="pop" className="w-full sm:w-auto">
            <CtaButton fullWidth onClick={() => openQuote()} className="sm:w-auto">
              Request for Quote
            </CtaButton>
          </StaggerItem>
          <StaggerItem motionType="pop" className="w-full sm:w-auto">
            <motion.a
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.14, ease: 'easeOut' }}
              href={CONTACT.whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="group relative flex min-h-[52px] w-full items-center justify-center overflow-hidden border border-cream/25 px-8 py-4 text-[11px] uppercase tracking-widest2 text-cream sm:w-auto">
              
              <span
                aria-hidden="true"
                className="absolute inset-0 translate-y-full bg-gold transition-transform duration-300 ease-silk group-hover:translate-y-0" />
              
              <span className="relative transition-colors duration-200 group-hover:text-ink">
                WhatsApp Us
              </span>
            </motion.a>
          </StaggerItem>
          <StaggerItem motionType="fade" className="w-full sm:w-auto">
            <Link
              to="/contact"
              className="flex min-h-[44px] items-center justify-center px-8 py-2 text-[11px] uppercase tracking-widest2 text-mist transition-colors duration-200 hover:text-gold">
              
              All contact details
            </Link>
          </StaggerItem>
        </Stagger>
      </div>
    </section>);

}