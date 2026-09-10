export interface Category {
  id: number;
  name: string;
  description: string;
}

export interface Product {
  id: number;
  name: string;
  category: Category;
  description: string;
  price: string;
  image: string | null;
}

export interface StoryPhoto {
  id: number;
  photo: string;
  description: string;
  order_number: number;
}

export interface Story {
  id: number;
  title: string;
  story_order: number;
  description: string;
  photos: StoryPhoto[];
}

export type QuoteReason = 'promo' | 'wholesale' | 'other';

export interface ContactPayload {
  customer_name: string;
  company_name?: string;
  reason: QuoteReason;
  email: string;
  mobile_number: string;
}

/** What `POST /contact/` returns on a 201. */
export interface ContactRecord extends ContactPayload {
  id: number;
  created_at: string;
}

export interface QuoteFormValues {
  customer_name: string;
  company_name: string;
  reason: QuoteReason;
  email: string;
  mobile_number: string;
  quantity: string;
  colors: string;
  sizes: string;
  artwork: string;
  notes: string;
}