import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { PlayIcon } from 'lucide-react';
import { SectionHeading } from '../SectionHeading';
import { useApiResource } from '../../hooks/useApiResource';
import { fetchStories } from '../../utils/api';

export function StoriesTeaser() {
  const { data, loading } = useApiResource(fetchStories, []);
  const stories = (data ?? []).slice(0, 3);

  return (
    <section className="bg-ink py-20 lg:py-28" aria-labelledby="stories-teaser-heading">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Our Work"
          align="center"
          title={<span id="stories-teaser-heading">Stories from the production floor</span>}
          description="Real orders, told photo by photo — open the Gallery to step through each story full screen." />
        

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {loading ?
          Array.from({ length: 3 }).map((_, i) =>
          <div key={i} className="h-80 animate-pulse border border-steel bg-coal" />
          ) :
          stories.map((story, i) =>
          <motion.div
            key={story.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}>
            
                  <Link
              to={`/gallery?story=${story.id}`}
              className="group relative block h-80 overflow-hidden border border-steel">
              
                    <img
                src={story.photos[0]?.photo}
                alt={story.photos[0]?.description || story.title}
                className="h-full w-full object-cover transition-transform duration-[1200ms] ease-silk group-hover:scale-105" />
              
                    <div
                className="absolute inset-0"
                style={{
                  background:
                  'linear-gradient(to top, rgba(7,8,10,0.95) 0%, rgba(7,8,10,0.35) 55%, rgba(7,8,10,0.15) 100%)'
                }} />
              
                    <div className="absolute inset-x-0 bottom-0 p-6">
                      <span className="flex items-center gap-2 text-[10px] uppercase tracking-widest2 text-gold">
                        <PlayIcon className="h-3 w-3" />
                        {story.photos.length} photos
                      </span>
                      <h3 className="mt-3 font-display text-xl font-normal text-cream">
                        {story.title}
                      </h3>
                      <p className="mt-2 line-clamp-2 text-[12px] leading-relaxed text-cream/70">
                        {story.description}
                      </p>
                    </div>
                  </Link>
                </motion.div>
          )}
        </div>

        <div className="mt-12 flex justify-center">
          <Link
            to="/gallery"
            className="border border-gold px-8 py-4 text-[11px] uppercase tracking-widest2 text-gold transition hover:bg-gold hover:text-ink">
            
            Open the Gallery
          </Link>
        </div>
      </div>
    </section>);

}