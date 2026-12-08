import React, { useState } from 'react';
import { 
  Home, 
  ShieldCheck, 
  Building2, 
  Briefcase, 
  RefreshCw, 
  Palette, 
  ArrowRight, 
  Check, 
  X,
  Phone,
  MessageSquare
} from 'lucide-react';
import { SERVICES_DATA, ServiceItem, CONTRACTOR_INFO } from '../data/paintingData';

interface ServicesProps {
  onSelectServiceForQuote?: (serviceTitle: string) => void;
}

export const Services: React.FC<ServicesProps> = ({ onSelectServiceForQuote }) => {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Home':
        return <Home className="w-6 h-6" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-6 h-6" />;
      case 'Building2':
        return <Building2 className="w-6 h-6" />;
      case 'Briefcase':
        return <Briefcase className="w-6 h-6" />;
      case 'RefreshCw':
        return <RefreshCw className="w-6 h-6" />;
      case 'Palette':
        return <Palette className="w-6 h-6" />;
      default:
        return <Home className="w-6 h-6" />;
    }
  };

  const handleOpenQuoteForService = (service: ServiceItem) => {
    setSelectedService(null);
    if (onSelectServiceForQuote) {
      onSelectServiceForQuote(service.title);
    } else {
      const contactSection = document.getElementById('contact');
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <section id="services" className="py-16 md:py-24 bg-[#FBFBFA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
          <span className="text-amber-600 font-bold text-xs uppercase tracking-wider">
            Expert Craftsmanship
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-950 tracking-tight">
            Our Painting Services
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            Complete painting solutions for homes, offices and commercial spaces.
          </p>
        </div>

        {/* 6 Service Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {SERVICES_DATA.map((service, idx) => {
            return (
              <div
                key={service.id}
                className="group bg-white rounded-2xl p-7 border border-slate-200/80 hover:border-amber-400 shadow-sm hover:shadow-xl hover:shadow-amber-500/5 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Top bar with icon and number */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-14 h-14 rounded-2xl bg-amber-50 border border-amber-200/60 text-amber-700 flex items-center justify-center group-hover:bg-amber-400 group-hover:text-slate-950 transition-colors">
                      {getIcon(service.icon)}
                    </div>
                    <span className="text-xs font-semibold text-slate-400 font-mono">
                      0{idx + 1}
                    </span>
                  </div>

                  {/* Title & Short Description */}
                  <h3 className="font-display font-bold text-xl text-slate-950 mb-2.5 group-hover:text-amber-600 transition-colors">
                    {service.title}
                  </h3>
                  
                  <p className="text-sm text-slate-600 leading-relaxed mb-6">
                    {service.shortDesc}
                  </p>

                  {/* Quick Feature Checklist Preview */}
                  <ul className="space-y-2 mb-6">
                    {service.features.slice(0, 2).map((feat) => (
                      <li key={feat} className="flex items-center gap-2 text-xs text-slate-600 font-medium">
                        <Check className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Card Action */}
                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <button
                    onClick={() => setSelectedService(service)}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-slate-900 hover:text-amber-600 transition-colors cursor-pointer"
                  >
                    <span>Learn More</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </button>

                  <button
                    onClick={() => handleOpenQuoteForService(service)}
                    className="text-xs font-semibold text-amber-700 bg-amber-50 hover:bg-amber-100 px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
                  >
                    Get Quote
                  </button>
                </div>
              </div>
            );
          })}
        </div>

      </div>

      {/* Service Details Modal */}
      {selectedService && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs animate-in fade-in duration-200"
          onClick={() => setSelectedService(null)}
        >
          <div 
            className="bg-white rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-200 relative animate-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <button
              onClick={() => setSelectedService(null)}
              className="absolute top-5 right-5 p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Header */}
            <div className="flex items-center gap-3.5 mb-4">
              <div className="w-12 h-12 rounded-xl bg-amber-400 text-slate-950 flex items-center justify-center shrink-0">
                {getIcon(selectedService.icon)}
              </div>
              <div>
                <span className="text-xs font-semibold text-amber-600 uppercase tracking-wide">
                  Painting Service
                </span>
                <h3 className="font-display font-bold text-xl sm:text-2xl text-slate-950 leading-tight">
                  {selectedService.title}
                </h3>
              </div>
            </div>

            {/* Modal Body */}
            <p className="text-sm text-slate-600 leading-relaxed mb-5">
              {selectedService.fullDesc}
            </p>

            <div className="space-y-4 mb-6">
              <div>
                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-2">
                  What's Included in This Service
                </h4>
                <div className="space-y-2">
                  {selectedService.features.map((feat) => (
                    <div key={feat} className="flex items-start gap-2.5 text-xs text-slate-700">
                      <div className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3 h-3 stroke-[2.5]" />
                      </div>
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-3 bg-amber-50/70 border border-amber-200/60 rounded-xl">
                <span className="text-xs font-bold text-amber-900 block mb-0.5">
                  Best Suited For:
                </span>
                <span className="text-xs text-amber-800">
                  {selectedService.popularFor}
                </span>
              </div>
            </div>

            {/* Modal CTAs */}
            <div className="flex flex-col sm:flex-row gap-3 pt-3 border-t border-slate-100">
              <button
                onClick={() => handleOpenQuoteForService(selectedService)}
                className="flex-1 py-3 px-4 rounded-xl bg-amber-400 hover:bg-amber-300 font-bold text-slate-950 text-sm text-center shadow-xs transition-colors cursor-pointer"
              >
                Request Quote for this Service →
              </button>

              <a
                href={`tel:${CONTRACTOR_INFO.phone}`}
                className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 font-semibold text-slate-800 text-sm transition-colors"
              >
                <Phone className="w-4 h-4 text-amber-600" />
                <span>Call Directly</span>
              </a>
            </div>

          </div>
        </div>
      )}
    </section>
  );
};
