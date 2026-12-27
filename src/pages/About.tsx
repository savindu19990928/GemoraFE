import React from 'react';
import { motion } from 'framer-motion';
import { PageHero } from '../components/PageHero';
import { SectionHeading } from '../components/SectionHeading';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { CtaBanner } from '../components/CtaBanner';
import { SeoHead } from '../components/SeoHead';
import { Testimonials } from '../components/home/Testimonials';
import { DIFFERENTIATORS, IMAGES, STATS } from '../data/site';

const PHOTOS = [
{
  src: IMAGES.team,
  alt: 'The Zevora Custom production and client-service team standing together in front of the sewing lines',
  caption: 'Our production and client-service team'
},
{
  src: IMAGES.production,
  alt: 'An operator stitching navy cotton fabric on a computerised Japanese sewing machine with a digital control panel',
  caption: 'Japanese precision machinery on the sewing line'
},
{
  src: IMAGES.yarn,
  alt: 'Cones of premium cotton yarn feeding the tension sensors of a modern circular knitting machine',
  caption: 'Premium combed cotton yarn selection'
},
{
  src: IMAGES.printing,
  alt: 'A print technician pulling gold Italian ink across a screen onto a black cotton T-shirt',
  caption: 'Italian inks, calibrated screen by screen'
}];


export function About() {
  return (
    <main>
      <SeoHead
        title="About Us | Precision Apparel Manufacturing | Zevora Custom Sri Lanka"
        description="Learn about Zevora Custom and Avenor Apparel (PVT) LTD. From Local Impact to Global Reach — combining Japanese precision machinery, combed cotton yarn, and Italian inks in Wadduwa, Sri Lanka."
        canonicalPath="/about"
        keywords="about zevora custom, avenor apparel pvt ltd, apparel factory wadduwa, t-shirt manufacturer sri lanka"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'About Us', path: '/about' }
        ]}
        jsonLd={{
          '@type': 'AboutPage',
          name: 'About Zevora Custom',
          url: 'https://zevoracustom.lk/about',
          about: { '@id': 'https://zevoracustom.lk/#organization' }
        }}
      />
      <PageHero
        eyebrow="About Us"
        title="Craftsmanship, technology and service — in every garment"
        description="Zevora Custom — managed by Avenor Apparel (PVT) LTD — is a trusted promotional apparel partner producing premium custom T-shirts and branded clothing for organisations across Sri Lanka and beyond."
        image={IMAGES.team} />
      

      <section className="bg-ink py-20 lg:py-28" aria-labelledby="who-we-are-heading">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="Who We Are"
              title={<span id="who-we-are-heading">From concept to completion, under one roof</span>} />
            
            <div className="mt-7 space-y-5 text-[15px] leading-relaxed text-mist">
              <p>
                We are a trusted promotional apparel partner, specialising in premium custom T-shirts
                and branded clothing for businesses, schools, universities, sports teams, events and
                organisations. From concept to completion, we combine quality craftsmanship, modern
                printing technology and exceptional service to deliver apparel that represents your
                brand with confidence.
              </p>
              <p>
                Zevora Custom is owned and managed by{' '}
                <span className="text-cream">Avenor Apparel (PVT) LTD</span>, the Wadduwa-based
                apparel manufacturer behind our production floor. Because the brand and the factory
                answer to the same team, the person who quotes your order is the person who can
                account for how it is cut, printed and packed.
              </p>
              <p>
                Since every order is different, nothing is sold through a checkout. You brief us, we
                quote you properly, and production only begins once you are satisfied with the
                mock-up, the fabric and the price.
              </p>
            </div>

            <div className="mt-10 border border-gold/40 bg-coal p-8">
              <span className="text-[11px] uppercase tracking-widest2 text-gold">Our Mission</span>
              <p className="mt-4 font-display text-2xl font-light leading-relaxed text-cream">
                To empower brands and organisations with high-quality promotional apparel that creates
                lasting impressions. We are committed to delivering outstanding products, reliable
                service and innovative solutions that help our clients stand out.
              </p>
            </div>
          </div>

          <dl className="grid grid-cols-2 gap-px self-start border border-steel bg-steel lg:col-span-5">
            {STATS.map((stat) =>
            <div key={stat.label} className="bg-coal p-6 sm:p-8">
                <dt className="text-[11px] uppercase tracking-[0.14em] text-mist">{stat.label}</dt>
                <dd className="mt-3">
                  <AnimatedCounter
                  value={stat.value}
                  className="font-display text-3xl font-light text-gold sm:text-4xl" />
                
                </dd>
              </div>
            )}
            <div className="col-span-2 bg-graphite p-8">
              <dt className="text-[11px] uppercase tracking-widest2 text-gold">Managed by</dt>
              <dd className="mt-3 text-[14px] leading-relaxed text-mist">
                <span className="text-cream">Avenor Apparel (PVT) LTD</span> — the registered company
                that owns, produces and manages the Zevora Custom brand.
              </dd>
            </div>
            <div className="col-span-2 bg-coal p-8">
              <dt className="text-[11px] uppercase tracking-widest2 text-gold">Where we work</dt>
              <dd className="mt-3 text-[14px] leading-relaxed text-mist">
                Wadduwa-based manufacturing with islandwide delivery and export shipping on request.
                Corporate clients can visit the facility by appointment.
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <section
        className="texture-weave border-y border-steel bg-coal py-20 lg:py-28"
        aria-labelledby="difference-heading">
        
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="What Makes Us Different"
            title={<span id="difference-heading">Quality is at the heart of everything we do</span>}
            description="Every garment is crafted with precision using premium materials and advanced manufacturing techniques to ensure exceptional comfort, durability and a professional finish." />
          
          <ul className="mt-14 grid gap-px border border-steel bg-steel md:grid-cols-2 lg:grid-cols-3">
            {DIFFERENTIATORS.map((item, i) =>
            <motion.li
              key={item.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: i % 3 * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="group bg-ink p-8 transition-colors duration-500 hover:bg-graphite">
              
                <span className="font-display text-3xl font-light text-steel transition-colors duration-500 group-hover:text-gold/60">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-5 text-[15px] font-medium tracking-wide text-cream">{item.title}</h3>
                <p className="mt-3 text-[13px] leading-relaxed text-mist">{item.body}</p>
              </motion.li>
            )}
          </ul>
        </div>
      </section>

      <section className="bg-ink py-20 lg:py-28" aria-labelledby="inside-heading">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="Inside Zevora Custom"
            align="center"
            title={<span id="inside-heading">Our team and our production process</span>} />
          
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PHOTOS.map((photo, i) =>
            <motion.figure
              key={photo.caption}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7, delay: i * 0.09, ease: [0.22, 1, 0.36, 1] }}
              className="group overflow-hidden border border-steel bg-coal">
              
                <div className="overflow-hidden">
                  <img
                  src={photo.src}
                  alt={photo.alt}
                  className="h-60 w-full object-cover transition-transform duration-[1100ms] ease-silk group-hover:scale-105" />
                
                </div>
                <figcaption className="px-5 py-4 text-[12px] leading-relaxed text-mist">
                  {photo.caption}
                </figcaption>
              </motion.figure>
            )}
          </div>
        </div>
      </section>

      <Testimonials />
      <CtaBanner
        title="Let's make something your team is proud to wear"
        description="Send us your requirement and we will prepare a quotation with fabric options, print recommendations and a production schedule." />
      
    </main>);

}