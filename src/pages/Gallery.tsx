import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ImageIcon, InfoIcon, RefreshCwIcon } from 'lucide-react';
import { StoryViewer } from '../components/gallery/StoryViewer';
import { SectionHeading } from '../components/SectionHeading';
import { CtaBanner } from '../components/CtaBanner';
import { useApiResource } from '../hooks/useApiResource';
import { fetchStories } from '../utils/api';

export function Gallery() {
  const [params] = useSearchParams();
  const { data, loading, live, error, reload } = useApiResource(fetchStories, []);
  const [expanded, setExpanded] = useState<number | null>(null);

  const stories = data ?? [];
  const requestedId = params.get('story');

  const initialIndex = useMemo(() => {
    if (!requestedId) return 0;
    const found = stories.findIndex((s) => String(s.id) === requestedId);
    return found >= 0 ? found : 0;
  }, [requestedId, stories]);

  if (loading) {
    return (
      <main className="flex min-h-[100svh] items-center justify-center bg-ink px-6">
        <div className="w-full max-w-3xl">
          <div className="mb-8 flex gap-1.5">
            {Array.from({ length: 4 }).map((_, i) =>
            <span key={i} className="h-0.5 flex-1 animate-pulse bg-steel" />
            )}
          </div>
          <div className="h-8 w-48 animate-pulse bg-steel" />
          <div className="mt-8 grid gap-8 lg:grid-cols-2">
            <div className="space-y-4">
              <div className="h-6 w-full animate-pulse bg-steel" />
              <div className="h-6 w-4/5 animate-pulse bg-steel" />
              <div className="h-6 w-2/3 animate-pulse bg-steel" />
            </div>
            <div className="aspect-[4/3] w-full animate-pulse bg-steel" />
          </div>
          <p className="mt-10 text-center text-[11px] uppercase tracking-widest2 text-mist">
            Loading stories…
          </p>
        </div>
      </main>);

  }

  if (error || stories.length === 0) {
    return (
      <main className="flex min-h-[100svh] items-center justify-center bg-ink px-6 py-32">
        <div className="max-w-md text-center">
          <span className="mx-auto flex h-14 w-14 items-center justify-center border border-steel text-gold">
            <ImageIcon className="h-6 w-6" />
          </span>
          <h1 className="mt-7 font-display text-3xl font-light text-cream">
            No stories to show yet
          </h1>
          <p className="mt-4 text-[14px] leading-relaxed text-mist">
            Our gallery is published from the Gemora story feed. Please check back shortly — new
            production stories are added regularly.
          </p>
          <button
            type="button"
            onClick={reload}
            className="mt-8 inline-flex items-center gap-2 border border-gold px-7 py-3.5 text-[11px] uppercase tracking-widest2 text-gold transition hover:bg-gold hover:text-ink">
            
            <RefreshCwIcon className="h-3.5 w-3.5" />
            Try again
          </button>
        </div>
      </main>);

  }

  return (
    <main>
      <StoryViewer stories={stories} initialStoryIndex={initialIndex} />

      <section className="bg-ink py-20 lg:py-28" aria-labelledby="all-stories-heading">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          {!live &&
          <div className="mb-10 flex items-start gap-3 border border-gold/40 bg-coal px-5 py-4">
              <InfoIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <p className="text-[12px] leading-relaxed text-mist">
                Showing reference stories — the live story feed could not be reached from this preview.
                Published stories will appear here automatically once the API responds.
              </p>
            </div>
          }

          <SectionHeading
            eyebrow="Our Work"
            title={<span id="all-stories-heading">Every story, photo by photo</span>}
            description="Open a story above for the full-screen experience, or expand any story here to see all of its photos and captions." />
          

          <div className="mt-14 space-y-4">
            {stories.map((story, i) => {
              const open = expanded === story.id;
              return (
                <motion.article
                  key={story.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.6, delay: Math.min(i * 0.07, 0.3) }}
                  className="border border-steel bg-coal">
                  
                  <button
                    type="button"
                    onClick={() => setExpanded(open ? null : story.id)}
                    aria-expanded={open}
                    className="flex w-full items-center gap-5 p-4 text-left transition-colors hover:bg-graphite sm:p-5">
                    
                    <img
                      src={story.photos[0]?.photo}
                      alt=""
                      aria-hidden="true"
                      className="h-20 w-28 shrink-0 border border-steel object-cover sm:h-24 sm:w-36" />
                    
                    <span className="min-w-0 flex-1">
                      <span className="text-[10px] uppercase tracking-widest2 text-gold">
                        Story {String(story.story_order || i + 1).padStart(2, '0')} ·{' '}
                        {story.photos.length} photos
                      </span>
                      <span className="mt-2 block font-display text-xl font-normal text-cream">
                        {story.title}
                      </span>
                      <span className="mt-1.5 block truncate text-[13px] text-mist">
                        {story.description}
                      </span>
                    </span>
                    <span className="shrink-0 text-[10px] uppercase tracking-widest2 text-gold">
                      {open ? 'Close' : 'View all'}
                    </span>
                  </button>

                  {open &&
                  <motion.ul
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="grid gap-px overflow-hidden border-t border-steel bg-steel sm:grid-cols-2 lg:grid-cols-3">
                    
                      {story.photos.map((photo) =>
                    <li key={photo.id} className="bg-ink">
                          <img
                        src={photo.photo}
                        alt={photo.description || story.title}
                        className="h-52 w-full object-cover" />
                      
                          <p className="px-5 py-4 text-[12px] leading-relaxed text-mist">
                            {photo.description}
                          </p>
                        </li>
                    )}
                    </motion.ul>
                  }
                </motion.article>);

            })}
          </div>
        </div>
      </section>

      <CtaBanner
        title="Want your team in the next story?"
        description="Send us your brief and we will quote the garments, printing and timeline — then produce something worth photographing." />
      
    </main>);

}