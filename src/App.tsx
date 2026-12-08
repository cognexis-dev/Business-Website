/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { WhyChooseUs } from './components/WhyChooseUs';
import { StatsBanner } from './components/StatsBanner';
import { OurWork } from './components/OurWork';
import { CallToAction } from './components/CallToAction';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { WhatsAppButton } from './components/WhatsAppButton';
import { QuoteModal } from './components/QuoteModal';

export default function App() {
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);
  const [selectedServiceForQuote, setSelectedServiceForQuote] = useState<string>('Interior Wall Painting');

  const handleOpenQuoteModal = (serviceName?: string) => {
    if (serviceName) {
      setSelectedServiceForQuote(serviceName);
    }
    setIsQuoteModalOpen(true);
  };

  const handleSelectServiceForQuote = (serviceTitle: string) => {
    setSelectedServiceForQuote(serviceTitle);
    const contactElem = document.getElementById('contact');
    if (contactElem) {
      contactElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FBFBFA] text-[#1E293B] antialiased selection:bg-amber-400 selection:text-slate-950">
      {/* Sticky Header Navigation */}
      <Navbar onOpenQuoteModal={() => handleOpenQuoteModal()} />

      {/* Main Content Area */}
      <main className="flex-1">
        {/* Hero Section */}
        <Hero onOpenQuoteModal={() => handleOpenQuoteModal()} />

        {/* About Section */}
        <About />

        {/* Services Section */}
        <Services onSelectServiceForQuote={handleSelectServiceForQuote} />

        {/* Stats & Quality Standards Banner (Dark Navy with Yellow Accents) */}
        <StatsBanner />

        {/* Why Choose Us Section */}
        <WhyChooseUs />

        {/* Our Work Gallery & Before/After Interactive Showcase */}
        <OurWork onSelectProjectForQuote={handleSelectServiceForQuote} />

        {/* Call To Action Banner */}
        <CallToAction onOpenQuoteModal={() => handleOpenQuoteModal()} />

        {/* Contact & Quotation Form Section */}
        <ContactSection initialService={selectedServiceForQuote} />
      </main>

      {/* Dark Navy Footer */}
      <Footer />

      {/* Floating WhatsApp Action Button */}
      <WhatsAppButton />

      {/* Interactive Quotation Modal */}
      <QuoteModal
        isOpen={isQuoteModalOpen}
        onClose={() => setIsQuoteModalOpen(false)}
        prefilledService={selectedServiceForQuote}
      />
    </div>
  );
}
