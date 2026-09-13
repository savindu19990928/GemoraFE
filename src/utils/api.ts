import type { Category, ContactPayload, ContactRecord, Product, Story } from '../types';
import { FALLBACK_CATEGORIES, FALLBACK_PRODUCTS, FALLBACK_STORIES } from '../data/fallback';
import { LOGO_IMAGE } from '../data/site';

export const API_BASE = 'https://admin.zevoracustom.lk/api';

const TIMEOUT_MS = 9000;

/** The stories endpoint publishes at most ten photos per story. */
const MAX_STORY_PHOTOS = 10;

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
      cache: 'no-store',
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

/** `GET /products/` — optionally scoped with the documented `category` query. */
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
      photos: [...(story.photos || [])].
      filter((photo) => Boolean(photo?.photo)).
      sort((a, b) => a.order_number - b.order_number).
      slice(0, MAX_STORY_PHOTOS)
    })).
    filter((story) => story.photos.length > 0);
    if (!sorted.length) throw new Error('No story photos');
    return { data: sorted, live: true };
  } catch {
    return { data: FALLBACK_STORIES, live: false };
  }
}

/**
 * The API stores mobile numbers in plain international digits (94710000000),
 * so whatever shape the visitor typed is normalised before it is posted.
 */
export function normaliseMobile(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (digits.startsWith('94')) return digits;
  if (digits.startsWith('0')) return `94${digits.slice(1)}`;
  return digits;
}

/** `POST /contact/` — the single write endpoint behind both request forms. */
export async function submitContact(payload: ContactPayload): Promise<ContactRecord | null> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  const body: ContactPayload = {
    customer_name: payload.customer_name.trim(),
    reason: payload.reason,
    email: payload.email.trim(),
    mobile_number: normaliseMobile(payload.mobile_number)
  };
  const company = payload.company_name?.trim();
  if (company) body.company_name = company;

  try {
    const res = await fetch(`${API_BASE}/contact/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(body),
      signal: controller.signal
    });
    if (!res.ok) throw new Error(`Submission failed with status ${res.status}`);
    try {
      return (await res.json()) as ContactRecord;
    } catch {
      return null;
    }
  } finally {
    clearTimeout(timer);
  }
}

/** Every product tile falls back to the brand crest when the API has no photo. */
export function productImage(product: Product): string {
  return product.image && product.image.trim().length > 0 ? product.image : LOGO_IMAGE;
}