import React from 'react';
import { Award, ShieldCheck, Sparkles, Smile, ArrowUpRight } from 'lucide-react';

export const StatsBanner: React.FC = () => {
  const benchmarks = [
    {
      label: 'Quality Work',
      detail: 'Precision coating with zero streaks',
      icon: Award
    },
    {
      label: 'Professional Service',
      detail: 'Clear communication & on-time delivery',
      icon: ShieldCheck
    },
    {
      label: 'Clean Finishing',
      detail: 'Flooring masked & zero paint splatter',
      icon: Sparkles
    },
    {
      label: 'Customer Satisfaction',
      detail: 'Complete walkthrough before final payment',
      icon: Smile
    }
  ];

  return (
    <section className="bg-slate-950 text-white py-14 sm:py-16 relative overflow-hidden">
      {/* Subtle Yellow Radial Glow Accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Header Label */}
        <div className="text-center max-w-xl mx-auto mb-10">
          <span className="text-xs font-bold text-amber-400 tracking-wider uppercase">
            Our Work Standards
          </span>
          <h3 className="font-display font-bold text-2xl sm:text-3xl text-white mt-1">
            Built On Professional Painting Excellence
          </h3>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {benchmarks.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="bg-slate-900/80 border border-slate-800 hover:border-amber-400/60 rounded-2xl p-6 transition-all duration-300 group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl bg-amber-400/10 border border-amber-400/30 text-amber-400 flex items-center justify-center group-hover:bg-amber-400 group-hover:text-slate-950 transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-mono text-slate-500">
                      0{index + 1}
                    </span>
                  </div>

                  <div className="font-display font-extrabold text-xl sm:text-2xl text-white tracking-tight group-hover:text-amber-400 transition-colors">
                    {item.label}
                  </div>
                </div>

                <div className="mt-3 pt-3 border-t border-slate-800/80 text-xs text-slate-400">
                  {item.detail}
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
