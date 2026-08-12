import React, { useState } from 'react';
import { projects, categories } from '../data/projects';
import { ProjectCard } from './ProjectCard';
import { Film, Filter, Sparkles } from 'lucide-react';

export const Showreel = ({ onSelectProject }) => {
  const [activeCategory, setActiveCategory] = useState('ALL');

  const filteredProjects = (activeCategory === 'ALL' || activeCategory.toUpperCase() === 'ALL REELS')
    ? projects
    : projects.filter(p => p.category && p.category.trim().toUpperCase() === activeCategory.trim().toUpperCase());

  return (
    <section id="work" className="py-28 bg-[#070709] relative border-t border-white/5">
      <div id="portfolio" />
      {/* Background Decorative Lighting */}
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-gold-400/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-gold-400 font-mono text-xs tracking-ultra uppercase">
              <Film className="w-3.5 h-3.5" /> SHOWREEL & PORTFOLIO
            </div>
            <h2 className="text-4xl sm:text-6xl font-black tracking-tight text-white uppercase font-sans">
              SELECTED <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-400 via-amber-200 to-white">WORK</span>
            </h2>
            <p className="text-slate-400 text-sm sm:text-base font-sans max-w-xl">
              A selection of edits, experiments and visual stories crafted for brands, creators and modern media platforms.
            </p>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-10 scrollbar-none">
          <span className="text-xs font-mono text-slate-500 uppercase mr-2 flex items-center gap-1">
            <Filter className="w-3 h-3 text-gold-400" /> FILTER:
          </span>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 text-xs font-mono tracking-widest uppercase rounded-full transition-all duration-300 whitespace-nowrap cursor-pointer ${
                activeCategory === cat
                  ? 'bg-gold-400 text-black font-bold shadow-[0_0_20px_rgba(212,175,55,0.4)]'
                  : 'bg-white/5 text-slate-400 hover:text-white hover:bg-white/10 border border-white/5'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Editorial Layout Grid */}
        {filteredProjects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, idx) => (
              <ProjectCard
                key={project.id}
                project={project}
                onSelect={onSelectProject}
                isFeatured={false}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white/5 rounded-2xl border border-white/10">
            <Sparkles className="w-8 h-8 text-gold-400 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-white">No projects found in this category</h3>
            <p className="text-slate-400 text-xs mt-1">Select another category or view all projects.</p>
          </div>
        )}

      </div>
    </section>
  );
};
