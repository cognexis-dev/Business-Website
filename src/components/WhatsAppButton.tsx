import React, { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { CONTRACTOR_INFO } from '../data/paintingData';

export const WhatsAppButton: React.FC = () => {
  const [showTooltip, setShowTooltip] = useState(true);

  const whatsappUrl = `https://wa.me/91${CONTRACTOR_INFO.phone}?text=${encodeURIComponent(
    CONTRACTOR_INFO.whatsappMessage
  )}`;

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end pointer-events-auto">
      {/* Tooltip speech bubble */}
      {showTooltip && (
        <div className="mb-2 bg-slate-900 text-white text-xs py-2 px-3.5 rounded-xl shadow-xl border border-slate-700 max-w-[210px] relative animate-in fade-in slide-in-from-bottom-2 duration-300 flex items-start gap-2">
          <div>
            <span className="font-bold text-amber-400 block text-[11px]">Chat with Chandresh</span>
            <span className="text-[11px] text-slate-300 leading-tight block">Get instant painting estimate on WhatsApp</span>
          </div>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setShowTooltip(false);
            }}
            className="text-slate-400 hover:text-white p-0.5"
            aria-label="Dismiss tooltip"
          >
            <X className="w-3.5 h-3.5" />
          </button>
          {/* Arrow */}
          <div className="absolute -bottom-1.5 right-6 w-3 h-3 bg-slate-900 rotate-45 border-r border-b border-slate-700" />
        </div>
      )}

      {/* Floating Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Chandresh Chauhan on WhatsApp"
        className="group relative flex items-center justify-center w-14 h-14 bg-emerald-500 hover:bg-emerald-600 text-white rounded-full shadow-xl shadow-emerald-500/30 transition-all duration-300 transform hover:scale-105 active:scale-95 focus:outline-none focus:ring-4 focus:ring-emerald-300"
      >
        {/* Radar ping ring */}
        <span className="absolute -inset-1 rounded-full bg-emerald-400 opacity-40 animate-ping pointer-events-none group-hover:opacity-0" />

        {/* WhatsApp Icon */}
        <MessageCircle className="w-7 h-7 fill-white stroke-white" />

        {/* Status dot */}
        <span className="absolute top-0 right-0 w-4 h-4 bg-amber-400 border-2 border-white rounded-full" />
      </a>
    </div>
  );
};
