import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { SeoHead } from '../components/SeoHead';
import { Hero } from '../components/home/Hero';
import { TrustMarquee } from '../components/home/TrustMarquee';
import { ServicesPreview } from '../components/home/ServicesPreview';
import { ProductShowcase } from '../components/home/ProductShowcase';
import { CategoryStrip } from '../components/home/CategoryStrip';
import { BrandIntro } from '../components/home/BrandIntro';
import { WhyChooseUs } from '../components/home/WhyChooseUs';
import { HowItWorks } from '../components/home/HowItWorks';
import { StoriesTeaser } from '../components/home/StoriesTeaser';
import { Testimonials } from '../components/home/Testimonials';
import { SectionHeading } from '../components/SectionHeading';
import { FaqAccordion } from '../components/FaqAccordion';
import { CtaBanner } from '../components/CtaBanner';
import { FAQS } from '../data/site';
import { clearSiteCache } from '../utils/cache';

const homeFaqSchema = {
  '@type': 'FAQPage',
  mainEntity: FAQS.slice(0, 5).map((faq) => ({
    '@type': 'Question',
    name: faq.q,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.a
    }
  }))
};

export function Home() {
  useEffect(() => {
    clearSiteCache();
  }, []);

  return (
    <main>
      <SeoHead
        title="Zevora Custom | Custom T-Shirts & Branded Apparel in Sri Lanka"
        description="From Local Impact to Global Reach — Sri Lanka's premier custom t-shirt and apparel manufacturer. Combed cotton t-shirts, corporate pique polos, sports jerseys, hoodies, and uniform printing with Italian inks & embroidery. Islandwide delivery and export."
        canonicalPath="/"
        keywords="custom t-shirts sri lanka, t shirt printing wadduwa, t shirt printing colombo, branded apparel sri lanka, corporate polo shirts sri lanka, custom hoodies sri lanka, sports jerseys sri lanka, uniform manufacturers sri lanka, screen printing sri lanka, zevora custom"
        jsonLd={homeFaqSchema}
      />
      <Hero />
      <TrustMarquee />
      <ServicesPreview />
      <ProductShowcase />
      <BrandIntro />
      <CategoryStrip />
      <WhyChooseUs />
      <HowItWorks />
      <StoriesTeaser />
      <Testimonials />

      <section className="bg-ink py-20 lg:py-28" aria-labelledby="home-faq-heading">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <SectionHeading
                eyebrow="FAQ"
                title={<span id="home-faq-heading">Questions we hear most</span>}
                description="Everything about minimums, timelines, artwork and delivery — answered before you ask." />
              
              <Link
                to="/faq"
                className="mt-8 inline-block text-[11px] uppercase tracking-widest2 text-gold transition hover:text-gold-light">
                
                See all questions
              </Link>
            </div>
            <div className="lg:col-span-8">
              <FaqAccordion limit={5} />
            </div>
          </div>
        </div>
      </section>

      <CtaBanner />
    </main>);

}