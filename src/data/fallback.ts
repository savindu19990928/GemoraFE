import type { Category, Product, Story } from '../types';
import { IMAGES, LOGO_IMAGE, PRODUCT_IMAGES } from './site';

/**
 * Local content used when the live Zevora Custom API cannot be reached
 * (e.g. offline preview or cross-origin restrictions). The shape matches
 * the documented API responses exactly.
 */
export const FALLBACK_CATEGORIES: Category[] = [
{ id: 1, name: 'T-Shirts', description: 'Premium combed-cotton tees for promotions, teams and events.' },
{ id: 2, name: 'Polo Shirts', description: 'Collared pique polos for corporate and hospitality teams.' },
{ id: 3, name: 'Sports Jerseys', description: 'Breathable sublimated kits for clubs and tournaments.' },
{ id: 4, name: 'Hoodies & Sweatshirts', description: 'Fleece-backed layers for merch drops and cool climates.' },
{ id: 5, name: 'Staff Uniforms', description: 'Hard-wearing uniforms built for daily service environments.' },
{ id: 6, name: 'Caps & Accessories', description: 'Caps, tote bags and wristbands to complete a campaign.' }];


const cat = (id: number) => FALLBACK_CATEGORIES.find((c) => c.id === id) as Category;

/** One studio shot per category, so no tile ever falls back to the bare crest. */
const CATEGORY_SHOT: Record<number, string> = {
  1: PRODUCT_IMAGES.tee,
  2: PRODUCT_IMAGES.polo,
  3: PRODUCT_IMAGES.jersey,
  4: PRODUCT_IMAGES.hoodie,
  5: PRODUCT_IMAGES.workwear,
  6: PRODUCT_IMAGES.cap
};

const shot = (id: number) => CATEGORY_SHOT[id] ?? LOGO_IMAGE;

export const FALLBACK_PRODUCTS: Product[] = [
{ id: 1, name: 'Classic Crew Neck Tee — 180 GSM', category: cat(1), description: 'Combed cotton crew neck with reinforced shoulder taping. The everyday workhorse for promotional runs.', price: '1250.00', image: shot(1) },
{ id: 2, name: 'Heavyweight Boxy Tee — 240 GSM', category: cat(1), description: 'Structured heavyweight cotton with a boxy drop-shoulder fit for premium merch drops.', price: '1890.00', image: shot(1) },
{ id: 3, name: 'Performance Dri-Fit Tee', category: cat(1), description: 'Moisture-wicking micro-mesh knit for marathons, gyms and outdoor activations.', price: '1650.00', image: shot(1) },
{ id: 4, name: 'Long Sleeve Cotton Tee', category: cat(1), description: 'Full-sleeve combed cotton with sleeve-print area for sponsor placements.', price: '1750.00', image: shot(1) },
{ id: 5, name: 'Corporate Pique Polo', category: cat(2), description: 'Classic three-button pique polo with rib collar and embroidered chest logo.', price: '2250.00', image: shot(2) },
{ id: 6, name: 'Performance Stretch Polo', category: cat(2), description: 'Four-way stretch polo that holds its shape through long shifts and travel days.', price: '2650.00', image: shot(2) },
{ id: 7, name: 'Contrast Panel Polo', category: cat(2), description: 'Two-tone polo with contrast collar and side panels for standout team identity.', price: '2790.00', image: shot(2) },
{ id: 8, name: 'Sublimated Team Jersey', category: cat(3), description: 'Full-sublimation jersey with names, numbers and sponsor zones printed edge to edge.', price: '2950.00', image: shot(3) },
{ id: 9, name: 'Sleeveless Basketball Kit', category: cat(3), description: 'Jersey and shorts set in breathable interlock mesh with taped armholes.', price: '3850.00', image: shot(3) },
{ id: 10, name: 'Cricket Club Jersey', category: cat(3), description: 'Collared cricket jersey with UV-resistant print and quick-dry finish.', price: '3250.00', image: shot(3) },
{ id: 11, name: 'Pullover Hoodie — 320 GSM', category: cat(4), description: 'Brushed fleece hoodie with double-layer hood and kangaroo pocket.', price: '4250.00', image: shot(4) },
{ id: 12, name: 'Zip-Through Hoodie', category: cat(4), description: 'Metal-zip hoodie with embroidered chest crest and ribbed cuffs.', price: '4750.00', image: shot(4) },
{ id: 13, name: 'Crew Neck Sweatshirt', category: cat(4), description: 'Loop-back cotton sweatshirt with a clean front for large-format prints.', price: '3650.00', image: shot(4) },
{ id: 14, name: 'Hospitality Service Shirt', category: cat(5), description: 'Wrinkle-resistant poplin service shirt with department colour coding.', price: '3150.00', image: shot(5) },
{ id: 15, name: 'Industrial Work Tee', category: cat(5), description: 'Abrasion-resistant knit with reinforced seams for workshop environments.', price: '1950.00', image: shot(5) },
{ id: 16, name: 'Chef & Kitchen Jacket', category: cat(5), description: 'Breathable double-breasted jacket with heat-resistant stitching.', price: '4450.00', image: shot(5) },
{ id: 17, name: 'Structured Six-Panel Cap', category: cat(6), description: 'Cotton twill cap with embroidered front panel and adjustable strap.', price: '1450.00', image: shot(6) },
{ id: 18, name: 'Canvas Tote Bag', category: cat(6), description: 'Heavy canvas tote with long handles — a favourite conference giveaway.', price: '1150.00', image: shot(6) }];


export const FALLBACK_STORIES: Story[] = [
{
  id: 1,
  title: 'Corporate Rollout — Lanka Logistics',
  story_order: 1,
  description: '480 embroidered polos delivered across nine branches in eleven days.',
  photos: [
  { id: 1, photo: IMAGES.storyCorporate, description: 'Nine branches, one identity — 480 polos delivered in a single coordinated rollout.', order_number: 1 },
  { id: 2, photo: IMAGES.production, description: 'Every collar stitched on high-precision Japanese machines for a consistent finish.', order_number: 2 },
  { id: 3, photo: IMAGES.printing, description: 'Chest crests matched to the exact brand Pantone before the first garment was cut.', order_number: 3 },
  { id: 4, photo: IMAGES.storyPacking, description: 'Sorted by branch and size, then packed for scheduled islandwide dispatch.', order_number: 4 }]

},
{
  id: 2,
  title: 'Campus Batch Tees — University of Colombo',
  story_order: 2,
  description: '1,200 batch tees for an entire graduating intake.',
  photos: [
  { id: 5, photo: IMAGES.storySchool, description: '1,200 batch tees for a graduating intake — printed, packed and delivered in ten days.', order_number: 1 },
  { id: 6, photo: IMAGES.yarn, description: 'Premium combed cotton yarn selected so the tees survive years of washing.', order_number: 2 },
  { id: 7, photo: IMAGES.printing, description: 'Wash-tested screen prints using Italian inks that hold their colour.', order_number: 3 }]

},
{
  id: 3,
  title: 'Tournament Kits — Metro Sports Club',
  story_order: 3,
  description: 'Home and away sublimated kits for four squads.',
  photos: [
  { id: 8, photo: IMAGES.storySports, description: 'Home and away kits for four squads, numbered and named per player.', order_number: 1 },
  { id: 9, photo: IMAGES.production, description: 'Panel-cut and stitched for movement, with taped seams at every stress point.', order_number: 2 },
  { id: 10, photo: IMAGES.storyPacking, description: 'Delivered court-side the morning before the opening fixture.', order_number: 3 }]

},
{
  id: 4,
  title: 'Event Crew — Colombo Tech Summit',
  story_order: 4,
  description: '300 crew tees produced in five working days.',
  photos: [
  { id: 11, photo: IMAGES.storyEvent, description: '300 crew tees in five working days — from brief to backstage.', order_number: 1 },
  { id: 12, photo: IMAGES.printing, description: 'Reflective accents added so the crew stayed visible through night build-up.', order_number: 2 },
  { id: 13, photo: IMAGES.storyPacking, description: 'Folded, bagged by size and handed over the night before doors opened.', order_number: 3 }]

}];