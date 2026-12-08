import React from 'react';
import { Phone, ArrowRight, ShieldCheck } from 'lucide-react';
import { CONTRACTOR_INFO } from '../data/paintingData';

interface CallToActionProps {
  onOpenQuoteModal?: () => void;
}

export const CallToAction: React.FC<CallToActionProps> = ({ onOpenQuoteModal }) => {
  return (
    <section className="py-16 md:py-20 bg-slate-950 text-white relative overflow-hidden">
      {/* Decorative paint streak background */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-amber-500/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-10 -left-10 w-80 h-80 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-6">
        
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-400/20 text-amber-300 border border-amber-400/30 text-xs font-semibold uppercase tracking-wider">
          <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
          <span>Free Site Inspection & Transparent Estimate</span>
        </div>

        <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight leading-tight max-w-3xl mx-auto text-balance">
          Ready to Give Your Walls a Fresh New Look?
        </h2>

        <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
          Contact Chandresh Chauhan today for professional wall painting services and a free quotation.
        </p>

        {/* Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 pt-3">
          <a
            href="#contact"
            onClick={(e) => {
              if (onOpenQuoteModal) {
                e.preventDefault();
                onOpenQuoteModal();
              }
            }}
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm sm:text-base font-bold text-slate-950 bg-amber-400 hover:bg-amber-300 active:bg-amber-500 rounded-xl shadow-lg shadow-amber-400/20 transition-all transform hover:-translate-y-0.5 cursor-pointer"
          >
            <span>Get a Free Quote</span>
            <ArrowRight className="w-4 h-4" />
          </a>

          <a
            href={`tel:${CONTRACTOR_INFO.phone}`}
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm sm:text-base font-bold text-white bg-slate-900 hover:bg-slate-800 border border-slate-700 hover:border-amber-400/60 rounded-xl transition-all transform hover:-translate-y-0.5"
          >
            <Phone className="w-4 h-4 text-amber-400" />
            <span>Call {CONTRACTOR_INFO.phoneDisplay}</span>
          </a>
        </div>

        <div className="pt-4 text-xs text-slate-400">
          No obligation · Fast response · Transparent rates with premium quality materials
        </div>

      </div>
    </section>
  );
};
