import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRightIcon, MailIcon, MapPinIcon, PhoneIcon } from 'lucide-react';
import { Logo } from './Logo';
import { SocialLinks } from './SocialLinks';
import { CONTACT, SERVICES } from '../data/site';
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


export function Footer() {
  const { openQuote } = useQuote();

  return (
    <footer className="border-t border-steel bg-coal">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-16 lg:py-20">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="grid gap-12 sm:grid-cols-2 lg:grid-cols-12">
          
          <div className="sm:col-span-2 lg:col-span-4">
            <Logo size="md" />
            <p className="mt-6 max-w-sm text-[13px] leading-relaxed text-mist">
              Gemora Apparel is a trusted promotional apparel partner, producing premium custom
              T-shirts and branded clothing for businesses, schools, universities, sports teams and
              organisations across Sri Lanka.
            </p>
            <motion.button
              whileTap={{ scale: 0.97 }}
              type="button"
              onClick={() => openQuote()}
              className="mt-7 w-full border border-gold px-6 py-3.5 text-[11px] uppercase tracking-widest2 text-gold transition hover:bg-gold hover:text-ink sm:w-auto">
              
              Request for Quote
            </motion.button>
            <div className="mt-8">
              <SocialLinks />
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-[11px] uppercase tracking-widest2 text-gold">Explore</h3>
            <ul className="mt-5 space-y-3">
              {EXPLORE.map((item) =>
              <li key={item.to}>
                  <Link
                  to={item.to}
                  className="text-[13px] text-mist transition hover:text-cream">
                  
                    {item.label}
                  </Link>
                </li>
              )}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-[11px] uppercase tracking-widest2 text-gold">What We Produce</h3>
            <ul className="mt-5 space-y-3">
              {SERVICES.map((service) =>
              <li key={service.slug}>
                  <Link
                  to={`/services#${service.slug}`}
                  className="text-[13px] text-mist transition hover:text-cream">
                  
                    {service.title}
                  </Link>
                </li>
              )}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-[11px] uppercase tracking-widest2 text-gold">Reach Us</h3>
            <ul className="mt-5 space-y-4 text-[13px] text-mist">
              <li>
                <a href={CONTACT.phoneHref} className="flex items-start gap-3 transition hover:text-cream">
                  <PhoneIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  {CONTACT.phone}
                </a>
              </li>
              <li>
                <a href={CONTACT.emailHref} className="flex items-start gap-3 transition hover:text-cream">
                  <MailIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  {CONTACT.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <span>
                  {CONTACT.addressLines.map((line) =>
                  <span key={line} className="block">
                      {line}
                    </span>
                  )}
                </span>
              </li>
            </ul>
            <div className="mt-6">
              <h4 className="text-[11px] uppercase tracking-widest2 text-gold">Opening Hours</h4>
              <ul className="mt-3 space-y-2 text-[12px] text-mist">
                {CONTACT.hours.map((line) =>
                <li key={line}>{line}</li>
                )}
              </ul>
            </div>
          </div>
        </motion.div>

        <div className="mt-14 gold-rule" />

        <div className="mt-8 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-3">
            {POLICIES.map((item) =>
            <li key={item.to}>
                <Link
                to={item.to}
                className="text-[11px] uppercase tracking-[0.14em] text-mist transition hover:text-gold">
                
                  {item.label}
                </Link>
              </li>
            )}
          </ul>
          <p className="text-[11px] tracking-wide text-mist/70">
            © {new Date().getFullYear()} Gemora Apparel (Pvt) Ltd. All rights reserved.
          </p>
        </div>

        <div className="mt-8 border-t border-steel/70 pt-6 text-center">
          <p className="text-[11px] tracking-wide text-mist">
            Website designed &amp; developed by{' '}
            <a
              href="https://www.devrious.lk/"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1 text-gold transition hover:text-gold-light">
              
              Devrious
              <ArrowUpRightIcon className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </p>
        </div>
      </div>
    </footer>);

}