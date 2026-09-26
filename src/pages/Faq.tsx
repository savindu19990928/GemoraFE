import React from 'react';
import { SeoHead } from '../components/SeoHead';
import { PageHero } from '../components/PageHero';
import { FaqAccordion } from '../components/FaqAccordion';
import { CtaBanner } from '../components/CtaBanner';
import { HowItWorks } from '../components/home/HowItWorks';

export function Faq() {
  return (
    <main>
      <SeoHead
        title="Frequently Asked Questions | Custom Apparel | Zevora Custom"
        description="Find answers to common questions about minimum order quantities, delivery timelines across Sri Lanka, print methods, custom designs, and pricing at Zevora Custom."
        canonicalPath="/faq"
        keywords="custom t-shirt FAQ, apparel minimum orders sri lanka, delivery timelines, t-shirt printing questions"
      />
      <PageHero
        eyebrow="FAQ"
        title="Frequently asked questions"
        description="Minimum quantities, production times, artwork formats, delivery and printing methods — the answers our clients ask for most often." />
      
      <section className="bg-ink py-16 lg:py-24">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <FaqAccordion />
        </div>
      </section>
      <HowItWorks />
      <CtaBanner />
    </main>);

}