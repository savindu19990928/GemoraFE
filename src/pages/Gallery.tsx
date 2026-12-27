import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ImageIcon, RefreshCwIcon } from 'lucide-react';
import { StoryViewer } from '../components/gallery/StoryViewer';
import { MobileGallery } from '../components/gallery/MobileGallery';
import { SectionHeading } from '../components/SectionHeading';
import { BrandLoader } from '../components/BrandLoader';
import { CtaBanner } from '../components/CtaBanner';
import { SeoHead } from '../components/SeoHead';
import { useApiResource } from '../hooks/useApiResource';
import { fetchStories } from '../utils/api';

export function Gallery() {
  const [params] = useSearchParams();
  const { data, loading, error, reload } = useApiResource(fetchStories, []);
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
        <BrandLoader size="lg" label="Loading stories" />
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
            New production stories are published here regularly. Please check back shortly.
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
      <SeoHead
        title="Production Gallery & Client Works | Zevora Custom Sri Lanka"
        description="See real client productions from Zevora Custom: corporate polo orders, event marathon t-shirts, school batch apparel, and sports team jerseys manufactured in Wadduwa, Sri Lanka."
        canonicalPath="/gallery"
        keywords="custom t-shirt gallery, client apparel projects sri lanka, polo shirt printing examples, zevora work"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Gallery', path: '/gallery' }
        ]}
        jsonLd={{
          '@type': 'CollectionPage',
          name: 'Zevora Custom Production Gallery',
          url: 'https://zevoracustom.lk/gallery',
          about: { '@id': 'https://zevoracustom.lk/#organization' }
        }}
      />
      {/* Touch screens get a purpose-built swipe carousel; desktop keeps the story viewer */}
      <div className="lg:hidden">
        <MobileGallery stories={stories} initialStoryIndex={initialIndex} />
      </div>

      <div className="hidden lg:block">
        <StoryViewer stories={stories} initialStoryIndex={initialIndex} />

        <section className="bg-ink py-20 lg:py-28" aria-labelledby="all-stories-heading">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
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
      </div>

      <CtaBanner
        title="Want your team in the next story?"
        description="Send us your brief and we will quote the garments, printing and timeline — then produce something worth photographing." />
      
    </main>);

}