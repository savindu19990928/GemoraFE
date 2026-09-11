import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { SectionHeading } from '../SectionHeading';
import { ServiceIcon } from '../ServiceIcon';
import { Stagger, StaggerItem } from '../motion/Stagger';
import { IMAGES, WHY_CHOOSE_US } from '../../data/site';
import { EASE_SILK } from '../../utils/motion';

export function WhyChooseUs() {
  const frameRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({ target: frameRef, offset: ['start end', 'end start'] });
  const imageScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.16, 1.02, 1.1]);
  const imageY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);

  return (
    <section
      className="texture-weave border-y border-steel bg-coal py-20 lg:py-28"
      aria-labelledby="why-heading">
      
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Why Choose Us"
              title={<span id="why-heading">Quality you can feel in the first ten seconds</span>}
              description="Garments are judged the moment they are handed over. That is why every Zevora Custom order is built on premium materials, calibrated printing and inspection before it leaves our floor." />
            
            <motion.div
              ref={frameRef}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10% 0px -10% 0px' }}
              transition={{ duration: 0.7, ease: EASE_SILK }}
              className="mt-10 h-56 overflow-hidden border border-steel sm:h-80">
              
              <motion.img
                src={IMAGES.quality}
                alt="A Zevora Custom quality inspector holding a freshly printed cotton T-shirt to the light, with sorted stacks of finished polos on the bench beside her"
                style={reduceMotion ? undefined : { scale: imageScale, y: imageY }}
                className="h-full w-full object-cover" />
              
            </motion.div>
          </div>

          {/* Each card lands, then unpacks: icon, index, title, body */}
          <Stagger
            as="ul"
            step={0.08}
            className="grid gap-px self-start border border-steel bg-steel sm:grid-cols-2 lg:col-span-7">
            
            {WHY_CHOOSE_US.map((item, i) =>
            <StaggerItem
              key={item.title}
              as="li"
              motionType="up"
              distance={26}
              duration={0.55}
              childStep={0.055}
              pressable
              className="group relative overflow-hidden bg-ink p-6 transition-colors duration-500 hover:bg-graphite sm:p-7">
              
                <StaggerItem
                as="span"
                motionType="rule"
                duration={0.5}
                aria-hidden={true}
                className="absolute inset-x-0 top-0 h-px origin-left bg-gold/30" />
              
                <div className="flex items-start justify-between gap-4">
                  <StaggerItem
                  as="span"
                  motionType="pop"
                  className="text-gold transition-transform duration-500 group-hover:-translate-y-0.5">
                  
                    <ServiceIcon name={item.icon} className="h-5 w-5" />
                  </StaggerItem>
                  <StaggerItem
                  as="span"
                  motionType="left"
                  distance={14}
                  duration={0.5}
                  className="font-display text-2xl font-light text-steel">
                  
                    {String(i + 1).padStart(2, '0')}
                  </StaggerItem>
                </div>
                <StaggerItem
                as="h3"
                distance={12}
                duration={0.5}
                className="mt-5 text-[15px] font-medium tracking-wide text-cream">
                
                  {item.title}
                </StaggerItem>
                <StaggerItem
                as="p"
                distance={10}
                duration={0.5}
                className="mt-2.5 text-[13px] leading-relaxed text-mist">
                
                  {item.body}
                </StaggerItem>
              </StaggerItem>
            )}
          </Stagger>
        </div>
      </div>
    </section>);

}