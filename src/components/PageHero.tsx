import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ChevronRightIcon } from 'lucide-react';
import { SplitText } from './motion/SplitText';
import { LOGO_IMAGE } from '../data/site';
import { EASE_SILK } from '../utils/motion';

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description?: string;
  image?: string;
  children?: React.ReactNode;
}

export function PageHero({ eyebrow, title, description, image, children }: PageHeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start']
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '-18%']);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-clip border-b border-steel bg-ink pb-16 pt-36 sm:pb-20 sm:pt-44">
      
      {image ?
      <>
          <motion.img
          src={image}
          alt=""
          aria-hidden="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.4 }}
          transition={{ duration: 1.4, ease: EASE_SILK }}
          style={reduceMotion ? undefined : { y: bgY, scale: bgScale }}
          className="absolute inset-0 h-full w-full scale-[1.06] object-cover" />
        
          <div className="absolute inset-0 bg-ink/70" />
        </> :

      <img
        src={LOGO_IMAGE}
        alt=""
        aria-hidden="true"
        className="animate-float-slow pointer-events-none absolute -right-12 top-1/2 w-[70vw] max-w-[280px] -translate-y-1/2 opacity-[0.06] lg:right-[-4rem] lg:w-[34vw] lg:max-w-[440px] lg:opacity-[0.05]" />

      }

      {/* Ambient wash so the header still has life before the page loads in */}
      <span
        aria-hidden="true"
        className="animate-drift-b pointer-events-none absolute -left-24 top-[-20%] h-[380px] w-[380px] rounded-full"
        style={{ background: 'radial-gradient(circle, rgba(201,162,39,0.11), transparent 68%)' }} />
      

      <motion.div
        style={reduceMotion ? undefined : { y: contentY }}
        className="relative mx-auto max-w-7xl px-5 sm:px-8">
        
        <motion.nav
          aria-label="Breadcrumb"
          initial="hidden"
          animate="visible"
          variants={{ visible: { transition: { staggerChildren: 0.07 } } }}
          className="mb-7 flex items-center gap-2 text-[11px] uppercase tracking-[0.14em] text-mist">
          
          <motion.span
            variants={{
              hidden: { opacity: 0, x: -10 },
              visible: { opacity: 1, x: 0, transition: { duration: 0.45, ease: EASE_SILK } }
            }}>
            
            <Link to="/" className="transition-colors duration-200 hover:text-gold">
              Home
            </Link>
          </motion.span>
          <motion.span
            variants={{
              hidden: { opacity: 0, scale: 0.5 },
              visible: { opacity: 1, scale: 1, transition: { duration: 0.35, ease: EASE_SILK } }
            }}
            aria-hidden="true">
            
            <ChevronRightIcon className="h-3 w-3 text-gold/70" />
          </motion.span>
          <motion.span
            variants={{
              hidden: { opacity: 0, x: -8 },
              visible: { opacity: 1, x: 0, transition: { duration: 0.45, ease: EASE_SILK } }
            }}
            className="text-cream/70">
            
            {eyebrow}
          </motion.span>
        </motion.nav>

        <SplitText
          as="h1"
          onMount
          text={title}
          step={0.055}
          delay={0.12}
          className="max-w-3xl font-display text-[2.1rem] font-light leading-[1.1] text-cream xs:text-4xl sm:text-5xl lg:text-6xl" />
        

        {description &&
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4, ease: EASE_SILK }}
          className="mt-6 max-w-2xl text-[15px] leading-relaxed text-mist">
          
            {description}
          </motion.p>
        }

        {children &&
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.52, ease: EASE_SILK }}
          className="mt-9">
          
            {children}
          </motion.div>
        }
      </motion.div>
    </section>);

}