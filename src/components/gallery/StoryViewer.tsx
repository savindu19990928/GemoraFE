import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Pause,
  Play,
  SkipForward } from
'lucide-react';
import type { Story } from '../../types';
import { useQuote } from '../../contexts/QuoteContext';

const SLIDE_MS = 5600;

interface StoryViewerProps {
  stories: Story[];
  initialStoryIndex?: number;
}

export function StoryViewer({ stories, initialStoryIndex = 0 }: StoryViewerProps) {
  const [storyIndex, setStoryIndex] = useState(initialStoryIndex);
  const [photoIndex, setPhotoIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const { openQuote } = useQuote();

  useEffect(() => {
    setStoryIndex(initialStoryIndex);
    setPhotoIndex(0);
  }, [initialStoryIndex]);

  const story = stories[storyIndex];
  const photos = story?.photos ?? [];
  const background = photos[0]?.photo;
  const current = photos[photoIndex];

  const goToStory = useCallback(
    (index: number) => {
      setStoryIndex((index + stories.length) % stories.length);
      setPhotoIndex(0);
    },
    [stories.length]
  );

  const next = useCallback(() => {
    if (photoIndex < photos.length - 1) setPhotoIndex((i) => i + 1);else
    goToStory(storyIndex + 1);
  }, [photoIndex, photos.length, goToStory, storyIndex]);

  const previous = useCallback(() => {
    if (photoIndex > 0) setPhotoIndex((i) => i - 1);else
    goToStory(storyIndex - 1);
  }, [photoIndex, goToStory, storyIndex]);

  useEffect(() => {
    if (!playing || photos.length === 0) return;
    const timer = setTimeout(next, SLIDE_MS);
    return () => clearTimeout(timer);
  }, [playing, next, photos.length, storyIndex, photoIndex]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') next();
      if (e.key === 'ArrowLeft') previous();
      if (e.key === ' ') {
        e.preventDefault();
        setPlaying((p) => !p);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [next, previous]);

  if (!story || !current) return null;

  return (
    <section
      aria-label="Story viewer"
      className="relative min-h-[100svh] w-full overflow-hidden bg-ink">
      
      {/* The story's first photo stays as the background for the whole story */}
      <AnimatePresence mode="sync">
        <motion.div
          key={`bg-${story.id}`}
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1.14 }}
          exit={{ opacity: 0 }}
          transition={{
            opacity: { duration: 1.1, ease: 'easeInOut' },
            scale: { duration: 22, ease: 'linear' }
          }}
          className="absolute inset-0">
          
          <img
            src={background}
            alt=""
            aria-hidden="true"
            className="h-full w-full object-cover" />
          
        </motion.div>
      </AnimatePresence>
      <div className="absolute inset-0 bg-ink/78" />
      <div
        className="absolute inset-0"
        style={{
          background:
          'linear-gradient(to top, rgba(7,8,10,0.96) 0%, rgba(7,8,10,0.45) 45%, rgba(7,8,10,0.75) 100%)'
        }} />
      

      <div className="relative mx-auto flex min-h-[100svh] max-w-7xl flex-col px-5 pb-10 pt-28 sm:px-8 sm:pt-32">
        {/* Progress segments for the photos in this story */}
        <div className="flex items-center gap-1.5" role="tablist" aria-label="Story photos">
          {photos.map((photo, i) =>
          <button
            key={photo.id}
            type="button"
            role="tab"
            aria-selected={i === photoIndex}
            aria-label={`Photo ${i + 1}`}
            onClick={() => setPhotoIndex(i)}
            className="h-0.5 flex-1 overflow-hidden bg-cream/20">
            
              {i < photoIndex ?
            <span className="block h-full w-full bg-gold" /> :
            i === photoIndex ?
            <motion.span
              key={`fill-${storyIndex}-${photoIndex}-${playing}`}
              initial={{ width: '0%' }}
              animate={{ width: playing ? '100%' : '35%' }}
              transition={{ duration: playing ? SLIDE_MS / 1000 : 0.4, ease: 'linear' }}
              className="block h-full bg-gold" /> :

            null}
            </button>
          )}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="text-[10px] uppercase tracking-widest2 text-gold">
              Story {storyIndex + 1} of {stories.length}
            </span>
            <AnimatePresence mode="wait">
              <motion.h2
                key={`title-${story.id}`}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="mt-2 font-display text-2xl font-light text-cream sm:text-3xl">
                
                {story.title}
              </motion.h2>
            </AnimatePresence>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              aria-label={playing ? 'Pause story' : 'Play story'}
              className="border border-cream/25 p-2.5 text-cream transition hover:border-gold hover:text-gold">
              
              {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            </button>
            <button
              type="button"
              onClick={() => goToStory(storyIndex + 1)}
              className="flex items-center gap-2 border border-cream/25 px-4 py-2.5 text-[10px] uppercase tracking-widest2 text-cream transition hover:border-gold hover:text-gold">
              
              Skip Story
              <SkipForward className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <div className="mt-10 grid flex-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Only the photo and its description change as you press next */}
          <div className="relative order-2 lg:order-1">
            <AnimatePresence mode="wait">
              <motion.div
                key={`caption-${story.id}-${current.id}`}
                initial={{ opacity: 0, y: 26, filter: 'blur(6px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -18, filter: 'blur(6px)' }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}>
                
                <span className="flex items-center gap-3 text-[10px] uppercase tracking-widest2 text-gold">
                  <span className="h-px w-8 bg-gold/60" aria-hidden="true" />
                  Photo {photoIndex + 1} / {photos.length}
                </span>
                <p className="mt-6 max-w-xl font-display text-2xl font-light leading-snug text-cream sm:text-3xl lg:text-[2.4rem]">
                  {current.description || story.description}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="mt-10 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={previous}
                aria-label="Previous photo"
                className="border border-cream/25 p-3.5 text-cream transition hover:border-gold hover:text-gold">
                
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={next}
                className="group flex items-center gap-2 border border-gold bg-gold px-7 py-3.5 text-[11px] uppercase tracking-widest2 text-ink transition hover:bg-gold-light">
                
                Next
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
              <button
                type="button"
                onClick={() => openQuote({ reason: 'promo', notes: `Inspired by: ${story.title}` })}
                className="px-4 py-3.5 text-[11px] uppercase tracking-widest2 text-mist transition hover:text-gold">
                
                Order something like this
              </button>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <AnimatePresence mode="wait">
              <motion.figure
                key={`photo-${story.id}-${current.id}`}
                initial={{ opacity: 0, x: 60, scale: 0.96 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: -50, scale: 0.97 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="relative border border-cream/15 bg-coal/50 p-3 backdrop-blur-sm">
                
                <img
                  src={current.photo}
                  alt={current.description || story.title}
                  className="aspect-[4/3] w-full object-cover" />
                
                <figcaption className="flex items-center justify-between gap-4 px-2 py-3 text-[11px] text-mist">
                  <span className="truncate">{story.title}</span>
                  <span className="shrink-0 text-gold">
                    {String(photoIndex + 1).padStart(2, '0')} /{' '}
                    {String(photos.length).padStart(2, '0')}
                  </span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>
        </div>

        <div className="mt-12 border-t border-cream/10 pt-6">
          <span className="text-[10px] uppercase tracking-widest2 text-mist">Jump to a story</span>
          <div className="mt-4 flex gap-3 overflow-x-auto pb-2">
            {stories.map((item, i) =>
            <button
              key={item.id}
              type="button"
              onClick={() => goToStory(i)}
              aria-current={i === storyIndex}
              className={`group relative h-16 w-28 shrink-0 overflow-hidden border transition ${
              i === storyIndex ? 'border-gold' : 'border-cream/20 hover:border-cream/50'}`
              }>
              
                <img
                src={item.photos[0]?.photo}
                alt={item.title}
                className={`h-full w-full object-cover transition duration-500 ${
                i === storyIndex ? 'opacity-100' : 'opacity-55 group-hover:opacity-85'}`
                } />
              
                <span className="absolute inset-x-0 bottom-0 truncate bg-ink/80 px-2 py-1 text-left text-[9px] uppercase tracking-wide text-cream">
                  {item.title}
                </span>
              </button>
            )}
          </div>
        </div>
      </div>
    </section>);

}