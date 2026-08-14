import React from 'react';
import { MessageCircle, Music } from 'lucide-react';
import { FiFacebook, FiInstagram, FiLinkedin } from 'react-icons/fi';
import { SOCIALS } from '../data/site';
import { motion } from 'framer-motion';

const ICONS: Record<string, React.ElementType> = {
  Facebook: FiFacebook,
  Instagram: FiInstagram,
  WhatsApp: MessageCircle,
  LinkedIn: FiLinkedin,
  TikTok: Music
};

interface SocialLinksProps {
  variant?: 'compact' | 'labelled';
  className?: string;
}

export function SocialLinks({ variant = 'compact', className = '' }: SocialLinksProps) {
  if (variant === 'labelled') {
    return (
      <ul className={`grid gap-3 sm:grid-cols-2 ${className}`}>
        {SOCIALS.map((social) => {
          const Icon = ICONS[social.name] ?? MessageCircle;
          return (
            <li key={social.name}>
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
            </li>);

        })}
      </ul>);

  }

  return (
    <ul className={`flex flex-wrap items-center gap-3 ${className}`}>
      {SOCIALS.map((social) => {
        const Icon = ICONS[social.name] ?? MessageCircle;
        return (
          <li key={social.name}>
            <motion.a
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.94 }}
              href={social.href}
              target="_blank"
              rel="noreferrer"
              aria-label={social.name}
              title={social.name}
              className="flex h-11 w-11 items-center justify-center border border-steel text-mist transition-colors hover:border-gold hover:text-gold">
              
              <Icon className="h-4 w-4" />
            </motion.a>
          </li>);

      })}
    </ul>);

}