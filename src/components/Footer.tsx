import React from 'react';
import { Phone, Mail, Paintbrush, ArrowUp, ShieldCheck } from 'lucide-react';
import { CONTRACTOR_INFO } from '../data/paintingData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 text-white border-t border-slate-900 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-slate-900">
          
          {/* Brand & Bio (col 1-5) */}
          <div className="lg:col-span-5 space-y-4 text-left">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-amber-400 text-slate-950 flex items-center justify-center font-bold">
                <Paintbrush className="w-5 h-5 stroke-[2.2]" />
              </div>
              <div>
                <span className="font-display font-extrabold text-xl text-white block leading-tight">
                  Chandresh Chauhan
                </span>
                <span className="text-xs text-amber-400 font-medium tracking-wide">
                  Professional Wall Painting Contractor
                </span>
              </div>
            </div>

            <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
              Delivering high-standard wall painting with thorough surface preparation, durable materials, clean edges, and dependable contractor oversight for residential and commercial spaces.
            </p>

            <div className="inline-flex items-center gap-2 text-xs text-slate-400 bg-slate-900 px-3 py-1.5 rounded-lg border border-slate-800">
              <ShieldCheck className="w-4 h-4 text-amber-400" />
              <span>Clean Workmanship · Verified Quality Materials</span>
            </div>
          </div>

          {/* Quick Links (col 6-8) */}
          <div className="lg:col-span-3 space-y-3 text-left">
            <h4 className="text-xs font-bold text-amber-400 uppercase tracking-wider">
              Quick Navigation
            </h4>
            <ul className="space-y-2 text-sm text-slate-300">
              <li>
                <a href="#home" className="hover:text-amber-400 transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-amber-400 transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-amber-400 transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#our-work" className="hover:text-amber-400 transition-colors">
                  Our Work
                </a>
              </li>
              <li>
                <a href="#why-choose-us" className="hover:text-amber-400 transition-colors">
                  Why Choose Us
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-amber-400 transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Details (col 9-12) */}
          <div className="lg:col-span-4 space-y-4 text-left">
            <h4 className="text-xs font-bold text-amber-400 uppercase tracking-wider">
              Direct Contact
            </h4>
            
            <div className="space-y-3 text-sm">
              <a
                href={`tel:${CONTRACTOR_INFO.phone}`}
                className="flex items-center gap-3 text-slate-300 hover:text-amber-400 transition-colors group"
              >
                <div className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-amber-400 group-hover:bg-amber-400 group-hover:text-slate-950 transition-colors">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-xs text-slate-500 block">Phone / WhatsApp</span>
                  <span className="font-semibold text-white">{CONTRACTOR_INFO.phoneDisplay}</span>
                </div>
              </a>

              <a
                href={`mailto:${CONTRACTOR_INFO.email}`}
                className="flex items-center gap-3 text-slate-300 hover:text-amber-400 transition-colors group"
              >
                <div className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-amber-400 group-hover:bg-amber-400 group-hover:text-slate-950 transition-colors">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-xs text-slate-500 block">Email Address</span>
                  <span className="font-semibold text-white break-all">{CONTRACTOR_INFO.email}</span>
                </div>
              </a>
            </div>

            <div className="pt-2">
              <a
                href="#contact"
                className="inline-flex items-center justify-center w-full py-2.5 px-4 rounded-xl bg-amber-400 hover:bg-amber-300 font-bold text-slate-950 text-xs transition-colors"
              >
                Request a Free Quote →
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            © 2026 Chandresh Chauhan. All Rights Reserved.
          </div>

          <div className="flex items-center gap-6">
            <span>Professional Wall Painting Contractor</span>
            <button
              onClick={scrollToTop}
              className="flex items-center gap-1.5 text-slate-400 hover:text-amber-400 transition-colors cursor-pointer"
            >
              <span>Back to top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
