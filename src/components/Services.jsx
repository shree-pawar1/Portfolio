import React from 'react';
import { services } from '../data/services';
import { Film, Instagram, Sparkles, Layers, Palette, Volume2, Type, Share2 } from 'lucide-react';

const iconMap = {
  Film,
  Instagram,
  Sparkles,
  Layers,
  Palette,
  Volume2,
  Type,
  Share2
};

export const Services = () => {
  return (
    <section id="services" className="py-28 bg-[#070709] relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header */}
        <div className="space-y-3 mb-16 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-gold-400 font-mono text-xs tracking-ultra uppercase">
            <Sparkles className="w-3.5 h-3.5" /> CAPABILITIES & SCOPE
          </div>
          <h2 className="text-4xl sm:text-6xl font-black tracking-tight text-white uppercase font-sans">
            WHAT I <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-400 to-slate-200">DO</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base font-sans">
            Tailored post-production solutions crafted specifically for short-form retention, luxury brand aesthetics, and social dominance.
          </p>
        </div>

        {/* Services List Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((service) => {
            const IconComponent = iconMap[service.icon] || Film;
            return (
              <div
                key={service.id}
                className="group relative p-8 rounded-2xl bg-[#0e0e14] border border-white/10 hover:border-gold-400/50 transition-all duration-500 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-mono font-extrabold text-gold-400">
                      {service.id}
                    </span>
                    <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-300 group-hover:bg-gold-400 group-hover:text-black group-hover:border-gold-400 transition-all duration-300">
                      <IconComponent className="w-5 h-5" />
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-white font-sans group-hover:text-gold-400 transition-colors">
                    {service.title}
                  </h3>

                  <p className="text-slate-400 text-xs sm:text-sm leading-relaxed font-sans">
                    {service.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 pt-6 border-t border-white/5 mt-6">
                  {service.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="text-[10px] font-mono text-slate-400 bg-white/5 px-2.5 py-1 rounded border border-white/5"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
