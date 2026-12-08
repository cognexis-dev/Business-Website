import React from 'react';
import { Check, Shield, Sparkles, Clock, Wrench, UserCheck, PhoneCall } from 'lucide-react';
import { CONTRACTOR_INFO } from '../data/paintingData';

export const About: React.FC = () => {
  const pillars = [
    {
      title: 'Quality Workmanship',
      desc: 'Expert craftsmanship with meticulous attention to detail, straight edges, and seamless paint coats.',
      icon: Shield
    },
    {
      title: 'Clean Finishing',
      desc: 'Comprehensive floor, door, and furniture masking with complete post-painting cleanup.',
      icon: Sparkles
    },
    {
      title: 'Reliable Service',
      desc: 'Punctual schedules, transparent pricing without hidden charges, and honest completion timelines.',
      icon: Clock
    },
    {
      title: 'Proper Surface Preparation',
      desc: 'Complete wall scraping, crack filling, moisture checking, and primer application before painting.',
      icon: Wrench
    },
    {
      title: 'Professional Approach',
      desc: 'Clear communication, respectful on-site conduct, and dedicated contractor supervision throughout.',
      icon: UserCheck
    }
  ];

  return (
    <section id="about" className="py-16 md:py-24 bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Image with craftsmanship badge */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="relative">
              {/* Decorative accent element */}
              <div className="absolute -top-4 -left-4 w-28 h-28 bg-amber-200/60 rounded-2xl -z-10" />
              <div className="absolute -bottom-4 -right-4 w-36 h-36 bg-slate-100 rounded-2xl -z-10" />

              <div className="rounded-2xl overflow-hidden shadow-xl border border-slate-200/70 bg-slate-50">
                <img
                  src="/src/assets/images/about_painter_work_1790705684930.jpg"
                  alt="Chandresh Chauhan professional wall painting craftsmanship"
                  className="w-full h-[400px] sm:h-[460px] object-cover object-center"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Floating Quality Guarantee Card */}
              <div className="absolute -bottom-6 left-6 right-6 bg-slate-900 text-white p-4 sm:p-5 rounded-xl shadow-xl border border-white/10 flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-amber-400 text-slate-950 flex items-center justify-center font-bold text-xl shrink-0">
                  <Sparkles className="w-6 h-6 stroke-[2.2]" />
                </div>
                <div>
                  <div className="text-sm font-bold text-white">Guaranteed Clean Finish</div>
                  <div className="text-xs text-slate-300">Clean lines, protected furniture & zero stains.</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Content */}
          <div className="lg:col-span-7 order-1 lg:order-2 space-y-6 text-left">
            <div className="space-y-3">
              <span className="text-amber-600 font-bold text-xs uppercase tracking-wider">
                About The Contractor
              </span>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-950 tracking-tight leading-tight">
                About Us
                <span className="text-amber-500">.</span>
                <span className="block h-1 w-14 bg-amber-400 rounded-full mt-2.5" />
              </h2>
            </div>

            <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
              Chandresh Chauhan is a dedicated professional wall painting contractor providing reliable, premium-quality painting services for homes, apartments, individual rooms, commercial shops, and properties of all sizes.
            </p>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              With a firm belief that great painting starts long before the brush touches the wall, every project is managed with methodical surface preparation, top-tier primers, durable emulsions, and clean masking practices. Whether repainting a single bedroom or handling complete residential and commercial properties, Chandresh Chauhan delivers lasting beauty and dependable service.
            </p>

            {/* 5 Core Pillars */}
            <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {pillars.map((pillar) => {
                const IconComponent = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="p-3.5 rounded-xl bg-slate-50/80 border border-slate-200/70 hover:border-amber-400/80 hover:bg-amber-50/30 transition-all flex items-start gap-3"
                  >
                    <div className="w-8 h-8 rounded-lg bg-amber-100 text-amber-800 flex items-center justify-center shrink-0 mt-0.5">
                      <IconComponent className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-slate-900 leading-snug">
                        {pillar.title}
                      </h3>
                      <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                        {pillar.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Action Bar */}
            <div className="pt-4 flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-bold text-slate-950 bg-amber-400 hover:bg-amber-300 rounded-xl transition-all shadow-xs"
              >
                <span>Request Project Consultation</span>
              </a>

              <a
                href={`tel:${CONTRACTOR_INFO.phone}`}
                className="inline-flex items-center gap-2 text-sm font-semibold text-slate-800 hover:text-amber-600 px-3 py-2 transition-colors"
              >
                <PhoneCall className="w-4 h-4 text-amber-600" />
                <span>Direct Contact: {CONTRACTOR_INFO.phoneDisplay}</span>
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
