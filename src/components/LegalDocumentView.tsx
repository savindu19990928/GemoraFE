import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckIcon } from 'lucide-react';
import { SeoHead } from './SeoHead';
import { PageHero } from './PageHero';
import { CtaBanner } from './CtaBanner';
import { LEGAL_DOCUMENTS, type LegalDocument } from '../data/legal';

export function LegalDocumentView({ document }: {document: LegalDocument;}) {
  const others = LEGAL_DOCUMENTS.filter((doc) => doc.slug !== document.slug);

  return (
    <main>
      <SeoHead
        title={`${document.title} | Zevora Custom`}
        description={document.intro}
        canonicalPath={`/${document.slug}`}
      />
      <PageHero eyebrow={document.title} title={document.title} description={document.intro}>
        <p className="text-[11px] uppercase tracking-[0.14em] text-gold">
          Last updated {document.updated}
        </p>
      </PageHero>

      <section className="bg-ink py-16 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
          <nav aria-label="On this page" className="lg:col-span-3">
            <div className="lg:sticky lg:top-28">
              <h2 className="text-[11px] uppercase tracking-widest2 text-gold">On this page</h2>
              <ul className="mt-5 space-y-2.5">
                {document.sections.map((section, i) =>
                <li key={section.heading}>
                    <a
                    href={`#section-${i}`}
                    className="block text-[12px] leading-snug text-mist transition hover:text-cream">
                    
                      {section.heading}
                    </a>
                  </li>
                )}
              </ul>
              <h2 className="mt-10 text-[11px] uppercase tracking-widest2 text-gold">
                Other policies
              </h2>
              <ul className="mt-5 space-y-2.5">
                {others.map((doc) =>
                <li key={doc.slug}>
                    <Link
                    to={`/${doc.slug}`}
                    className="block text-[12px] leading-snug text-mist transition hover:text-gold">
                    
                      {doc.title}
                    </Link>
                  </li>
                )}
              </ul>
            </div>
          </nav>

          <div className="lg:col-span-9">
            <div className="space-y-12">
              {document.sections.map((section, i) =>
              <motion.section
                key={section.heading}
                id={`section-${i}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-70px' }}
                transition={{ duration: 0.55 }}
                className="scroll-mt-28 border-b border-steel pb-12 last:border-0">
                
                  <h2 className="font-display text-2xl font-light text-cream sm:text-3xl">
                    {section.heading}
                  </h2>
                  {section.paragraphs?.map((paragraph) =>
                <p key={paragraph} className="mt-5 max-w-3xl text-[14px] leading-relaxed text-mist">
                      {paragraph}
                    </p>
                )}
                  {section.bullets &&
                <ul className="mt-6 space-y-3">
                      {section.bullets.map((bullet) =>
                  <li key={bullet} className="flex items-start gap-3 text-[14px] leading-relaxed text-mist">
                          <CheckIcon className="mt-1 h-3.5 w-3.5 shrink-0 text-gold" />
                          {bullet}
                        </li>
                  )}
                    </ul>
                }
                </motion.section>
              )}
            </div>
          </div>
        </div>
      </section>

      <CtaBanner
        title="Still need clarification?"
        description="Our team is happy to walk you through any part of these terms before you confirm an order." />
      
    </main>);

}