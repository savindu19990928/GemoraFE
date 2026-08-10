import React from 'react';
import { PageHero } from '../components/PageHero';
import { FaqAccordion } from '../components/FaqAccordion';
import { CtaBanner } from '../components/CtaBanner';
import { HowItWorks } from '../components/home/HowItWorks';

export function Faq() {
  return (
    <main>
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