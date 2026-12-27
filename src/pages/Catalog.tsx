import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRightIcon,
  LayoutGridIcon,
  ListIcon,
  SearchIcon,
  SlidersHorizontalIcon,
  XIcon } from
'lucide-react';
import { PageHero } from '../components/PageHero';
import { BrandLoader } from '../components/BrandLoader';
import { ProductCard } from '../components/catalog/ProductCard';
import { ProductQuickView } from '../components/catalog/ProductQuickView';
import { CtaBanner } from '../components/CtaBanner';
import { useApiResource } from '../hooks/useApiResource';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { fetchCategories, fetchProducts } from '../utils/api';
import { Stagger, StaggerItem } from '../components/motion/Stagger';
import { SeoHead } from '../components/SeoHead';
import { useQuote } from '../contexts/QuoteContext';
import { EASE_SILK } from '../utils/motion';
import type { Product } from '../types';

type SortKey = 'featured' | 'name-asc' | 'name-desc';

const SORTS: {value: SortKey;label: string;}[] = [
{ value: 'featured', label: 'Featured' },
{ value: 'name-asc', label: 'Name A–Z' },
{ value: 'name-desc', label: 'Name Z–A' }];


interface CategoryChipProps {
  label: string;
  active: boolean;
  onSelect: () => void;
}

/**
 * A gold pill slides between chips as the category changes — on a phone this
 * row is the primary filter control, so the selection should be felt moving.
 */
function CategoryChip({ label, active, onSelect }: CategoryChipProps) {
  return (
    <StaggerItem motionType="pop" className="shrink-0">
      <motion.button
        whileTap={{ scale: 0.94 }}
        transition={{ duration: 0.14, ease: 'easeOut' }}
        type="button"
        onClick={onSelect}
        aria-pressed={active}
        className={`relative min-h-[44px] overflow-hidden border px-4 py-2.5 text-[11px] uppercase tracking-[0.14em] transition-colors duration-200 ${
        active ? 'border-gold' : 'border-steel'}`
        }>
        
        {active &&
        <motion.span
          layoutId="catalog-chip"
          transition={{ duration: 0.35, ease: EASE_SILK }}
          className="absolute inset-0 bg-gold"
          aria-hidden="true" />

        }
        <span className={`relative ${active ? 'text-ink' : 'text-mist'}`}>{label}</span>
      </motion.button>
    </StaggerItem>);

}

export function Catalog() {
  const [params, setParams] = useSearchParams();
  const activeCategory = params.get('category') ? Number(params.get('category')) : null;
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState<SortKey>('featured');
  const [view, setView] = useState<'grid' | 'list'>('grid');
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [quickView, setQuickView] = useState<Product | null>(null);
  const { openQuote } = useQuote();

  /* Below 640px the grid collapses to a single column, so it is identical to the
     list — the switch has nothing to switch between and is removed entirely. */
  const canSwitchView = useMediaQuery('(min-width: 640px)');
  const effectiveView = canSwitchView ? view : 'grid';

  const categoriesState = useApiResource(fetchCategories, []);
  const productsState = useApiResource(() => fetchProducts(null), []);

  const categories = categoriesState.data ?? [];
  const products = productsState.data ?? [];
  const loading = categoriesState.loading || productsState.loading;

  const counts = useMemo(() => {
    const map = new Map<number, number>();
    products.forEach((p) => {
      const id = p.category?.id;
      if (typeof id === 'number') map.set(id, (map.get(id) ?? 0) + 1);
    });
    return map;
  }, [products]);

  const visible = useMemo(() => {
    const term = search.trim().toLowerCase();
    let list = products.filter((p) => {
      const matchesCategory = activeCategory ? p.category?.id === activeCategory : true;
      const matchesSearch = term ?
      `${p.name} ${p.description} ${p.category?.name ?? ''}`.toLowerCase().includes(term) :
      true;
      return matchesCategory && matchesSearch;
    });
    if (sort === 'name-asc') list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    if (sort === 'name-desc') list = [...list].sort((a, b) => b.name.localeCompare(a.name));
    return list;
  }, [products, activeCategory, search, sort]);

  const setCategory = (id: number | null) => {
    const next = new URLSearchParams(params);
    if (id) next.set('category', String(id));else
    next.delete('category');
    setParams(next, { replace: true });
    setFiltersOpen(false);
  };

  const activeCategoryName =
  categories.find((c) => c.id === activeCategory)?.name ?? 'All categories';

  const filterPanel =
  <div className="space-y-8">
      <div>
        <h2 className="mb-4 text-[11px] uppercase tracking-widest2 text-gold">Categories</h2>
        <ul className="space-y-1">
          <li>
            <button
            type="button"
            onClick={() => setCategory(null)}
            className={`flex w-full items-center justify-between border-l-2 py-2.5 pl-4 pr-2 text-left text-[13px] transition ${
            activeCategory === null ?
            'border-gold bg-graphite text-gold' :
            'border-transparent text-mist hover:border-steel hover:text-cream'}`
            }>
            
              All Products
              <span className="text-[11px] text-mist">{products.length}</span>
            </button>
          </li>
          {categories.map((category) =>
        <li key={category.id}>
              <button
            type="button"
            onClick={() => setCategory(category.id)}
            className={`flex w-full items-center justify-between border-l-2 py-2.5 pl-4 pr-2 text-left text-[13px] transition ${
            activeCategory === category.id ?
            'border-gold bg-graphite text-gold' :
            'border-transparent text-mist hover:border-steel hover:text-cream'}`
            }>
            
                <span className="pr-3">{category.name}</span>
                <span className="text-[11px] text-mist">{counts.get(category.id) ?? 0}</span>
              </button>
            </li>
        )}
        </ul>
      </div>

      <div className="border border-steel bg-coal p-6">
        <h2 className="text-[11px] uppercase tracking-widest2 text-gold">Ordering essentials</h2>
        <dl className="mt-4 space-y-3 text-[12px]">
          {[
        ['Pricing', 'Quoted per order — not published'],
        ['Minimum order', '25 pcs per design'],
        ['Sizes', 'XS – 5XL'],
        ['Lead time', '7 – 10 working days'],
        ['Printing', 'Screen · DTF · Sublimation · Embroidery'],
        ['Delivery', 'Islandwide + export']].
        map(([label, value]) =>
        <div key={label}>
              <dt className="text-mist">{label}</dt>
              <dd className="mt-0.5 text-cream/85">{value}</dd>
            </div>
        )}
        </dl>
        <button
        type="button"
        onClick={() => openQuote()}
        className="mt-6 w-full border border-gold px-4 py-3 text-[10px] uppercase tracking-widest2 text-gold transition hover:bg-gold hover:text-ink">
        
          Request for Quote
        </button>
      </div>
    </div>;


  return (
    <main>
      <SeoHead
        title="Apparel Catalog | Custom T-Shirts, Polos & Hoodies | Zevora Custom"
        description="Explore our full collection of custom apparel in Sri Lanka: premium combed cotton crew necks, corporate pique polos, sports team jerseys, hoodies, and uniforms."
        canonicalPath="/catalog"
        keywords="custom t-shirts catalog, polo shirts sri lanka, sports jerseys, hoodies sri lanka, bulk t-shirts sri lanka"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Catalog', path: '/catalog' }
        ]}
        jsonLd={{
          '@type': 'CollectionPage',
          name: 'Zevora Custom Apparel Catalog',
          url: 'https://zevoracustom.lk/catalog',
          about: { '@id': 'https://zevoracustom.lk/#organization' }
        }}
      />
      <PageHero
        eyebrow="Catalog"
        title="Our production range"
        description="Browse garments by category to see fabrics, sizes and print options. We do not publish prices — every order is quoted against your quantity, colours and artwork." />
      

      <section className="bg-ink py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          {/* grid-cols-1 + min-w-0 keeps the single mobile track locked to the
               container width. Without them the implicit track sizes to its
               content and every card is pushed wider than the screen. */}
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <aside className="hidden min-w-0 lg:col-span-3 lg:block">{filterPanel}</aside>

            <div className="min-w-0 lg:col-span-9">
              <div className="flex flex-col gap-4 border-b border-steel pb-6 lg:flex-row lg:items-center lg:justify-between">
                <div className="relative flex-1 lg:max-w-sm">
                  <SearchIcon className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-mist" />
                  <input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search garments…"
                    aria-label="Search products"
                    className="w-full border border-steel bg-coal py-3 pl-11 pr-10 text-sm text-cream outline-none transition placeholder:text-mist/60 focus:border-gold" />
                  
                  {search &&
                  <button
                    type="button"
                    onClick={() => setSearch('')}
                    aria-label="Clear search"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-mist transition hover:text-gold">
                    
                      <XIcon className="h-4 w-4" />
                    </button>
                  }
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setFiltersOpen(true)}
                    className="flex items-center gap-2 border border-steel px-4 py-3 text-[11px] uppercase tracking-widest2 text-cream transition hover:border-gold hover:text-gold lg:hidden">
                    
                    <SlidersHorizontalIcon className="h-3.5 w-3.5" />
                    Filters
                  </button>
                  <label className="sr-only" htmlFor="sort">
                    Sort products
                  </label>
                  <select
                    id="sort"
                    value={sort}
                    onChange={(e) => setSort(e.target.value as SortKey)}
                    className="border border-steel bg-coal px-4 py-3 text-[12px] text-cream outline-none transition focus:border-gold">
                    
                    {SORTS.map((option) =>
                    <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    )}
                  </select>
                  {canSwitchView &&
                  <div className="flex border border-steel">
                      <button
                      type="button"
                      onClick={() => setView('grid')}
                      aria-label="Grid view"
                      aria-pressed={view === 'grid'}
                      className={`p-3 transition-colors duration-200 ${
                      view === 'grid' ? 'bg-gold text-ink' : 'text-mist hover:text-gold'}`
                      }>
                      
                        <LayoutGridIcon className="h-4 w-4" />
                      </button>
                      <button
                      type="button"
                      onClick={() => setView('list')}
                      aria-label="List view"
                      aria-pressed={view === 'list'}
                      className={`p-3 transition-colors duration-200 ${
                      view === 'list' ? 'bg-gold text-ink' : 'text-mist hover:text-gold'}`
                      }>
                      
                        <ListIcon className="h-4 w-4" />
                      </button>
                    </div>
                  }
                </div>
              </div>

              {/* Fast category switching on small screens */}
              <Stagger
                step={0.045}
                className="no-scrollbar -mx-5 mt-5 flex gap-2 overflow-x-auto px-5 pb-1 lg:hidden">
                
                <CategoryChip
                  label="All"
                  active={activeCategory === null}
                  onSelect={() => setCategory(null)} />
                
                {categories.map((category) =>
                <CategoryChip
                  key={category.id}
                  label={category.name}
                  active={activeCategory === category.id}
                  onSelect={() => setCategory(category.id)} />

                )}
              </Stagger>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                <motion.p
                  key={`${activeCategoryName}-${visible.length}`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, ease: EASE_SILK }}
                  className="text-[12px] uppercase tracking-[0.14em] text-mist">
                  
                  {activeCategoryName} · {visible.length}{' '}
                  {visible.length === 1 ? 'style' : 'styles'}
                </motion.p>
                {(activeCategory || search) &&
                <button
                  type="button"
                  onClick={() => {
                    setCategory(null);
                    setSearch('');
                  }}
                  className="text-[11px] uppercase tracking-[0.14em] text-gold transition hover:text-gold-light">
                  
                    Clear filters
                  </button>
                }
              </div>

              {loading ?
              <div className="mt-8 flex min-h-[420px] items-center justify-center border border-steel bg-coal px-6 py-20">
                  <BrandLoader label="Loading catalog" />
                </div> :
              visible.length === 0 ?
              <div className="mt-12 border border-steel bg-coal px-8 py-16 text-center">
                  <h3 className="font-display text-2xl font-light text-cream">
                    No garments match that search
                  </h3>
                  <p className="mx-auto mt-3 max-w-md text-[13px] leading-relaxed text-mist">
                    Try a different keyword or category. We also produce made-to-spec styles that are
                    not listed — tell us what you need and we will source it.
                  </p>
                  <button
                  type="button"
                  onClick={() => openQuote({ reason: 'other' })}
                  className="mt-7 border border-gold px-7 py-3.5 text-[11px] uppercase tracking-widest2 text-gold transition hover:bg-gold hover:text-ink">
                  
                    Ask for a custom style
                  </button>
                </div> :

              <>
                  {/* No layout animation on the track: FLIP-scaling a grid
                     squashes its own children mid-transition, which is what
                     clipped cards on narrow screens. */}
                  <div
                  className={
                  effectiveView === 'grid' ?
                  'mt-8 grid w-full grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-5 xl:grid-cols-3' :
                  'mt-8 space-y-5'
                  }>
                  
                    <AnimatePresence>
                      {visible.map((product, i) =>
                    <ProductCard
                      key={product.id}
                      product={product}
                      index={i}
                      view={effectiveView}
                      onQuickView={setQuickView} />

                    )}
                    </AnimatePresence>
                  </div>

                  {/* One quote request for the whole catalog — never per product */}
                  <motion.aside
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
                  className="mt-10 flex flex-col gap-6 border border-gold/40 bg-coal px-6 py-8 sm:px-9 sm:py-10 lg:flex-row lg:items-center lg:justify-between">
                  
                    <div className="max-w-xl">
                      <span className="flex items-center gap-3 text-[10px] uppercase tracking-widest2 text-gold">
                        <span className="h-px w-8 bg-gold/60" aria-hidden="true" />
                        Pricing on request
                      </span>
                      <h2 className="mt-4 font-display text-2xl font-light leading-tight text-cream sm:text-3xl">
                        Prices are quoted, never listed
                      </h2>
                      <p className="mt-3 text-[13px] leading-relaxed text-mist sm:text-[14px]">
                        Rates depend on quantity, fabric, colours and print method. Send one request
                        with what you need and our team replies with a full quotation, usually within
                        one business day.
                      </p>
                    </div>
                    <motion.button
                    whileTap={{ scale: 0.97 }}
                    type="button"
                    onClick={() => openQuote()}
                    className="group flex w-full shrink-0 items-center justify-center gap-2 border border-gold bg-gold px-8 py-4 text-[11px] uppercase tracking-widest2 text-ink transition-colors duration-200 hover:bg-gold-light lg:w-auto">
                    
                      Request for Quote
                      <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-200 ease-out group-hover:translate-x-1" />
                    </motion.button>
                  </motion.aside>
                </>
              }
            </div>
          </div>
        </div>
      </section>

      <AnimatePresence>
        {filtersOpen &&
        <div className="fixed inset-0 z-[60] lg:hidden">
            <motion.button
            type="button"
            aria-label="Close filters"
            onClick={() => setFiltersOpen(false)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 cursor-default bg-black/80" />
          
            <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-y-0 left-0 w-[86%] max-w-sm overflow-y-auto border-r border-steel bg-ink p-6">
            
              <div className="mb-8 flex items-center justify-between">
                <h2 className="font-display text-xl font-light text-cream">Filters</h2>
                <button
                type="button"
                onClick={() => setFiltersOpen(false)}
                aria-label="Close filters"
                className="border border-steel p-2 text-mist transition hover:border-gold hover:text-gold">
                
                  <XIcon className="h-4 w-4" />
                </button>
              </div>
              {filterPanel}
            </motion.div>
          </div>
        }
      </AnimatePresence>

      <ProductQuickView product={quickView} onClose={() => setQuickView(null)} />

      <CtaBanner
        title="Found the styles you need?"
        description="Send us the garment, quantity, colours and sizes — we will reply with a full quotation including print options and lead time." />
      
    </main>);

}