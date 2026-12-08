import React, { useState } from 'react';
import { Eye, ArrowRight, X, Sparkles, SlidersHorizontal, Check } from 'lucide-react';
import { GALLERY_PROJECTS, GalleryProject } from '../data/paintingData';

interface OurWorkProps {
  onSelectProjectForQuote?: (projectName: string) => void;
}

export const OurWork: React.FC<OurWorkProps> = ({ onSelectProjectForQuote }) => {
  const [activeFilter, setActiveFilter] = useState<'all' | 'interior' | 'exterior' | 'residential' | 'commercial'>('all');
  const [selectedProject, setSelectedProject] = useState<GalleryProject | null>(null);
  
  // Interactive Before / After slider state
  const [sliderPosition, setSliderPosition] = useState<number>(50);

  const filterTabs = [
    { id: 'all', label: 'All Projects' },
    { id: 'interior', label: 'Interior Living' },
    { id: 'residential', label: 'Residential' },
    { id: 'exterior', label: 'Exterior Painting' },
    { id: 'commercial', label: 'Commercial' }
  ];

  const filteredProjects = activeFilter === 'all'
    ? GALLERY_PROJECTS
    : GALLERY_PROJECTS.filter((p) => p.category === activeFilter);

  return (
    <section id="our-work" className="py-16 md:py-24 bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="space-y-3 max-w-xl text-left">
            <span className="text-amber-600 font-bold text-xs uppercase tracking-wider">
              Portfolio & Craftsmanship
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-950 tracking-tight">
              Our Recent Work
            </h2>
            <p className="text-slate-600 text-base">
              Explore freshly completed wall painting projects featuring smooth textures, rich color fidelity, and clean architectural lines.
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-slate-100/90 rounded-xl">
            {filterTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveFilter(tab.id as any)}
                className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer whitespace-nowrap ${
                  activeFilter === tab.id
                    ? 'bg-amber-400 text-slate-950 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Interactive Before & After Showcase Card */}
        <div className="mb-14 bg-slate-950 rounded-2xl overflow-hidden shadow-xl border border-slate-800 text-white">
          <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Info */}
            <div className="lg:col-span-5 space-y-4 text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-amber-400/20 text-amber-300 text-xs font-semibold border border-amber-400/30">
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>Interactive Wall Transformation</span>
              </div>

              <h3 className="font-display font-bold text-2xl sm:text-3xl text-white">
                Before & After: Wall Preparation & Fresh Finish
              </h3>

              <p className="text-slate-300 text-sm leading-relaxed">
                Notice how thorough surface sanding, crack repair, and double-coat premium emulsion turn dull or cracked walls into a luminous, smooth architectural focal point.
              </p>

              <div className="space-y-2 pt-2 text-xs text-slate-300">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-amber-400" />
                  <span>Before: Cracks, uneven old putty & paint discoloration</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-emerald-400" />
                  <span>After: Seamless primer, smooth sanding & vibrant finish</span>
                </div>
              </div>

              <div className="pt-2 text-xs text-amber-400 font-medium">
                ← Drag the interactive slider to inspect transformation →
              </div>
            </div>

            {/* Right Interactive Slider */}
            <div className="lg:col-span-7">
              <div className="relative h-64 sm:h-80 w-full rounded-xl overflow-hidden select-none touch-none shadow-2xl border border-slate-800">
                {/* AFTER IMAGE (Base layer) */}
                <img
                  src="/src/assets/images/gallery_luxury_interior_1790705698953.jpg"
                  alt="Freshly painted smooth wall after work"
                  className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                />
                
                {/* AFTER LABEL */}
                <div className="absolute bottom-3 right-3 bg-emerald-950/80 backdrop-blur-md text-emerald-300 text-xs font-bold px-3 py-1 rounded-md border border-emerald-500/30 pointer-events-none">
                  After: Fresh Coat
                </div>

                {/* BEFORE IMAGE (Clipped overlay) */}
                <div
                  className="absolute inset-0 overflow-hidden pointer-events-none"
                  style={{ width: `${sliderPosition}%` }}
                >
                  <img
                    src="/src/assets/images/gallery_luxury_interior_1790705698953.jpg"
                    alt="Wall condition before preparation"
                    className="absolute inset-0 w-full h-full object-cover max-w-none grayscale sepia-[0.35] brightness-[0.75] contrast-[1.2]"
                    style={{ width: '100%', height: '100%' }}
                  />
                  {/* BEFORE LABEL */}
                  <div className="absolute bottom-3 left-3 bg-slate-900/90 backdrop-blur-md text-slate-300 text-xs font-bold px-3 py-1 rounded-md border border-white/20">
                    Before Prep
                  </div>
                </div>

                {/* SLIDER DIVIDER LINE */}
                <div
                  className="absolute top-0 bottom-0 w-1 bg-amber-400 pointer-events-none shadow-lg"
                  style={{ left: `${sliderPosition}%` }}
                >
                  <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-amber-400 text-slate-950 flex items-center justify-center shadow-lg font-bold text-xs">
                    ⇄
                  </div>
                </div>

                {/* Range Input on Top */}
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={sliderPosition}
                  onChange={(e) => setSliderPosition(Number(e.target.value))}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-20"
                  aria-label="Before and after transformation slider"
                />
              </div>
            </div>

          </div>
        </div>

        {/* Project Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="group bg-white rounded-2xl overflow-hidden border border-slate-200/80 shadow-xs hover:shadow-xl hover:border-amber-400 transition-all duration-300 flex flex-col"
            >
              {/* Image Container with Hover Action */}
              <div className="relative h-60 overflow-hidden bg-slate-100">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />

                {/* Dark Scrim overlay on hover */}
                <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-xs">
                  <button
                    onClick={() => setSelectedProject(project)}
                    className="px-4 py-2 rounded-xl bg-amber-400 text-slate-950 text-xs font-bold inline-flex items-center gap-2 transform translate-y-2 group-hover:translate-y-0 transition-transform shadow-md cursor-pointer"
                  >
                    <Eye className="w-4 h-4" />
                    <span>View Project</span>
                  </button>
                </div>

                {/* Tag Badge */}
                <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-xs px-2.5 py-1 rounded-md text-[11px] font-bold text-slate-800 shadow-xs">
                  {project.categoryLabel}
                </div>
              </div>

              {/* Card Meta Content */}
              <div className="p-5 flex-1 flex flex-col justify-between text-left">
                <div>
                  <h3 className="font-display font-bold text-lg text-slate-950 mb-1.5 group-hover:text-amber-600 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs text-slate-600 line-clamp-2 mb-3">
                    {project.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="text-slate-500 font-medium">
                    {project.finishType}
                  </span>
                  <button
                    onClick={() => setSelectedProject(project)}
                    className="text-amber-600 font-bold hover:text-amber-700 flex items-center gap-1 cursor-pointer"
                  >
                    <span>Details</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Project Details Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs animate-in fade-in duration-200"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl border border-slate-200 relative animate-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-slate-950/60 hover:bg-slate-950 text-white flex items-center justify-center transition-colors"
              aria-label="Close project modal"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Image */}
            <div className="h-64 sm:h-80 w-full overflow-hidden bg-slate-100">
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Modal Content */}
            <div className="p-6 sm:p-7 text-left">
              <div className="flex items-center gap-2 mb-2">
                <span className="px-2.5 py-0.5 rounded-md bg-amber-100 text-amber-800 text-xs font-bold">
                  {selectedProject.categoryLabel}
                </span>
                <span className="text-xs text-slate-500">
                  Finish: {selectedProject.finishType}
                </span>
              </div>

              <h3 className="font-display font-extrabold text-2xl text-slate-950 mb-3">
                {selectedProject.title}
              </h3>

              <p className="text-sm text-slate-700 leading-relaxed mb-5">
                {selectedProject.description}
              </p>

              <div className="grid grid-cols-2 gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 mb-6 text-xs">
                <div>
                  <span className="text-slate-500 block mb-0.5 font-medium">Project Scope:</span>
                  <span className="text-slate-900 font-bold">{selectedProject.scope}</span>
                </div>
                <div>
                  <span className="text-slate-500 block mb-0.5 font-medium">Coating Quality:</span>
                  <span className="text-slate-900 font-bold">{selectedProject.finishType}</span>
                </div>
              </div>

              {/* Action */}
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={() => {
                    const projTitle = selectedProject.title;
                    setSelectedProject(null);
                    if (onSelectProjectForQuote) {
                      onSelectProjectForQuote(projTitle);
                    } else {
                      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                  className="flex-1 py-3 px-4 rounded-xl bg-amber-400 hover:bg-amber-300 font-bold text-slate-950 text-sm text-center shadow-xs transition-colors cursor-pointer"
                >
                  Request Similar Finish For My Home →
                </button>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="py-3 px-5 rounded-xl bg-slate-100 hover:bg-slate-200 font-semibold text-slate-700 text-sm transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>

            </div>
          </div>
        </div>
      )}
    </section>
  );
};
