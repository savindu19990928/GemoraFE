import React from 'react';
import { motion } from 'framer-motion';
import { ClockIcon, MailIcon, MapPinIcon, MessageCircleIcon, PhoneIcon } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { SectionHeading } from '../components/SectionHeading';
import { SocialLinks } from '../components/SocialLinks';
import { InquiryForm } from '../components/contact/InquiryForm';
import { FaqAccordion } from '../components/FaqAccordion';
import { SeoHead } from '../components/SeoHead';
import { useQuote } from '../contexts/QuoteContext';
import { CONTACT } from '../data/site';

export function Contact() {
  const { openQuote } = useQuote();

  const cards = [
  {
    icon: PhoneIcon,
    label: 'Call us',
    value: CONTACT.phone,
    href: CONTACT.phoneHref,
    hint: 'Mon – Fri, 8.30 am – 6.00 pm'
  },
  {
    icon: MessageCircleIcon,
    label: 'WhatsApp',
    value: CONTACT.whatsapp,
    href: CONTACT.whatsappHref,
    hint: 'Fastest way to share artwork'
  },
  {
    icon: MailIcon,
    label: 'Email',
    value: CONTACT.email,
    href: CONTACT.emailHref,
    hint: 'Quotations within one business day'
  }];


  return (
    <main>
      <SeoHead
        title="Contact Us & Request a Quote | Zevora Custom Sri Lanka"
        description="Get in touch with Zevora Custom for quotes, sample requests, and custom apparel inquiries. Located at 16D Centre Road, Wadduwa, Sri Lanka. Fast WhatsApp and email responses."
        canonicalPath="/contact"
        keywords="contact zevora custom, custom t-shirt quote sri lanka, apparel inquiry wadduwa, t-shirt manufacturer phone"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Contact', path: '/contact' }
        ]}
        jsonLd={{
          '@type': 'ContactPage',
          name: 'Contact Zevora Custom',
          url: 'https://zevoracustom.lk/contact',
          mainEntity: { '@id': 'https://zevoracustom.lk/#organization' }
        }}
      />
      <PageHero
        eyebrow="Contact"
        title="Talk to a real person about your order"
        description="No checkout, no automated pricing. Tell us what you need and our team will prepare a quotation built around your garments, quantities and deadline.">
        
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => openQuote()}
            className="border border-gold bg-gold px-8 py-4 text-[11px] uppercase tracking-widest2 text-ink transition hover:bg-gold-light">
            
            Request for Quote
          </button>
          <a
            href={CONTACT.whatsappHref}
            target="_blank"
            rel="noreferrer"
            className="border border-cream/25 px-8 py-4 text-[11px] uppercase tracking-widest2 text-cream transition hover:border-gold hover:text-gold">
            
            WhatsApp Us
          </a>
        </div>
      </PageHero>

      <section className="bg-ink py-16 lg:py-20" aria-label="Contact channels">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-px border border-steel bg-steel md:grid-cols-3">
            {cards.map((card, i) =>
            <motion.a
              key={card.label}
              href={card.href}
              target={card.href.startsWith('http') ? '_blank' : undefined}
              rel="noreferrer"
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: i * 0.09 }}
              className="group bg-coal p-8 transition-colors duration-500 hover:bg-graphite">
              
                <span className="flex h-11 w-11 items-center justify-center border border-steel text-gold transition-colors duration-500 group-hover:border-gold">
                  <card.icon className="h-4 w-4" />
                </span>
                <span className="mt-6 block text-[10px] uppercase tracking-widest2 text-gold">
                  {card.label}
                </span>
                <span className="mt-2 block font-display text-xl font-normal text-cream">
                  {card.value}
                </span>
                <span className="mt-2 block text-[12px] text-mist">{card.hint}</span>
              </motion.a>
            )}
          </div>
        </div>
      </section>

      <section className="bg-ink pb-20 lg:pb-28" aria-label="Contact form and location">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <InquiryForm />
          </div>

          <div className="space-y-8 lg:col-span-5">
            <div className="border border-steel bg-coal p-7">
              <h2 className="flex items-center gap-3 font-display text-xl font-normal text-cream">
                <MapPinIcon className="h-4 w-4 text-gold" />
                Visit our facility
              </h2>
              <address className="mt-4 not-italic text-[14px] leading-relaxed text-mist">
                {CONTACT.addressLines.map((line) =>
                <span key={line} className="block">
                    {line}
                  </span>
                )}
              </address>
              <a
                href={CONTACT.mapLink}
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-block text-[11px] uppercase tracking-widest2 text-gold transition hover:text-gold-light">
                
                Open in Google Maps
              </a>
            </div>

            <div className="overflow-hidden border border-steel">
              <iframe
                title="Zevora Custom location on Google Maps"
                src={CONTACT.mapEmbed}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-72 w-full grayscale-[0.4]" />
              
            </div>

            <div className="border border-steel bg-coal p-7">
              <h2 className="flex items-center gap-3 font-display text-xl font-normal text-cream">
                <ClockIcon className="h-4 w-4 text-gold" />
                Opening hours
              </h2>
              <ul className="mt-4 space-y-2.5 text-[13px] text-mist">
                {CONTACT.hours.map((line) =>
                <li key={line}>{line}</li>
                )}
              </ul>
            </div>

            <div>
              <h2 className="mb-4 text-[11px] uppercase tracking-widest2 text-gold">
                Follow Zevora Custom
              </h2>
              <SocialLinks variant="labelled" />
            </div>
          </div>
        </div>
      </section>

      <section
        className="texture-weave border-y border-steel bg-coal py-20 lg:py-24"
        aria-labelledby="contact-faq-heading">
        
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="FAQ"
            align="center"
            title={<span id="contact-faq-heading">Before you send your inquiry</span>} />
          
          <div className="mx-auto mt-12 max-w-3xl">
            <FaqAccordion />
          </div>
        </div>
      </section>
    </main>);

}