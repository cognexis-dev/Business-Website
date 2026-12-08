import React from 'react';
import { 
  CheckCircle2, 
  Sparkles, 
  Clock, 
  Layers, 
  HeartHandshake, 
  Award,
  ShieldCheck,
  Paintbrush
} from 'lucide-react';
import { WHY_CHOOSE_POINTS } from '../data/paintingData';

export const WhyChooseUs: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'CheckCircle2':
        return <CheckCircle2 className="w-5 h-5" />;
      case 'Sparkles':
        return <Sparkles className="w-5 h-5" />;
      case 'Clock':
        return <Clock className="w-5 h-5" />;
      case 'Layers':
        return <Layers className="w-5 h-5" />;
      case 'HeartHandshake':
        return <HeartHandshake className="w-5 h-5" />;
      case 'Award':
        return <Award className="w-5 h-5" />;
      default:
        return <ShieldCheck className="w-5 h-5" />;
    }
  };

  return (
    <section id="why-choose-us" className="py-16 md:py-24 bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="text-amber-600 font-bold text-xs uppercase tracking-wider">
            Trust & Standards
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-950 tracking-tight">
            Why Choose Us?
            <span className="block h-1 w-14 bg-amber-400 rounded-full mx-auto mt-2.5" />
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            Delivering clean finishes, honest communication, and professional contractor responsibility from start to finish.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {WHY_CHOOSE_POINTS.map((item, index) => {
            return (
              <div
                key={item.title}
                className="relative bg-slate-50/70 hover:bg-white rounded-2xl p-7 border border-slate-200/80 hover:border-amber-400 hover:shadow-lg hover:shadow-amber-500/5 transition-all duration-300 group"
              >
                {/* Yellow top accent stripe on hover */}
                <div className="absolute top-0 left-8 right-8 h-0.5 bg-amber-400 scale-x-0 group-hover:scale-x-100 transition-transform origin-left rounded-full" />

                <div className="w-12 h-12 rounded-xl bg-amber-100/90 text-amber-800 flex items-center justify-center mb-5 group-hover:bg-amber-400 group-hover:text-slate-950 transition-colors">
                  {getIcon(item.icon)}
                </div>

                <h3 className="font-display font-bold text-lg text-slate-950 mb-2 group-hover:text-amber-600 transition-colors">
                  {item.title}
                </h3>

                <p className="text-sm text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Contractor Promise Banner */}
        <div className="mt-14 p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-amber-500/10 via-amber-400/5 to-transparent border border-amber-300/40 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4 text-left">
            <div className="w-12 h-12 rounded-xl bg-amber-400 text-slate-950 flex items-center justify-center shrink-0">
              <Paintbrush className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-display font-bold text-base sm:text-lg text-slate-950">
                Direct Contractor Supervision On Every Project
              </h4>
              <p className="text-xs sm:text-sm text-slate-600">
                Chandresh Chauhan personally oversees surface prep, masking, and final coating quality.
              </p>
            </div>
          </div>

          <a
            href="#contact"
            className="shrink-0 px-5 py-2.5 rounded-xl bg-slate-950 hover:bg-slate-800 text-amber-400 text-xs sm:text-sm font-bold transition-colors"
          >
            Book Free Inspection
          </a>
        </div>

      </div>
    </section>
  );
};
