export const LOGO_IMAGE = "/ChatGPT_Image_Aug_11,_2026,_01_04_24_AM.png";


export const IMAGES = {
  hero: "/b97e1fe8-b48a-40d2-92d5-94d180ae77db.jpg",
  production: "/489e0b33-7c1b-4963-bcd9-9adfc4dead50.jpg",

  team: "/edb30462-beb1-42e1-b1c7-d63c7249bef0.jpg",
  printing: "/3ccbb8b6-8d0d-4769-834f-b420b6ca6ae6.jpg",

  yarn: "/0f95df2f-b793-4a56-b4fc-e564b23aa7ab.jpg",
  storyCorporate: "/0fed4b17-1774-49e6-9a98-492dcd2aae68.jpg",

  storySchool: "/6121e243-5066-48ed-a85e-0af5f8d886dc.jpg",

  storySports: "/54eb43c3-4f33-489d-9e4c-d628456828e3.jpg",

  storyEvent: "/34af5ed9-d4ac-480a-addc-48c95f50d9af.jpg",

  storyPacking: "/b370fa7f-7b35-42cd-bb39-3361a87abf2f.jpg"

};

/** Studio garment photography — one shot per production category. */
export const PRODUCT_IMAGES = {
  tee: "/a10c2527-37e4-4891-9b7d-2350b4fe2e49.jpg",
  polo: "/59d4e56f-40a0-464d-a961-b33692b675c4.jpg",
  hoodie: "/b27f6573-0578-4fd2-a21c-0f7ede5dc06e.jpg",

  jersey: "/8654156e-1b0a-40a3-84ab-0a1dd9249481.jpg",

  workwear: "/2d3c104f-1e28-4cef-b4c9-b0264ac7d6ab.jpg",

  cap: "/5535a795-c934-4031-9cbc-18c6e978e905.jpg"
};

export interface SignaturePiece {
  id: string;
  category: string;
  name: string;
  blurb: string;
  specs: string[];
  image: string;
  alt: string;
}

/**
 * The five pieces the sticky showcase walks a visitor through — the shortlist
 * most quotations start from, in the order we usually talk about them.
 */
export const SIGNATURE_PIECES: SignaturePiece[] = [
{
  id: 'crew-tee',
  category: 'T-Shirts',
  name: 'Classic Crew Neck Tee',
  blurb:
  'The garment nine out of ten campaigns are built on. Combed cotton, taped shoulders, a body that holds its shape past fifty washes.',
  specs: ['180 GSM combed cotton', 'Shoulder-to-shoulder taping', 'Screen or DTF print', 'XS – 5XL'],
  image: PRODUCT_IMAGES.tee,
  alt: 'A white combed-cotton crew neck t-shirt lit against a dark studio backdrop'
},
{
  id: 'pique-polo',
  category: 'Polo Shirts',
  name: 'Corporate Pique Polo',
  blurb:
  'A collar that still stands at 6pm. Rib-knit placket, reinforced side vents and an embroidered chest crest matched to your exact Pantone.',
  specs: ['220 GSM pique knit', 'Rib collar and cuffs', 'Embroidered chest crest', 'Colour-fast dyeing'],
  image: PRODUCT_IMAGES.polo,
  alt: 'A navy pique cotton polo shirt lit against a dark studio backdrop'
},
{
  id: 'team-jersey',
  category: 'Sports Jerseys',
  name: 'Sublimated Team Jersey',
  blurb:
  'Names, numbers and sponsor zones printed edge to edge into the fibre — nothing to crack, peel or lift mid-season.',
  specs: ['Full-dye sublimation', 'Interlock performance mesh', 'Taped armholes', 'Per-player numbering'],
  image: PRODUCT_IMAGES.jersey,
  alt: 'A black sleeveless performance sports jersey lit against a dark studio backdrop'
},
{
  id: 'pullover-hoodie',
  category: 'Hoodies',
  name: 'Pullover Hoodie — 320 GSM',
  blurb:
  'The merch drop piece. Brushed loop-back fleece, a double-layer hood that keeps its shape and a front panel wide enough for anything.',
  specs: ['320 GSM brushed fleece', 'Double-layer hood', 'Kangaroo pocket', 'Metal-tipped drawcords'],
  image: PRODUCT_IMAGES.hoodie,
  alt: 'A heather grey heavyweight fleece pullover hoodie lit against a dark studio backdrop'
},
{
  id: 'service-shirt',
  category: 'Staff Uniforms',
  name: 'Hospitality Service Shirt',
  blurb:
  'Built for a double shift. Wrinkle-resistant poplin, department colour coding and seams rated for industrial laundering.',
  specs: ['Wrinkle-resistant poplin', 'Department colour coding', 'Industrial-wash seams', 'Repeat-order sizing file'],
  image: PRODUCT_IMAGES.workwear,
  alt: 'A stone-beige structured work shirt lit against a dark studio backdrop'
}];


export const CONTACT = {
  phone: '+94 71 000 0000',
  phoneHref: 'tel:+94710000000',
  whatsapp: '+94 71 000 0000',
  whatsappHref: 'https://wa.me/94710000000',
  email: 'hello@gemoraapparel.lk',
  emailHref: 'mailto:hello@gemoraapparel.lk',
  addressLines: ['Gemora Apparel (Pvt) Ltd', 'No. 128, Nawala Road', 'Nugegoda, Colombo, Sri Lanka'],
  hours: ['Mon – Fri  ·  8.30 am – 6.00 pm', 'Saturday  ·  9.00 am – 2.00 pm', 'Sunday  ·  Closed'],
  mapEmbed:
  'https://www.google.com/maps?q=Nawala+Road,+Nugegoda,+Sri+Lanka&output=embed',
  mapLink: 'https://www.google.com/maps/search/?api=1&query=Nawala+Road+Nugegoda+Sri+Lanka'
};

export const SOCIALS = [
{ name: 'Facebook', href: 'https://facebook.com', handle: '/gemoraapparel' },
{ name: 'Instagram', href: 'https://instagram.com', handle: '@gemoraapparel' },
{ name: 'WhatsApp', href: CONTACT.whatsappHref, handle: 'Chat with us' },
{ name: 'LinkedIn', href: 'https://linkedin.com', handle: '/company/gemora' },
{ name: 'TikTok', href: 'https://tiktok.com', handle: '@gemoraapparel' }];


export interface Service {
  slug: string;
  title: string;
  summary: string;
  details: string[];
  icon: string;
}

export const SERVICES: Service[] = [
{
  slug: 'corporate',
  title: 'Corporate T-Shirts',
  summary:
  'Branded tees and polos that make your team instantly recognisable at work, expos and client sites.',
  details: [
  'Embroidered or printed chest logos',
  'Colour matched to your brand palette',
  'Size sets from XS to 5XL'],

  icon: 'briefcase'
},
{
  slug: 'events',
  title: 'Event T-Shirts',
  summary:
  'Fast-turnaround apparel for launches, marathons, conferences, concerts and campaign drives.',
  details: ['Rush production available', 'Front, back and sleeve printing', 'Volunteer & VIP variants'],
  icon: 'ticket'
},
{
  slug: 'education',
  title: 'School & University Tees',
  summary:
  'Batch tees, faculty shirts, house colours and society apparel produced to institutional standards.',
  details: ['Bulk pricing per batch', 'Durable wash-tested prints', 'Name & number personalisation'],
  icon: 'graduation'
},
{
  slug: 'sports',
  title: 'Sports Team Jerseys',
  summary:
  'Breathable performance jerseys with sublimated numbers, names and sponsor placements.',
  details: ['Moisture-wicking fabrics', 'Full sublimation printing', 'Home & away kit sets'],
  icon: 'trophy'
},
{
  slug: 'uniforms',
  title: 'Staff Uniforms',
  summary:
  'Hospitality, retail and industrial uniforms built for daily wear and repeated laundering.',
  details: ['Reinforced stitching', 'Department colour coding', 'Repeat-order stock holding'],
  icon: 'shirt'
},
{
  slug: 'printing',
  title: 'Custom Logo Printing',
  summary:
  'Screen, DTF, sublimation and embroidery — matched to your artwork, fabric and quantity.',
  details: ['Italian inks for colour retention', 'Free digital mock-ups', 'Pantone colour matching'],
  icon: 'palette'
},
{
  slug: 'bulk',
  title: 'Bulk Orders',
  summary:
  'High-volume production with staged deliveries, consistent quality and dedicated coordination.',
  details: ['Volume tier pricing', 'Scheduled batch delivery', 'Dedicated account manager'],
  icon: 'boxes'
}];


export const DIFFERENTIATORS = [
{
  title: 'Advanced Japanese Machinery',
  body: 'Our apparel is manufactured using high-precision Japanese sewing machines, ensuring superior stitching, consistency and durability.'
},
{
  title: 'Premium Cotton Yarn',
  body: 'We use the finest quality cotton yarn to create garments that are soft, comfortable and built to last.'
},
{
  title: 'Italian Printing Inks',
  body: 'Our premium Italian inks produce vibrant, sharp and long-lasting prints with excellent colour retention.'
},
{
  title: 'Superior Craftsmanship',
  body: 'Every garment is carefully produced and thoroughly inspected to meet the highest quality standards.'
},
{
  title: 'Reliable Delivery',
  body: 'We are committed to delivering every order on time, without compromising on quality.'
},
{
  title: 'Customer-First Service',
  body: 'From your first inquiry to final delivery, our team is dedicated to providing a smooth and professional experience.'
}];


export const WHY_CHOOSE_US = [
{ title: 'High-Quality Fabric', body: 'Combed premium cotton and performance blends that hold shape wash after wash.', icon: 'layers' },
{ title: 'Premium Printing', body: 'Italian inks and calibrated screens for prints that stay sharp and vivid.', icon: 'sparkles' },
{ title: 'Affordable Pricing', body: 'Direct-from-factory rates with transparent volume tiers and no hidden costs.', icon: 'tag' },
{ title: 'Fast Turnaround', body: 'Standard orders in 7–10 working days, with rush production when you need it.', icon: 'zap' },
{ title: 'Custom Designs', body: 'Free digital mock-ups and design guidance until the artwork is exactly right.', icon: 'pen' },
{ title: 'Bulk Order Support', body: 'Dedicated coordination, staged deliveries and stock holding for repeat orders.', icon: 'boxes' }];


export const HOW_IT_WORKS = [
{ step: '01', title: 'Contact Us', body: 'Send an inquiry through the quote form, WhatsApp or a quick phone call.' },
{ step: '02', title: 'Share Your Idea', body: 'Send artwork, a reference or just a rough concept — our team will shape it.' },
{ step: '03', title: 'We Prepare a Quotation', body: 'You receive fabric options, print methods, volume pricing and a timeline.' },
{ step: '04', title: 'Production Begins', body: 'Once the mock-up and quotation are approved, your order enters production.' },
{ step: '05', title: 'Delivery to You', body: 'Quality-inspected, neatly packed and delivered islandwide on schedule.' }];


export const FAQS = [
{
  q: 'What is the minimum order quantity?',
  a: 'Our standard minimum is 25 pieces per design for printed T-shirts. Embroidery and performance jerseys start at 15 pieces. For very large campaigns we offer tiered pricing that improves significantly above 250 pieces.'
},
{
  q: 'How long does production take?',
  a: 'Most orders are completed within 7–10 working days from artwork approval. Rush production can compress this to 3–5 working days depending on quantity and print method.'
},
{
  q: 'Can I provide my own design?',
  a: 'Absolutely. Send us your artwork in AI, PDF, PSD, SVG or high-resolution PNG. If you only have an idea or a sketch, our design team will prepare a digital mock-up for approval at no extra cost.'
},
{
  q: 'Do you deliver islandwide?',
  a: 'Yes. We deliver to every district in Sri Lanka through trusted courier partners, and offer scheduled batch delivery for large orders. Colombo-area orders can also be collected from our facility.'
},
{
  q: 'What printing methods do you use?',
  a: 'Screen printing for high volumes, DTF and DTG for detailed full-colour artwork, sublimation for performance jerseys, and embroidery for corporate and uniform work. We recommend the best method for your fabric, artwork and quantity.'
},
{
  q: 'Can I see a sample before the full order?',
  a: 'Yes. We can produce a pre-production sample for approval on bulk orders. Sample costs are adjusted against your final invoice once production is confirmed.'
}];


export const TESTIMONIALS = [
{
  quote:
  'Gemora produced 480 branded polos for our nationwide rollout and every single piece was consistent. The stitching quality genuinely surprised our operations team.',
  name: 'Dinesh Perera',
  role: 'Head of Operations, Lanka Logistics'
},
{
  quote:
  'We needed 300 event tees in six days. They delivered in five, with print quality better than what we had been paying more for elsewhere.',
  name: 'Sarah Fernando',
  role: 'Event Director, Colombo Tech Summit'
},
{
  quote:
  'Our batch tees have been through two years of washing and the prints still look new. That is why we come back to Gemora every intake.',
  name: 'Ashan Jayasuriya',
  role: 'Student Union President, University of Colombo'
},
{
  quote:
  'From the first WhatsApp message to delivery, everything was clear and professional. The quotation was detailed and there were no surprise costs.',
  name: 'Nimali Silva',
  role: 'Brand Manager, Ceylon Fresh Foods'
}];


export const STATS = [
{ value: '12+', label: 'Years in apparel' },
{ value: '1.4M', label: 'Garments produced' },
{ value: '900+', label: 'Brands & teams served' },
{ value: '7–10', label: 'Day standard turnaround' }];


export const TRUST_MARKS = [
'Corporate Apparel',
'Event Merchandise',
'School & University',
'Sports Kits',
'Staff Uniforms',
'Screen Printing',
'Embroidery',
'Sublimation',
'Bulk Production'];