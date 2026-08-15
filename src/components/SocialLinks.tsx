import React from 'react';
import { motion } from 'framer-motion';
import {
  FaFacebook as FacebookIcon,
  FaInstagram as InstagramIcon,
  FaTiktok as MusicIcon,
  FaWhatsapp as MessageCircleIcon,
  FaLinkedin as LinkedinIcon
} from "react-icons/fa";
import { Stagger, StaggerItem } from './motion/Stagger';
import { SOCIALS } from '../data/site';

const ICONS: Record<string, React.ElementType> = {
  Facebook: FacebookIcon,
  Instagram: InstagramIcon,
  WhatsApp: MessageCircleIcon,
  LinkedIn: LinkedinIcon,
  TikTok: MusicIcon
};

interface SocialLinksProps {
  variant?: 'compact' | 'labelled';
  className?: string;
}

export function SocialLinks({ variant = 'compact', className = '' }: SocialLinksProps) {
  if (variant === 'labelled') {
    return (
      <Stagger as="ul" step={0.07} className={`grid gap-3 sm:grid-cols-2 ${className}`}>
        {SOCIALS.map((social) => {
          const Icon = ICONS[social.name] ?? MessageCircleIcon;
          return (
            <StaggerItem key={social.name} as="li" distance={18} duration={0.5} pressable>
              <a
                href={social.href}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center gap-4 border border-steel bg-coal px-4 py-3.5 transition hover:border-gold/70 hover:bg-graphite">
                
                <span className="flex h-9 w-9 items-center justify-center border border-steel text-gold transition group-hover:border-gold">
                  <Icon className="h-4 w-4" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[13px] text-cream">{social.name}</span>
                  <span className="block truncate text-[11px] text-mist">{social.handle}</span>
                </span>
              </a>
            </StaggerItem>);

        })}
      </Stagger>);

  }

  /* The icons pop in one after another — on a phone this row is often the only
     thing in the lower half of the menu or footer. */
  return (
    <Stagger as="ul" step={0.06} className={`flex flex-wrap items-center gap-3 ${className}`}>
      {SOCIALS.map((social) => {
        const Icon = ICONS[social.name] ?? MessageCircleIcon;
        return (
          <StaggerItem key={social.name} as="li" motionType="pop">
            <motion.a
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.9 }}
              transition={{ duration: 0.16, ease: 'easeOut' }}
              href={social.href}
              target="_blank"
              rel="noreferrer"
              aria-label={social.name}
              title={social.name}
              className="flex h-11 w-11 items-center justify-center border border-steel text-mist transition-colors hover:border-gold hover:text-gold">
              
              <Icon className="h-4 w-4" />
            </motion.a>
          </StaggerItem>);

      })}
    </Stagger>);

}