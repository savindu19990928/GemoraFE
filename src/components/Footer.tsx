import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRightIcon, MailIcon, MapPinIcon, PhoneIcon } from 'lucide-react';
import { Logo } from './Logo';
import { SocialLinks } from './SocialLinks';
import { Stagger, StaggerItem } from './motion/Stagger';
import { COMPANY, CONTACT, SERVICES } from '../data/site';
import { useQuote } from '../contexts/QuoteContext';

const EXPLORE = [
{ to: '/', label: 'Home' },
{ to: '/catalog', label: 'Catalog' },
{ to: '/services', label: 'Our Services' },
{ to: '/about', label: 'About Us' },
{ to: '/gallery', label: 'Gallery' },
{ to: '/contact', label: 'Contact Us' }];


const POLICIES = [
{ to: '/privacy-policy', label: 'Privacy Policy' },
{ to: '/returns-and-exchange', label: 'Returns & Exchange Policy' },
{ to: '/terms-of-service', label: 'Terms of Service' },
{ to: '/shipping-and-delivery', label: 'Shipping & Delivery' },
{ to: '/faq', label: 'FAQ' }];


interface LinkColumnProps {
  heading: string;
  items: {to: string;label: string;}[];
  className?: string;
}

/** A column whose heading lands first, then its links, one line at a time. */
function LinkColumn({ heading, items, className = '' }: LinkColumnProps) {
  return (
    <StaggerItem distance={20} duration={0.5} childStep={0.045} className={className}>
      <StaggerItem
        as="h3"
        motionType="fade"
        duration={0.4}
        className="text-[11px] uppercase tracking-widest2 text-gold">
        
        {heading}
      </StaggerItem>
      <Stagger as="ul" step={0.045} className="mt-5 space-y-3">
        {items.map((item) =>
        <StaggerItem key={item.to} as="li" motionType="right" distance={14} duration={0.45}>
            <Link
            to={item.to}
            className="inline-block text-[13px] text-mist transition-colors duration-200 hover:text-cream">
            
              {item.label}
            </Link>
          </StaggerItem>
        )}
      </Stagger>
    </StaggerItem>);

}

export function Footer() {
  const { openQuote } = useQuote();

  return (
    <footer className="border-t border-steel bg-coal">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-16 lg:py-20">
        <Stagger step={0.1} className="grid gap-12 sm:grid-cols-2 lg:grid-cols-12">
          <StaggerItem distance={22} childStep={0.07} className="sm:col-span-2 lg:col-span-4">
            <StaggerItem as="div" motionType="scale" duration={0.5}>
              <Logo size="md" />
            </StaggerItem>
            <StaggerItem
              as="p"
              motionType="fade"
              duration={0.45}
              className="mt-4 text-[11px] uppercase tracking-widest2 text-gold">
              {COMPANY.tagline}
            </StaggerItem>
            <StaggerItem
              as="p"
              distance={14}
              duration={0.5}
              className="mt-4 max-w-sm text-[13px] leading-relaxed text-mist">
              
              Zevora Custom is a trusted promotional apparel partner, producing premium custom
              T-shirts and branded clothing for businesses, schools, universities, sports teams and
              organisations across Sri Lanka. Managed by {COMPANY.legalName}.
            </StaggerItem>
            <StaggerItem motionType="pop" className="mt-7">
              <motion.button
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.14, ease: 'easeOut' }}
                type="button"
                onClick={() => openQuote()}
                className="group relative w-full overflow-hidden border border-gold px-6 py-3.5 text-[11px] uppercase tracking-widest2 text-gold sm:w-auto">
                
                <span
                  aria-hidden="true"
                  className="absolute inset-0 translate-y-full bg-gold transition-transform duration-300 ease-silk group-hover:translate-y-0" />
                
                <span className="relative transition-colors duration-200 group-hover:text-ink">
                  Request for Quote
                </span>
              </motion.button>
            </StaggerItem>
            <div className="mt-8">
              <SocialLinks />
            </div>
          </StaggerItem>

          <LinkColumn heading="Explore" items={EXPLORE} className="lg:col-span-2" />
          <LinkColumn
            heading="What We Produce"
            items={SERVICES.map((service) => ({
              to: `/services#${service.slug}`,
              label: service.title
            }))}
            className="lg:col-span-3" />
          

          <StaggerItem distance={20} duration={0.5} childStep={0.05} className="lg:col-span-3">
            <StaggerItem
              as="h3"
              motionType="fade"
              duration={0.4}
              className="text-[11px] uppercase tracking-widest2 text-gold">
              
              Reach Us
            </StaggerItem>
            <Stagger as="ul" step={0.05} className="mt-5 space-y-4 text-[13px] text-mist">
              <StaggerItem as="li" motionType="right" distance={14} duration={0.45}>
                <a
                  href={CONTACT.phoneHref}
                  className="flex items-start gap-3 transition-colors duration-200 hover:text-cream">
                  
                  <PhoneIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                  {CONTACT.phone}
                </a>
              </StaggerItem>
              <StaggerItem as="li" motionType="right" distance={14} duration={0.45}>
                <a
                  href={CONTACT.emailHref}
                  className="flex items-start gap-3 transition-colors duration-200 hover:text-cream">
                  
                  <MailIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                  {CONTACT.email}
                </a>
              </StaggerItem>
              <StaggerItem
                as="li"
                motionType="right"
                distance={14}
                duration={0.45}
                className="flex items-start gap-3">
                
                <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <span>
                  {CONTACT.addressLines.map((line) =>
                  <span key={line} className="block">
                      {line}
                    </span>
                  )}
                </span>
              </StaggerItem>
            </Stagger>
            <div className="mt-6">
              <StaggerItem
                as="h3"
                motionType="fade"
                duration={0.4}
                className="text-[11px] uppercase tracking-widest2 text-gold">
                
                Opening Hours
              </StaggerItem>
              <Stagger as="ul" step={0.05} className="mt-3 space-y-2 text-[12px] text-mist">
                {CONTACT.hours.map((line) =>
                <StaggerItem key={line} as="li" motionType="right" distance={12} duration={0.45}>
                    {line}
                  </StaggerItem>
                )}
              </Stagger>
            </div>
          </StaggerItem>
        </Stagger>

        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: true, margin: '0px 0px -20px 0px' }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="gold-rule mt-14 origin-center" />
        

        <div className="mt-8 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <Stagger as="ul" step={0.05} className="flex flex-wrap items-center gap-x-6 gap-y-3">
            {POLICIES.map((item) =>
            <StaggerItem key={item.to} as="li" motionType="up" distance={12} duration={0.45}>
                <Link
                to={item.to}
                className="inline-block text-[11px] uppercase tracking-[0.14em] text-mist transition-colors duration-200 hover:text-gold">
                
                  {item.label}
                </Link>
              </StaggerItem>
            )}
          </Stagger>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: '0px 0px -20px 0px' }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-[11px] tracking-wide text-mist/70">
            
            © {new Date().getFullYear()} {COMPANY.legalName}. All rights reserved.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '0px 0px -20px 0px' }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 border-t border-steel/70 pt-6 text-center">
          
          <p className="text-[11px] tracking-wide text-mist">
            Website designed &amp; developed by{' '}
            <a
              href="https://www.devrious.lk/"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1 text-gold transition-colors duration-200 hover:text-gold-light">
              
              Devrious
              <ArrowUpRightIcon className="h-3 w-3 transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </p>
        </motion.div>
      </div>
    </footer>);

}