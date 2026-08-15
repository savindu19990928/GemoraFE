import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { QuoteProvider } from './contexts/QuoteContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { QuoteModal } from './components/QuoteModal';
import { ScrollToTop } from './components/ScrollToTop';
import { ScrollProgress } from './components/ScrollProgress';
import { PageTransition } from './components/PageTransition';
import { WhatsAppFab } from './components/WhatsAppFab';
import { CustomCursor } from './components/CustomCursor';
import { BootOverlay } from './components/BootOverlay';
import { Home } from './pages/Home';
import { Catalog } from './pages/Catalog';
import { Services } from './pages/Services';
import { About } from './pages/About';
import { Gallery } from './pages/Gallery';
import { Contact } from './pages/Contact';
import { Faq } from './pages/Faq';
import { PrivacyPolicy } from './pages/legal/PrivacyPolicy';
import { ReturnsPolicy } from './pages/legal/ReturnsPolicy';
import { TermsOfService } from './pages/legal/TermsOfService';
import { ShippingPolicy } from './pages/legal/ShippingPolicy';
import { NotFound } from './pages/NotFound';

export function App() {
  return (
    <BrowserRouter>
      {/* `reducedMotion="user"` drops every transform animation site-wide when
           the visitor asks for it, leaving opacity so nothing goes missing.
           `overflow-x-clip` (not hidden) contains overhang without turning this
           wrapper into a scroll container, which would break sticky sections. */}
      <MotionConfig reducedMotion="user">
        <QuoteProvider>
          <div className="flex min-h-screen w-full flex-col overflow-x-clip bg-ink">
            <ScrollToTop />
            <ScrollProgress />
            <Navbar />
            <div className="flex-1">
              <PageTransition>
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/catalog" element={<Catalog />} />
                  <Route path="/services" element={<Services />} />
                  <Route path="/about" element={<About />} />
                  <Route path="/gallery" element={<Gallery />} />
                  <Route path="/contact" element={<Contact />} />
                  <Route path="/faq" element={<Faq />} />
                  <Route path="/privacy-policy" element={<PrivacyPolicy />} />
                  <Route path="/returns-and-exchange" element={<ReturnsPolicy />} />
                  <Route path="/terms-of-service" element={<TermsOfService />} />
                  <Route path="/shipping-and-delivery" element={<ShippingPolicy />} />
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </PageTransition>
            </div>
            <Footer />
            <QuoteModal />
            <WhatsAppFab />
            <CustomCursor />
            <BootOverlay />
          </div>
        </QuoteProvider>
      </MotionConfig>
    </BrowserRouter>);

}