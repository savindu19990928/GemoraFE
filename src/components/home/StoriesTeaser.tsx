import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { PlayIcon } from 'lucide-react';
import { SectionHeading } from '../SectionHeading';
import { Stagger, StaggerItem } from '../motion/Stagger';
import { CtaButton } from '../CtaButton';
import { useApiResource } from '../../hooks/useApiResource';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { fetchStories } from '../../utils/api';
import type { Story } from '../../types';
import { EASE_SILK } from '../../utils/motion';

/** A skeleton that reads as work in progress rather than a dead grey box. */
function StorySkeleton() {
  return (
    <div className="relative h-80 overflow-hidden border border-steel bg-coal">
      <span
        aria-hidden="true"
        className="animate-shimmer absolute inset-y-0 -left-full w-1/2 bg-gradient-to-r from-transparent via-cream/[0.06] to-transparent" />
      
    </div>);

}

interface StoryCardProps {
  story: Story;
}

function StoryCard({ story }: StoryCardProps) {
  return (
    <StaggerItem
      motionType="up"
      distance={32}
      duration={0.6}
      childStep={0.06}
      pressable
      className="h-full">
      
      <Link
        to={`/gallery?story=${story.id}`}
        className="group relative block h-80 overflow-hidden border border-steel">
        
        <StaggerItem as="figure" motionType="scale" duration={0.9} className="h-full">
          <img
            src={story.photos[0]?.photo}
            alt={story.photos[0]?.description || story.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-[1200ms] ease-silk group-hover:scale-105" />
          
        </StaggerItem>
        <span
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
            'linear-gradient(to top, rgba(7,8,10,0.95) 0%, rgba(7,8,10,0.35) 55%, rgba(7,8,10,0.15) 100%)'
          }} />
        
        <div className="absolute inset-x-0 bottom-0 p-6">
          <StaggerItem
            as="span"
            motionType="right"
            distance={14}
            duration={0.45}
            className="flex items-center gap-2 text-[10px] uppercase tracking-widest2 text-gold">
            
            <PlayIcon className="h-3 w-3" aria-hidden="true" />
            {story.photos.length} photos
          </StaggerItem>
          <StaggerItem
            as="h3"
            distance={14}
            duration={0.5}
            className="mt-3 font-display text-xl font-normal text-cream">
            
            {story.title}
          </StaggerItem>
          <StaggerItem
            as="p"
            distance={10}
            duration={0.5}
            className="mt-2 line-clamp-2 text-[12px] leading-relaxed text-cream/70">
            
            {story.description}
          </StaggerItem>
        </div>
      </Link>
    </StaggerItem>);

}

export function StoriesTeaser() {
  const { data, loading } = useApiResource(fetchStories, []);
  const isWide = useMediaQuery('(min-width: 768px)');
  const stories = (data ?? []).slice(0, 3);

  return (
    <section className="bg-ink py-20 lg:py-28" aria-labelledby="stories-teaser-heading">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Our Work"
          align="center"
          title={<span id="stories-teaser-heading">Stories from the production floor</span>}
          description="Real orders, told photo by photo — open the Gallery to step through each story full screen." />
        

        {loading ?
        <div className="mt-14 grid gap-5 md:grid-cols-3">
            {Array.from({ length: 3 }).map((_, i) =>
          <StorySkeleton key={i} />
          )}
          </div> :
        isWide ?
        <Stagger step={0.12} className="mt-14 grid gap-5 md:grid-cols-3">
            {stories.map((story) =>
          <StoryCard key={story.id} story={story} />
          )}
          </Stagger> : (

        /* A swipeable rail on phones, so each story is a full-width frame
           that arrives as it is dragged in rather than a tall stack. */
        <Stagger
          step={0.12}
          className="no-scrollbar -mx-5 mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-1">
          
            {stories.map((story) =>
          <div key={story.id} className="w-[80vw] max-w-[340px] shrink-0 snap-center">
                <StoryCard story={story} />
              </div>
          )}
          </Stagger>)
        }

        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: '0px 0px -30px 0px' }}
          transition={{ duration: 0.55, ease: EASE_SILK }}
          className="mt-12 flex justify-center">
          
          <CtaButton variant="gold" to="/gallery" showArrow={false}>
            Open the Gallery
          </CtaButton>
        </motion.div>
      </div>
    </section>);

}