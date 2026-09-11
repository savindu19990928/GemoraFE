import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRightIcon } from 'lucide-react';
import { Stagger, StaggerItem } from '../motion/Stagger';
import { IMAGES } from '../../data/site';
import { EASE_SILK } from '../../utils/motion';

export function BrandIntro() {
  const frameRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  /* The photograph drifts inside its frame as the section passes — the whole
     section is one column on a phone, so this is what gives it depth. */
  const { scrollYProgress } = useScroll({ target: frameRef, offset: ['start end', 'end start'] });
  const imageY = useTransform(scrollYProgress, [0, 1], ['-7%', '7%']);
  const imageScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.12, 1.02, 1.08]);

  return (
    <section
      className="border-y border-steel bg-coal py-20 lg:py-28"
      aria-labelledby="brand-intro-heading">
      
      <div className="mx-auto grid max-w-7xl gap-20 px-5 sm:px-8 lg:grid-cols-2 lg:items-center lg:gap-20">
        <div className="relative">
          <motion.div
            ref={frameRef}
            initial={{ opacity: 0, x: -30, scale: 0.97 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true, margin: '0px 0px -40px 0px' }}
            transition={{ duration: 0.8, ease: EASE_SILK }}
            className="h-[300px] overflow-hidden border border-steel sm:h-[440px]">
            
            <motion.img
              src={IMAGES.production}
              alt="A machine operator guiding navy cotton fabric through a computerised industrial sewing machine on the Zevora Custom production floor"
              style={reduceMotion ? undefined : { y: imageY, scale: imageScale }}
              className="h-full w-full object-cover" />
            
          </motion.div>

          {/* Now present on mobile too, tucked into the frame's lower edge */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.9 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: '0px 0px -40px 0px' }}
            transition={{ type: 'spring', stiffness: 380, damping: 26, mass: 0.7, delay: 0.22 }}
            className="absolute -bottom-7 right-0 w-44 border border-gold/40 bg-ink p-5 sm:-bottom-8 sm:w-56 sm:p-6">
            
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '0px 0px -40px 0px' }}
              transition={{ duration: 0.5, delay: 0.4, ease: EASE_SILK }}
              className="block font-display text-3xl font-light text-gold sm:text-4xl">
              
              100%
            </motion.span>
            <p className="mt-2 text-[12px] leading-relaxed text-mist">
              In-house production and inspection before dispatch
            </p>
          </motion.div>
        </div>

        <Stagger step={0.1}>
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
            
            About Zevora Custom
          </StaggerItem>

          <StaggerItem
            as="h2"
            id="brand-intro-heading"
            motionType="blur"
            distance={18}
            duration={0.7}
            className="font-display text-3xl font-light leading-tight text-cream sm:text-4xl lg:text-[2.75rem]">
            
            A promotional apparel partner, not just a printer
          </StaggerItem>

          <StaggerItem as="p" distance={16} className="mt-6 text-[15px] leading-relaxed text-mist">
            We specialise in premium custom T-shirts and branded clothing for businesses, schools,
            universities, sports teams, events and organisations. From concept to completion, we
            combine quality craftsmanship, modern printing technology and exceptional service to
            deliver apparel that represents your brand with confidence.
          </StaggerItem>

          <StaggerItem
            as="blockquote"
            motionType="right"
            distance={20}
            childStep={0.08}
            className="relative mt-8 pl-6">
            
            <StaggerItem
              as="span"
              motionType="draw"
              duration={0.7}
              aria-hidden={true}
              className="absolute inset-y-0 left-0 w-px origin-top bg-gold/60" />
            
            <StaggerItem
              as="p"
              distance={12}
              className="font-display text-xl font-light italic leading-relaxed text-cream/90">
              
              “To empower brands and organisations with high-quality promotional apparel that creates
              lasting impressions.”
            </StaggerItem>
            <StaggerItem
              as="footer"
              motionType="fade"
              className="mt-3 text-[11px] uppercase tracking-[0.14em] text-gold">
              
              Our Mission
            </StaggerItem>
          </StaggerItem>

          <StaggerItem motionType="pop" className="mt-9">
            <motion.div whileTap={{ scale: 0.97 }} className="inline-flex">
              <Link
                to="/about"
                className="group relative inline-flex min-h-[52px] items-center gap-2 overflow-hidden border border-cream/25 px-7 py-3.5 text-[11px] uppercase tracking-widest2 text-cream">
                
                <span
                  aria-hidden="true"
                  className="absolute inset-0 translate-y-full bg-gold transition-transform duration-300 ease-silk group-hover:translate-y-0" />
                
                <span className="relative flex items-center gap-2 transition-colors duration-200 group-hover:text-ink">
                  Read our story
                  <ArrowUpRightIcon className="h-3.5 w-3.5 transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </Link>
            </motion.div>
          </StaggerItem>
        </Stagger>
      </div>
    </section>);

}