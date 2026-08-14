import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckIcon } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { SectionHeading } from '../components/SectionHeading';
import { ServiceIcon } from '../components/ServiceIcon';
import { CtaBanner } from '../components/CtaBanner';
import { HowItWorks } from '../components/home/HowItWorks';
import { useQuote } from '../contexts/QuoteContext';
import { IMAGES, SERVICES } from '../data/site';

const PRINT_METHODS = [
{
  title: 'Screen Printing',
  body: 'The most economical method for high volumes with one to six spot colours. Italian inks keep prints vivid through hundreds of washes.',
  best: 'Best for 100+ pieces, bold logos'
},
{
  title: 'DTF & DTG',
  body: 'Direct-to-film and direct-to-garment printing reproduce photographic detail and unlimited colours with no setup cost.',
  best: 'Best for detailed or full-colour artwork'
},
{
  title: 'Sublimation',
  body: 'Ink is bonded into the fibre, so performance jerseys stay soft with zero cracking and full edge-to-edge coverage.',
  best: 'Best for sports kits and polyester'
},
{
  title: 'Embroidery',
  body: 'Digitised stitching for a premium, tactile finish on polos, caps, jackets and corporate uniforms.',
  best: 'Best for corporate and uniform work'
}];


export function Services() {
  const { openQuote } = useQuote();

  return (
    <main>
      <PageHero
        eyebrow="Our Services"
        title="Custom apparel production for every kind of team"
        description="Corporate tees, event merchandise, campus batch orders, sports kits, staff uniforms, logo printing and bulk production — handled end to end in our own facility."
        image={IMAGES.production}>
        
        <button
          type="button"
          onClick={() => openQuote()}
          className="border border-gold bg-gold px-8 py-4 text-[11px] uppercase tracking-widest2 text-ink transition hover:bg-gold-light">
          
          Get a Quote
        </button>
      </PageHero>

      <section className="bg-ink py-20 lg:py-28" aria-labelledby="services-list-heading">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="What We Offer"
            title={<span id="services-list-heading">Seven ways we dress your organisation</span>}
            description="Each line has its own fabric range, print method and pricing tier. Mix them freely inside a single order." />
          

          <div className="mt-14 space-y-px border border-steel bg-steel">
            {SERVICES.map((service, i) =>
            <motion.article
              key={service.slug}
              id={service.slug}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-70px' }}
              transition={{ duration: 0.6, delay: i % 3 * 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="group scroll-mt-28 bg-coal transition-colors duration-500 hover:bg-graphite">
              
                <div className="grid gap-6 p-7 sm:p-9 lg:grid-cols-12 lg:items-center">
                  <div className="flex items-center gap-5 lg:col-span-4">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center border border-steel text-gold transition-colors duration-500 group-hover:border-gold">
                      <ServiceIcon name={service.icon} />
                    </span>
                    <div>
                      <span className="block text-[10px] uppercase tracking-widest2 text-gold/70">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <h3 className="mt-1 font-display text-2xl font-light text-cream">
                        {service.title}
                      </h3>
                    </div>
                  </div>
                  <p className="text-[14px] leading-relaxed text-mist lg:col-span-4">
                    {service.summary}
                  </p>
                  <ul className="space-y-2.5 lg:col-span-3">
                    {service.details.map((detail) =>
                  <li key={detail} className="flex items-start gap-2.5 text-[13px] text-cream/80">
                        <CheckIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" />
                        {detail}
                      </li>
                  )}
                  </ul>
                  <div className="lg:col-span-1 lg:text-right">
                    <button
                    type="button"
                    onClick={() => openQuote({ reason: 'promo', notes: `Service: ${service.title}` })}
                    className="whitespace-nowrap border border-steel px-5 py-2.5 text-[10px] uppercase tracking-widest2 text-cream transition hover:border-gold hover:text-gold">
                    
                      Quote
                    </button>
                  </div>
                </div>
              </motion.article>
            )}
          </div>
        </div>
      </section>

      <section
        className="texture-weave border-y border-steel bg-coal py-20 lg:py-28"
        aria-labelledby="methods-heading">
        
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="Printing Methods"
            align="center"
            title={<span id="methods-heading">We recommend the right method, not the easiest one</span>}
            description="Fabric, artwork and quantity decide the technique. Here is how we choose." />
          
          <div className="mt-14 grid gap-px border border-steel bg-steel sm:grid-cols-2 lg:grid-cols-4">
            {PRINT_METHODS.map((method, i) =>
            <motion.div
              key={method.title}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="bg-ink p-7">
              
                <h3 className="font-display text-xl font-normal text-cream">{method.title}</h3>
                <p className="mt-3 text-[13px] leading-relaxed text-mist">{method.body}</p>
                <p className="mt-5 border-t border-steel pt-4 text-[11px] uppercase tracking-[0.12em] text-gold">
                  {method.best}
                </p>
              </motion.div>
            )}
          </div>
          <p className="mt-10 text-center text-[13px] text-mist">
            Unsure which applies to your artwork?{' '}
            <Link to="/contact" className="text-gold underline-offset-4 hover:underline">
              Send it over
            </Link>{' '}
            and we will advise before quoting.
          </p>
        </div>
      </section>

      <HowItWorks />
      <CtaBanner
        title="Ready to brief us on your next order?"
        description="Tell us the garment, quantity and deadline. We will come back with fabric options, print recommendations and a full quotation." />
      
    </main>);

}