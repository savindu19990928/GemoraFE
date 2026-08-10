import type { Category, ContactPayload, Product, Story } from '../types';
import { FALLBACK_CATEGORIES, FALLBACK_PRODUCTS, FALLBACK_STORIES } from '../data/fallback';
import { LOGO_IMAGE } from '../data/site';

export const API_BASE = 'https://www.gemoraapparel.lk/api';

const TIMEOUT_MS = 9000;

export interface ApiResult<T> {
  data: T;
  live: boolean;
}

async function getJson<T>(path: string): Promise<T> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(`${API_BASE}${path}`, {
      headers: { Accept: 'application/json' },
      signal: controller.signal
    });
    if (!res.ok) throw new Error(`Request failed with status ${res.status}`);
    return (await res.json()) as T;
  } finally {
    clearTimeout(timer);
  }
}

function isNonEmptyArray(value: unknown): boolean {
  return Array.isArray(value) && value.length > 0;
}

export async function fetchCategories(): Promise<ApiResult<Category[]>> {
  try {
    const data = await getJson<Category[]>('/categories/');
    if (!isNonEmptyArray(data)) throw new Error('Empty categories response');
    return { data, live: true };
  } catch {
    return { data: FALLBACK_CATEGORIES, live: false };
  }
}

export async function fetchProducts(categoryId?: number | null): Promise<ApiResult<Product[]>> {
  const query = categoryId ? `?category=${categoryId}` : '';
  try {
    const data = await getJson<Product[]>(`/products/${query}`);
    if (!isNonEmptyArray(data)) throw new Error('Empty products response');
    return { data, live: true };
  } catch {
    const data = categoryId ?
    FALLBACK_PRODUCTS.filter((p) => p.category.id === categoryId) :
    FALLBACK_PRODUCTS;
    return { data, live: false };
  }
}

export async function fetchStories(): Promise<ApiResult<Story[]>> {
  try {
    const data = await getJson<Story[]>('/stories/');
    if (!isNonEmptyArray(data)) throw new Error('Empty stories response');
    const sorted = [...data].
    sort((a, b) => a.story_order - b.story_order).
    map((story) => ({
      ...story,
      photos: [...(story.photos || [])].sort((a, b) => a.order_number - b.order_number)
    })).
    filter((story) => story.photos.length > 0);
    if (!sorted.length) throw new Error('No story photos');
    return { data: sorted, live: true };
  } catch {
    return { data: FALLBACK_STORIES, live: false };
  }
}

export async function submitContact(payload: ContactPayload): Promise<void> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(`${API_BASE}/contact/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: controller.signal
    });
    if (!res.ok) throw new Error(`Submission failed with status ${res.status}`);
  } finally {
    clearTimeout(timer);
  }
}

/** Every product tile uses the Gemora crest unless the API supplies its own photo. */
export function productImage(product: Product): string {
  return product.image && product.image.trim().length > 0 ? product.image : LOGO_IMAGE;
}

export function formatPrice(price: string): string {
  const value = Number(price);
  if (!Number.isFinite(value)) return price;
  return `LKR ${value.toLocaleString('en-LK', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}