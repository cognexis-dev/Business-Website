import React from 'react';
import { Phone, ArrowRight, ShieldCheck, CheckCircle2, PaintRoller } from 'lucide-react';
import { CONTRACTOR_INFO } from '../data/paintingData';

interface HeroProps {
  onOpenQuoteModal?: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenQuoteModal }) => {
  return (
    <section id="home" className="relative pt-6 pb-16 md:pt-12 md:pb-24 overflow-hidden bg-gradient-to-b from-amber-50/40 via-white to-[#FBFBFA]">
      {/* Background Decorative Paint Swash Accents */}
      <div className="absolute top-12 right-0 -mr-24 -mt-16 w-96 h-96 bg-amber-200/35 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-0 -ml-24 w-80 h-80 bg-amber-100/40 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Headlines & CTAs */}
          <div className="lg:col-span-6 xl:col-span-7 space-y-6 text-left">
            {/* Small Label */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-100/80 border border-amber-300/60 text-slate-900 text-xs font-semibold tracking-wider uppercase">
              <PaintRoller className="w-3.5 h-3.5 text-amber-700" />
              <span>Professional Wall Painting Contractor</span>
            </div>

            {/* Main Headline */}
            <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl text-slate-950 tracking-tight leading-[1.08] text-balance">
              Beautiful Walls. <br />
              <span className="relative inline-block">
                <span className="relative z-10 text-slate-950">Better Spaces.</span>
                {/* Paint brush stroke highlighter underneath */}
                <svg
                  className="absolute -bottom-2 left-0 w-full h-3 text-amber-400 -z-0 opacity-80"
                  viewBox="0 0 250 14"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M3 10C50 3 170 3 247 9"
                    stroke="currentColor"
                    strokeWidth="8"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>

            {/* Supporting Headline/Text */}
            <p className="text-base sm:text-lg text-slate-600 max-w-xl leading-relaxed">
              Professional wall painting services with clean finishes, quality materials and reliable workmanship for homes, apartments, and commercial spaces.
            </p>

            {/* Phone Number Display Highlight */}
            <div className="flex items-center gap-3 pt-1">
              <div className="w-11 h-11 rounded-full bg-amber-400 text-slate-950 flex items-center justify-center shrink-0 shadow-xs">
                <Phone className="w-5 h-5 text-slate-950" />
              </div>
              <div>
                <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  Direct Contractor Helpline
                </div>
                <a
                  href={`tel:${CONTRACTOR_INFO.phone}`}
                  className="text-xl sm:text-2xl font-bold font-display text-slate-950 hover:text-amber-600 transition-colors tracking-tight"
                >
                  {CONTRACTOR_INFO.phoneDisplay}
                </a>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href="#contact"
                onClick={(e) => {
                  if (onOpenQuoteModal) {
                    e.preventDefault();
                    onOpenQuoteModal();
                  }
                }}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-bold text-slate-950 bg-amber-400 hover:bg-amber-300 active:bg-amber-500 rounded-xl shadow-md shadow-amber-400/25 transition-all transform hover:-translate-y-0.5"
              >
                <span>Get a Free Quote</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href={`tel:${CONTRACTOR_INFO.phone}`}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-bold text-slate-900 bg-white hover:bg-slate-50 border border-slate-300 rounded-xl shadow-xs transition-all transform hover:-translate-y-0.5"
              >
                <Phone className="w-4 h-4 text-amber-600" />
                <span>Call Now</span>
              </a>
            </div>

            {/* Quick Trust Signals */}
            <div className="pt-4 border-t border-slate-200/80 grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs text-slate-600 font-medium">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-500 shrink-0" />
                <span>Proper Surface Prep</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-500 shrink-0" />
                <span>Clean & Neat Finish</span>
              </div>
              <div className="flex items-center gap-2 col-span-2 sm:col-span-1">
                <CheckCircle2 className="w-4 h-4 text-amber-500 shrink-0" />
                <span>On-Time Delivery</span>
              </div>
            </div>
          </div>

          {/* Right Column: Hero Visual with Artistic Paint Stroke Background */}
          <div className="lg:col-span-6 xl:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Artistic Yellow Paint Brush / Roller Strokes Behind Image */}
              <div className="absolute -inset-4 sm:-inset-6 z-0 pointer-events-none">
                {/* Paint roller stroke splash svg */}
                <svg
                  className="w-full h-full text-amber-400/90 drop-shadow-sm"
                  viewBox="0 0 500 500"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  {/* Broad textured brush swashes */}
                  <path
                    d="M60 90 Q 250 30 440 80 Q 480 200 450 380 Q 280 460 100 420 Q 30 260 60 90 Z"
                    fill="#FDE68A"
                    opacity="0.85"
                  />
                  <path
                    d="M110 50 C 230 20, 360 40, 420 110 C 470 200, 460 340, 390 420 C 310 460, 180 470, 90 390 C 30 300, 40 140, 110 50 Z"
                    fill="#F59E0B"
                    opacity="0.25"
                  />
                  {/* Yellow paint roller streak */}
                  <rect
                    x="20"
                    y="180"
                    width="460"
                    height="120"
                    rx="60"
                    transform="rotate(-8 240 240)"
                    fill="#FBBF24"
                    opacity="0.4"
                  />
                </svg>
              </div>

              {/* Main Image Container */}
              <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl shadow-slate-900/15 border-4 border-white bg-slate-100">
                <img
                  src="/src/assets/images/hero_painter_interior_1790705667277.jpg"
                  alt="Professional wall painter applying paint with roller in modern interior"
                  className="w-full h-[360px] sm:h-[440px] object-cover object-center"
                  loading="eager"
                  referrerPolicy="no-referrer"
                />

                {/* Subtle Gradient Scrim at bottom */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent pointer-events-none" />

                {/* Small Trust Badge on Top of Visual */}
                <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-md px-3.5 py-2 rounded-xl shadow-lg border border-slate-100 flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-amber-400 flex items-center justify-center text-slate-950">
                    <ShieldCheck className="w-4 h-4 stroke-[2.5]" />
                  </div>
                  <div className="flex flex-col text-left">
                    <span className="text-[11px] font-bold text-slate-900 leading-tight">
                      Professional Painting Service
                    </span>
                    <span className="text-[10px] text-slate-500">
                      Chandresh Chauhan
                    </span>
                  </div>
                </div>

                {/* Bottom Card Overlay on Image */}
                <div className="absolute bottom-4 left-4 right-4 bg-slate-950/85 backdrop-blur-md p-3.5 rounded-xl border border-white/10 text-white flex items-center justify-between">
                  <div className="space-y-0.5">
                    <div className="text-xs font-semibold text-amber-400">Pristine Workmanship</div>
                    <div className="text-xs text-slate-300">Clean finishes & zero paint drips</div>
                  </div>
                  <a
                    href="#contact"
                    className="text-xs font-bold text-slate-950 bg-amber-400 hover:bg-amber-300 px-3 py-1.5 rounded-lg transition-colors"
                  >
                    Free Quote
                  </a>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
