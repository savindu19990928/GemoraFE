import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeftIcon, ArrowRightIcon, ArrowUpRightIcon } from 'lucide-react';
import type { Story } from '../../types';
import { useQuote } from '../../contexts/QuoteContext';
import { useDragScroll } from '../../hooks/useDragScroll';
import { smoothScrollTrackTo } from '../../utils/signals';

interface MobileGalleryProps {
  stories: Story[];
  initialStoryIndex?: number;
}

/**
 * Small-screen gallery. The desktop story viewer relies on a two-column split and
 * hover affordances that collapse badly on a phone, so touch gets a purpose-built
 * swipeable carousel instead: one story at a time, photos snapped edge to edge.
 */
export function MobileGallery({ stories, initialStoryIndex = 0 }: MobileGalleryProps) {
  const [storyIndex, setStoryIndex] = useState(initialStoryIndex);
  const [photoIndex, setPhotoIndex] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const pillsRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const { openQuote } = useQuote();

  // Every horizontal strip can be dragged, not just swiped
  useDragScroll(trackRef, { snapToPage: true });
  useDragScroll(pillsRef);
  useDragScroll(railRef);

  const story = stories[Math.min(storyIndex, stories.length - 1)];
  const photos = story?.photos ?? [];
  const photo = photos[Math.min(photoIndex, photos.length - 1)];

  useEffect(() => {
    setStoryIndex(initialStoryIndex);
  }, [initialStoryIndex]);

  const selectStory = useCallback((index: number) => {
    setStoryIndex(index);
    setPhotoIndex(0);
    trackRef.current?.scrollTo({ left: 0, behavior: 'auto' });
  }, []);

  const scrollToPhoto = useCallback((index: number) => {
    const track = trackRef.current;
    if (!track) return;
    smoothScrollTrackTo(track, index * track.clientWidth);
  }, []);

  const onScroll = () => {
    const track = trackRef.current;
    if (!track || track.clientWidth === 0) return;
    const next = Math.round(track.scrollLeft / track.clientWidth);
    setPhotoIndex((prev) => prev === next ? prev : next);
  };

  if (!story || !photo) return null;

  return (
    <section className="bg-ink pb-16 pt-24" aria-label="Gallery">
      <div className="px-5">
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
          className="flex items-center gap-3 text-[10px] uppercase tracking-widest2 text-gold">
          
          <span className="h-px w-7 bg-gold/60" aria-hidden="true" />
          Our Work
        </motion.span>
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.06, ease: [0.23, 1, 0.32, 1] }}
          className="mt-3 font-display text-[2.1rem] font-light leading-[1.1] text-cream xs:text-[2.4rem]">
          
          Every order, <span className="italic text-gold">photographed</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.12, ease: [0.23, 1, 0.32, 1] }}
          className="mt-3 text-[13px] leading-relaxed text-mist">
          
          Swipe through real production stories — fabric, printing, packing and delivery.
        </motion.p>
      </div>

      {/* Story picker */}
      <div
        ref={pillsRef}
        className="no-scrollbar mt-7 flex gap-2.5 overflow-x-auto px-5 pb-1"
        role="tablist"
        aria-label="Stories">
        
        {stories.map((item, i) => {
          const active = i === storyIndex;
          return (
            <motion.button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              whileTap={{ scale: 0.96 }}
              onClick={() => selectStory(i)}
              className={`relative shrink-0 border px-4 py-2.5 text-[10px] uppercase tracking-[0.16em] transition-colors duration-200 ${
              active ? 'border-gold text-ink' : 'border-steel text-mist'}`
              }>
              
              {active &&
              <motion.span
                layoutId="mobile-story-pill"
                transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
                className="absolute inset-0 bg-gold" />

              }
              <span className="relative">{item.title}</span>
            </motion.button>);

        })}
      </div>

      {/* Photo carousel */}
      <div className="relative mt-5">
        <div
          ref={trackRef}
          onScroll={onScroll}
          role="region"
          className="no-scrollbar flex snap-x snap-mandatory overflow-x-auto"
          aria-label={`${story.title} photos`}>
          
          {photos.map((item, i) =>
          <figure key={item.id} className="w-full shrink-0 snap-center px-5">
              <div className="relative overflow-hidden border border-steel bg-coal">
                <img
                src={item.photo}
                alt={item.description || story.title}
                loading={i <= 1 ? 'eager' : 'lazy'}
                draggable={false}
                className="aspect-[4/5] w-full select-none object-cover" />
              
                <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-2/5"
                style={{
                  background:
                  'linear-gradient(to top, rgba(7,8,10,0.95) 0%, rgba(7,8,10,0) 100%)'
                }} />
              
                <span className="absolute left-4 top-4 border border-gold/50 bg-ink/70 px-2.5 py-1 text-[10px] uppercase tracking-widest2 text-gold backdrop-blur-sm">
                  {String(i + 1).padStart(2, '0')} / {String(photos.length).padStart(2, '0')}
                </span>
              </div>
            </figure>
          )}
        </div>
      </div>

      {/* Caption for the photo currently in view */}
      <div className="px-5">
        <div className="min-h-[104px] pt-5">
          <AnimatePresence mode="wait">
            <motion.p
              key={`${story.id}-${photo.id}`}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
              className="font-display text-xl font-light leading-snug text-cream xs:text-2xl">
              
              {photo.description || story.description}
            </motion.p>
          </AnimatePresence>
        </div>

        {/* Progress dots */}
        <div className="mt-4 flex items-center gap-1.5" aria-hidden="true">
          {photos.map((item, i) =>
          <motion.span
            key={item.id}
            animate={{ width: i === photoIndex ? 28 : 10 }}
            transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
            className={`h-[3px] ${i === photoIndex ? 'bg-gold' : 'bg-cream/20'}`} />

          )}
        </div>

        <div className="mt-6 flex items-center gap-2.5">
          <motion.button
            whileTap={{ scale: 0.94 }}
            type="button"
            onClick={() => scrollToPhoto(Math.max(photoIndex - 1, 0))}
            disabled={photoIndex === 0}
            aria-label="Previous photo"
            className="border border-cream/25 p-3.5 text-cream transition-colors duration-200 disabled:opacity-35">
            
            <ArrowLeftIcon className="h-4 w-4" />
          </motion.button>
          <motion.button
            whileTap={{ scale: 0.97 }}
            type="button"
            onClick={() => {
              if (photoIndex < photos.length - 1) scrollToPhoto(photoIndex + 1);else
              selectStory((storyIndex + 1) % stories.length);
            }}
            className="flex flex-1 items-center justify-center gap-2 border border-gold bg-gold px-6 py-3.5 text-[11px] uppercase tracking-widest2 text-ink">
            
            {photoIndex < photos.length - 1 ? 'Next photo' : 'Next story'}
            <ArrowRightIcon className="h-3.5 w-3.5" />
          </motion.button>
        </div>

        <p className="mt-4 text-[12px] leading-relaxed text-mist">{story.description}</p>

        <motion.button
          whileTap={{ scale: 0.98 }}
          type="button"
          onClick={() => openQuote()}
          className="mt-7 flex w-full items-center justify-center gap-2 border border-cream/25 px-6 py-3.5 text-[11px] uppercase tracking-widest2 text-cream">
          
          Request for Quote
          <ArrowUpRightIcon className="h-4 w-4 text-gold" />
        </motion.button>
      </div>

      {/* Remaining stories as a peek-ahead rail */}
      <div className="mt-12 border-t border-steel pt-8">
        <span className="px-5 text-[10px] uppercase tracking-widest2 text-mist">More stories</span>
        <div ref={railRef} className="no-scrollbar mt-4 flex gap-3 overflow-x-auto px-5 pb-2">
          {stories.map((item, i) =>
          <motion.button
            key={item.id}
            type="button"
            whileTap={{ scale: 0.97 }}
            onClick={() => selectStory(i)}
            aria-current={i === storyIndex}
            className={`relative h-40 w-[62vw] max-w-[260px] shrink-0 overflow-hidden border text-left transition-colors duration-200 ${
            i === storyIndex ? 'border-gold' : 'border-steel'}`
            }>
            
              <img
              src={item.photos[0]?.photo}
              alt=""
              aria-hidden="true"
              loading="lazy"
              draggable={false}
              className="h-full w-full select-none object-cover opacity-70" />
            
              <span
              aria-hidden="true"
              className="absolute inset-0"
              style={{
                background:
                'linear-gradient(to top, rgba(7,8,10,0.95) 10%, rgba(7,8,10,0.1) 100%)'
              }} />
            
              <span className="absolute inset-x-0 bottom-0 p-4">
                <span className="block text-[9px] uppercase tracking-widest2 text-gold">
                  {item.photos.length} photos
                </span>
                <span className="mt-1.5 block font-display text-lg font-normal leading-tight text-cream">
                  {item.title}
                </span>
              </span>
            </motion.button>
          )}
        </div>
      </div>
    </section>);

}