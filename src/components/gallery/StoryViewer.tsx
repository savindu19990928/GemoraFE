import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, type PanInfo } from 'framer-motion';
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  HandIcon,
  PauseIcon,
  PlayIcon,
  SkipForwardIcon } from
'lucide-react';
import type { Story } from '../../types';
import { useQuote } from '../../contexts/QuoteContext';
import { useDragScroll } from '../../hooks/useDragScroll';

const SLIDE_MS = 5600;

interface StoryViewerProps {
  stories: Story[];
  initialStoryIndex?: number;
}

export function StoryViewer({ stories, initialStoryIndex = 0 }: StoryViewerProps) {
  const [storyIndex, setStoryIndex] = useState(initialStoryIndex);
  const [photoIndex, setPhotoIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const railRef = useRef<HTMLDivElement>(null);
  const { openQuote } = useQuote();

  // The story rail can be dragged with the mouse, matching the draggable photo
  useDragScroll(railRef);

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

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -70 || info.velocity.x < -450) next();else
    if (info.offset.x > 70 || info.velocity.x > 450) previous();
  };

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
          animate={{ opacity: 1, scale: 1.16 }}
          exit={{ opacity: 0 }}
          transition={{
            opacity: { duration: 1.1, ease: 'easeInOut' },
            scale: { duration: 24, ease: 'linear' }
          }}
          className="absolute inset-0">
          
          <img src={background} alt="" aria-hidden="true" className="h-full w-full object-cover" />
        </motion.div>
      </AnimatePresence>
      <div className="absolute inset-0 bg-ink/80 sm:bg-ink/78" />
      <div
        className="absolute inset-0"
        style={{
          background:
          'linear-gradient(to top, rgba(7,8,10,0.97) 0%, rgba(7,8,10,0.5) 45%, rgba(7,8,10,0.8) 100%)'
        }} />
      

      <div className="relative mx-auto flex min-h-[100svh] max-w-7xl flex-col px-4 pb-8 pt-24 sm:px-8 sm:pb-10 sm:pt-32">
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
            className="h-[3px] flex-1 overflow-hidden bg-cream/20">
            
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

        <div className="mt-5 flex flex-wrap items-start justify-between gap-4 sm:mt-6 sm:items-center">
          <div className="min-w-0">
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
                className="mt-2 font-display text-xl font-light text-cream sm:text-3xl">
                
                {story.title}
              </motion.h2>
            </AnimatePresence>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              aria-label={playing ? 'Pause story' : 'Play story'}
              className="border border-cream/25 p-2.5 text-cream transition hover:border-gold hover:text-gold">
              
              {playing ? <PauseIcon className="h-4 w-4" /> : <PlayIcon className="h-4 w-4" />}
            </button>
            <button
              type="button"
              onClick={() => goToStory(storyIndex + 1)}
              className="flex items-center gap-2 border border-cream/25 px-3.5 py-2.5 text-[10px] uppercase tracking-widest2 text-cream transition hover:border-gold hover:text-gold sm:px-4">
              
              Skip Story
              <SkipForwardIcon className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <div className="mt-7 grid flex-1 items-center gap-8 sm:mt-10 lg:grid-cols-2 lg:gap-16">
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
                  <span className="h-px w-6 bg-gold/60 sm:w-8" aria-hidden="true" />
                  Photo {photoIndex + 1} / {photos.length}
                </span>
                <p className="mt-4 max-w-xl font-display text-xl font-light leading-snug text-cream xs:text-2xl sm:mt-6 sm:text-3xl lg:text-[2.4rem]">
                  {current.description || story.description}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="mt-7 flex flex-wrap items-center gap-2.5 sm:mt-10 sm:gap-3">
              <button
                type="button"
                onClick={previous}
                aria-label="Previous photo"
                className="border border-cream/25 p-3.5 text-cream transition hover:border-gold hover:text-gold">
                
                <ArrowLeftIcon className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={next}
                className="group flex flex-1 items-center justify-center gap-2 border border-gold bg-gold px-7 py-3.5 text-[11px] uppercase tracking-widest2 text-ink transition hover:bg-gold-light sm:flex-none">
                
                Next
                <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
              <button
                type="button"
                onClick={() => openQuote({ reason: 'promo', notes: `Inspired by: ${story.title}` })}
                className="w-full px-1 py-2 text-center text-[11px] uppercase tracking-widest2 text-mist transition hover:text-gold sm:w-auto sm:px-4 sm:py-3.5">
                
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
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.18}
                onDragEnd={onDragEnd}
                className="relative cursor-grab border border-cream/15 bg-coal/50 p-2.5 backdrop-blur-sm active:cursor-grabbing sm:p-3">
                
                <img
                  src={current.photo}
                  alt={current.description || story.title}
                  draggable={false}
                  className="aspect-[4/3] w-full select-none object-cover" />
                
                {/* Tap zones — tap the left or right of the photo to move through it */}
                <button
                  type="button"
                  aria-label="Previous photo"
                  onClick={previous}
                  className="absolute inset-y-3 left-3 w-1/3 lg:hidden" />
                
                <button
                  type="button"
                  aria-label="Next photo"
                  onClick={next}
                  className="absolute inset-y-3 right-3 w-1/3 lg:hidden" />
                
                <figcaption className="flex items-center justify-between gap-4 px-1.5 py-3 text-[11px] text-mist sm:px-2">
                  <span className="truncate">{story.title}</span>
                  <span className="shrink-0 text-gold">
                    {String(photoIndex + 1).padStart(2, '0')} /{' '}
                    {String(photos.length).padStart(2, '0')}
                  </span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>

            <motion.p
              animate={{ opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              className="mt-3 flex items-center justify-center gap-2 text-[10px] uppercase tracking-widest2 text-mist lg:hidden">
              
              <HandIcon className="h-3 w-3 text-gold" />
              Swipe or tap the photo
            </motion.p>
          </div>
        </div>

        <div className="mt-10 border-t border-cream/10 pt-5 sm:mt-12 sm:pt-6">
          <span className="text-[10px] uppercase tracking-widest2 text-mist">Jump to a story</span>
          <div
            ref={railRef}
            className="no-scrollbar -mx-4 mt-4 flex gap-3 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0">
            
            {stories.map((item, i) =>
            <motion.button
              key={item.id}
              type="button"
              whileTap={{ scale: 0.96 }}
              onClick={() => goToStory(i)}
              aria-current={i === storyIndex}
              className={`group relative h-16 w-28 shrink-0 overflow-hidden border transition ${
              i === storyIndex ? 'border-gold' : 'border-cream/20 hover:border-cream/50'}`
              }>
              
                <img
                src={item.photos[0]?.photo}
                alt={item.title}
                draggable={false}
                className={`h-full w-full select-none object-cover transition duration-500 ${
                i === storyIndex ? 'opacity-100' : 'opacity-55 group-hover:opacity-85'}`
                } />
              
                <span className="absolute inset-x-0 bottom-0 truncate bg-ink/80 px-2 py-1 text-left text-[9px] uppercase tracking-wide text-cream">
                  {item.title}
                </span>
              </motion.button>
            )}
          </div>
        </div>
      </div>
    </section>);

}