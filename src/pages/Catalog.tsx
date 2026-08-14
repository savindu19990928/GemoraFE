import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  InfoIcon,
  LayoutGridIcon,
  ListIcon,
  SearchIcon,
  SlidersHorizontalIcon,
  XIcon } from
'lucide-react';
import { PageHero } from '../components/PageHero';
import { ProductCard } from '../components/catalog/ProductCard';
import { ProductQuickView } from '../components/catalog/ProductQuickView';
import { CtaBanner } from '../components/CtaBanner';
import { useApiResource } from '../hooks/useApiResource';
import { fetchCategories, fetchProducts } from '../utils/api';
import { useQuote } from '../contexts/QuoteContext';
import type { Product } from '../types';

type SortKey = 'featured' | 'name-asc' | 'price-asc' | 'price-desc';

const SORTS: {value: SortKey;label: string;}[] = [
{ value: 'featured', label: 'Featured' },
{ value: 'name-asc', label: 'Name A–Z' },
{ value: 'price-asc', label: 'Price: low to high' },
{ value: 'price-desc', label: 'Price: high to low' }];


export function Catalog() {
  const [params, setParams] = useSearchParams();
  const activeCategory = params.get('category') ? Number(params.get('category')) : null;
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState<SortKey>('featured');
  const [view, setView] = useState<'grid' | 'list'>('grid');
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [quickView, setQuickView] = useState<Product | null>(null);
  const { openQuote } = useQuote();

  const categoriesState = useApiResource(fetchCategories, []);
  const productsState = useApiResource(() => fetchProducts(null), []);

  const categories = categoriesState.data ?? [];
  const products = productsState.data ?? [];
  const loading = categoriesState.loading || productsState.loading;
  const offline = !categoriesState.loading && !productsState.loading && !productsState.live;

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
    if (sort === 'price-asc') list = [...list].sort((a, b) => Number(a.price) - Number(b.price));
    if (sort === 'price-desc') list = [...list].sort((a, b) => Number(b.price) - Number(a.price));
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
        
          Get a Quote
        </button>
      </div>
    </div>;


  return (
    <main>
      <PageHero
        eyebrow="Catalog"
        title="Our production range"
        description="Browse garments by category, then request a quotation with your colours, sizes and quantities. Prices shown are indicative single-unit rates — bulk pricing is always quoted." />
      

      <section className="bg-ink py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          {offline &&
          <div className="mb-8 flex items-start gap-3 border border-gold/40 bg-coal px-5 py-4">
              <InfoIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <p className="text-[12px] leading-relaxed text-mist">
                Showing our reference catalog — the live product feed could not be reached from this
                preview. Category and product data will populate automatically once the API responds.
              </p>
            </div>
          }

          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <aside className="hidden lg:col-span-3 lg:block">{filterPanel}</aside>

            <div className="lg:col-span-9">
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
                  <div className="flex border border-steel">
                    <button
                      type="button"
                      onClick={() => setView('grid')}
                      aria-label="Grid view"
                      aria-pressed={view === 'grid'}
                      className={`p-3 transition ${
                      view === 'grid' ? 'bg-gold text-ink' : 'text-mist hover:text-gold'}`
                      }>
                      
                      <LayoutGridIcon className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setView('list')}
                      aria-label="List view"
                      aria-pressed={view === 'list'}
                      className={`p-3 transition ${
                      view === 'list' ? 'bg-gold text-ink' : 'text-mist hover:text-gold'}`
                      }>
                      
                      <ListIcon className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Fast category switching on small screens */}
              <div className="-mx-5 mt-5 flex gap-2 overflow-x-auto px-5 pb-1 lg:hidden">
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  type="button"
                  onClick={() => setCategory(null)}
                  className={`shrink-0 border px-4 py-2.5 text-[11px] uppercase tracking-[0.14em] transition ${
                  activeCategory === null ?
                  'border-gold bg-gold text-ink' :
                  'border-steel text-mist'}`
                  }>
                  
                  All
                </motion.button>
                {categories.map((category) =>
                <motion.button
                  key={category.id}
                  whileTap={{ scale: 0.95 }}
                  type="button"
                  onClick={() => setCategory(category.id)}
                  className={`shrink-0 border px-4 py-2.5 text-[11px] uppercase tracking-[0.14em] transition ${
                  activeCategory === category.id ?
                  'border-gold bg-gold text-ink' :
                  'border-steel text-mist'}`
                  }>
                  
                    {category.name}
                  </motion.button>
                )}
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                <p className="text-[12px] uppercase tracking-[0.14em] text-mist">
                  {activeCategoryName} · {visible.length}{' '}
                  {visible.length === 1 ? 'style' : 'styles'}
                </p>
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
              <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                  {Array.from({ length: 6 }).map((_, i) =>
                <div key={i} className="h-[420px] animate-pulse border border-steel bg-coal" />
                )}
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

              <motion.div
                layout
                className={
                view === 'grid' ?
                'mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-3' :
                'mt-8 space-y-4'
                }>
                
                  <AnimatePresence mode="popLayout">
                    {visible.map((product, i) =>
                  <ProductCard
                    key={product.id}
                    product={product}
                    index={i}
                    view={view}
                    onQuickView={setQuickView}
                    onQuote={(p) => openQuote({ reason: 'promo', product: p.name })} />

                  )}
                  </AnimatePresence>
                </motion.div>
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