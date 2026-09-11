export interface LegalSection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
}

export interface LegalDocument {
  slug: string;
  title: string;
  intro: string;
  updated: string;
  sections: LegalSection[];
}

export const PRIVACY_POLICY: LegalDocument = {
  slug: 'privacy-policy',
  title: 'Privacy Policy',
  updated: '1 August 2026',
  intro:
  'Avenor Apparel (Pvt) Ltd, the company that owns and manages the Zevora Custom brand, respects your privacy. This policy explains what information we collect when you request a quotation or contact us, how we use it, and the choices available to you.',
  sections: [
  {
    heading: '1. Information we collect',
    paragraphs: [
    'We only collect the information you choose to share with us through our quotation and contact forms, by email, by phone or over WhatsApp.'],

    bullets: [
    'Contact details: name, company or organisation name, email address and phone number.',
    'Order details: garment types, quantities, colours, sizes, deadlines and any notes you provide.',
    'Artwork and brand assets you upload or send for production purposes.',
    'Basic technical information such as browser type and pages visited, used only to keep the website working well.']

  },
  {
    heading: '2. How we use your information',
    bullets: [
    'To prepare and send your quotation and any revised pricing.',
    'To produce, inspect and deliver your order.',
    'To respond to inquiries and provide after-sales support.',
    'To keep records required for accounting and warranty purposes.',
    'To send occasional updates about our products, only where you have agreed to receive them.']

  },
  {
    heading: '3. Artwork and intellectual property',
    paragraphs: [
    'Logos, designs and artwork you send remain your property. We use them solely to produce your order and to prepare mock-ups for your approval. We will never sell your artwork or use it in our portfolio without your permission.']

  },
  {
    heading: '4. Sharing your information',
    paragraphs: [
    'We do not sell or rent your personal information. We share it only with the partners required to fulfil your order — for example courier and delivery services — and only to the extent necessary.']

  },
  {
    heading: '5. Data retention and security',
    paragraphs: [
    'Quotation and order records are retained for as long as needed to support your account and to meet legal and accounting obligations. We apply reasonable technical and organisational measures to protect the information we hold.']

  },
  {
    heading: '6. Your rights',
    paragraphs: [
    'You may request access to, correction of, or deletion of the personal information we hold about you, and you may withdraw consent for marketing messages at any time. Write to info@zevoracustom.lk and we will respond promptly.']

  },
  {
    heading: '7. Cookies',
    paragraphs: [
    'This website uses only the cookies required for basic functionality and anonymous traffic measurement. You can block cookies in your browser settings without losing access to the site.']

  },
  {
    heading: '8. Contact',
    paragraphs: [
    'Questions about this policy can be sent to info@zevoracustom.lk or posted to Avenor Apparel (Pvt) Ltd, No. 128, Nawala Road, Nugegoda, Colombo, Sri Lanka.']

  }]

};

export const RETURNS_POLICY: LegalDocument = {
  slug: 'returns-and-exchange',
  title: 'Returns & Exchange Policy',
  updated: '1 August 2026',
  intro:
  'Because every Zevora Custom order is custom manufactured to your specification, our returns policy is built around approval before production and quality assurance after it. Please read this policy before confirming your order.',
  sections: [
  {
    heading: '1. Custom-made goods',
    paragraphs: [
    'All garments are produced to order based on the artwork, colours, sizes and quantities you approve in writing. Custom-printed or embroidered items cannot be returned or exchanged for change-of-mind reasons.']

  },
  {
    heading: '2. Manufacturing faults',
    paragraphs: [
    'We inspect every garment before dispatch. If an item leaves our facility with a manufacturing fault, we will repair, replace or reproduce it at no cost to you.'],

    bullets: [
    'Report faults within 7 days of delivery.',
    'Send photographs of the affected garments along with your order reference.',
    'Faulty items must be unworn, unwashed and in their original packaging.',
    'Approved replacements are produced with priority scheduling.']

  },
  {
    heading: '3. What is not covered',
    bullets: [
    'Artwork, spelling or colour errors present in the design you approved.',
    'Sizing changes after the size breakdown has been approved.',
    'Damage caused by incorrect washing, ironing over prints, bleaching or normal wear.',
    'Slight colour variation between screen and fabric, or between production batches, within accepted industry tolerance.']

  },
  {
    heading: '4. Quantity variance',
    paragraphs: [
    'For very large runs, a variance of up to 2% in delivered quantity is standard practice in apparel manufacturing. Any shortfall is credited or reproduced at your preference.']

  },
  {
    heading: '5. Exchanges of blank stock',
    paragraphs: [
    'Unprinted blank garments in original condition may be exchanged for a different size or colour within 7 days of delivery, subject to stock availability. Return delivery costs are borne by the customer.']

  },
  {
    heading: '6. Cancellations',
    bullets: [
    'Before artwork approval: cancel at no cost.',
    'After approval but before cutting: deposit is refunded less any incurred setup or material costs.',
    'After production has begun: the order cannot be cancelled.']

  },
  {
    heading: '7. How to raise a claim',
    paragraphs: [
    'Email info@zevoracustom.lk or WhatsApp +94 71 000 0000 with your order reference, photographs and a short description. We acknowledge every claim within two business days.']

  }]

};

export const TERMS_OF_SERVICE: LegalDocument = {
  slug: 'terms-of-service',
  title: 'Terms of Service',
  updated: '1 August 2026',
  intro:
  'These terms govern the use of this website and the supply of custom apparel by Avenor Apparel (Pvt) Ltd, trading as Zevora Custom. By requesting a quotation or placing an order, you agree to them.',
  sections: [
  {
    heading: '1. Quotations',
    paragraphs: [
    'Prices displayed on this website are indicative single-unit references only and do not constitute an offer. Binding pricing is issued in a written quotation, valid for 14 days from the date of issue unless stated otherwise. Quotations may be revised if material costs, quantities, garment specification or artwork change.']

  },
  {
    heading: '2. Orders and approval',
    bullets: [
    'An order is confirmed once you approve the quotation, the digital mock-up and the size breakdown in writing.',
    'A deposit may be required before production begins for first-time or large orders.',
    'Production timelines start from the date of written approval and receipt of any required deposit.']

  },
  {
    heading: '3. Artwork responsibilities',
    paragraphs: [
    'You confirm that you own or are licensed to use all logos, trademarks and designs supplied to us. Zevora Custom is not liable for infringement claims arising from artwork provided by a customer. Final approval of spelling, layout and colour placement rests with you.']

  },
  {
    heading: '4. Payment',
    bullets: [
    'No payment is taken through this website; all invoicing is handled directly by our team.',
    'Accepted methods include bank transfer, cheque and approved corporate credit terms.',
    'Goods remain the property of Zevora Custom until payment is received in full.']

  },
  {
    heading: '5. Production tolerances',
    paragraphs: [
    'Minor variation in garment measurements, print placement and shade is inherent to apparel manufacturing and is accepted within standard industry tolerance.']

  },
  {
    heading: '6. Delivery and risk',
    paragraphs: [
    'Delivery dates are estimates given in good faith. Risk passes to you on delivery to the address you nominate, or on collection from our facility.']

  },
  {
    heading: '7. Limitation of liability',
    paragraphs: [
    'Our liability for any order is limited to the value of that order. We are not liable for indirect or consequential loss, including loss of profit or loss of opportunity arising from delayed delivery.']

  },
  {
    heading: '8. Website content',
    paragraphs: [
    'All text, imagery and branding on this website belong to Avenor Apparel (Pvt) Ltd and may not be reproduced without written permission. Portfolio imagery is published with client consent.']

  },
  {
    heading: '9. Governing law',
    paragraphs: [
    'These terms are governed by the laws of Sri Lanka, and disputes fall under the exclusive jurisdiction of the courts of Colombo.']

  }]

};

export const SHIPPING_POLICY: LegalDocument = {
  slug: 'shipping-and-delivery',
  title: 'Shipping & Delivery',
  updated: '1 August 2026',
  intro:
  'How and when your order reaches you, including islandwide delivery, staged dispatch for bulk orders and export shipping.',
  sections: [
  {
    heading: '1. Production lead times',
    bullets: [
    'Standard orders: 7 – 10 working days from written approval.',
    'Rush production: 3 – 5 working days, subject to capacity and a rush surcharge.',
    'Large or multi-style orders: scheduled in batches and confirmed in your quotation.']

  },
  {
    heading: '2. Islandwide delivery',
    paragraphs: [
    'We deliver to every district in Sri Lanka through trusted courier partners. Delivery typically takes 1 – 3 working days after dispatch, depending on location. Delivery charges are shown in your quotation.']

  },
  {
    heading: '3. Collection',
    paragraphs: [
    'Orders may be collected from our Nugegoda facility during business hours once we confirm they are ready. Please bring your order reference.']

  },
  {
    heading: '4. Staged dispatch',
    paragraphs: [
    'For bulk campaigns we can dispatch in agreed batches — for example by branch, region or event date — so that apparel arrives exactly when it is needed.']

  },
  {
    heading: '5. Export orders',
    paragraphs: [
    'Export shipping is arranged on request by air or sea freight. Duties, taxes and import clearance in the destination country are the responsibility of the customer.']

  },
  {
    heading: '6. Inspection on delivery',
    paragraphs: [
    'Please inspect your delivery on arrival and report any shortage or transit damage within 48 hours so that we can investigate with the courier.']

  }]

};

export const LEGAL_DOCUMENTS: LegalDocument[] = [
PRIVACY_POLICY,
RETURNS_POLICY,
TERMS_OF_SERVICE,
SHIPPING_POLICY];