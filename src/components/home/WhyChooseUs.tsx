import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeading } from '../SectionHeading';
import { ServiceIcon } from '../ServiceIcon';
import { IMAGES, WHY_CHOOSE_US } from '../../data/site';

export function WhyChooseUs() {
  return (
    <section className="texture-weave border-y border-steel bg-coal py-20 lg:py-28" aria-labelledby="why-heading">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Why Choose Us"
              title={<span id="why-heading">Quality you can feel in the first ten seconds</span>}
              description="Garments are judged the moment they are handed over. That is why every Gemora order is built on premium materials, calibrated printing and inspection before it leaves our floor." />
            
            <motion.div
              initial={{ opacity: 0, scale: 1.04 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
              className="mt-10 overflow-hidden border border-steel">
              
              <img
                src={IMAGES.printing}
                alt="Close-up of ink being pulled across a screen onto a cotton T-shirt"
                className="h-64 w-full object-cover sm:h-80" />
              
            </motion.div>
          </div>

          <ul className="grid gap-px self-start border border-steel bg-steel sm:grid-cols-2 lg:col-span-7">
            {WHY_CHOOSE_US.map((item, i) =>
            <motion.li
              key={item.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: i % 2 * 0.08 + Math.floor(i / 2) * 0.06 }}
              className="group bg-ink p-7 transition-colors duration-500 hover:bg-graphite">
              
                <div className="flex items-start justify-between gap-4">
                  <span className="text-gold transition-transform duration-500 group-hover:-translate-y-0.5">
                    <ServiceIcon name={item.icon} className="h-5 w-5" />
                  </span>
                  <span className="font-display text-2xl font-light text-steel">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="mt-5 text-[15px] font-medium tracking-wide text-cream">{item.title}</h3>
                <p className="mt-2.5 text-[13px] leading-relaxed text-mist">{item.body}</p>
              </motion.li>
            )}
          </ul>
        </div>
      </div>
    </section>);

}