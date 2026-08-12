import React from 'react';
import { profile } from '../data/profile';
import { Sliders, Zap, Film, Disc, Eye, CheckCircle2 } from 'lucide-react';

export const Process = () => {
  return (
    <section className="py-28 bg-[#0b0b10] relative border-t border-white/5 overflow-hidden">
      {/* Background Lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gold-400/5 rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-gold-400 font-mono text-xs tracking-ultra uppercase">
            <Sliders className="w-3.5 h-3.5" /> WORKFLOW & METHODOLOGY
          </div>
          <h2 className="text-4xl sm:text-6xl font-black tracking-tight text-white uppercase font-sans">
            FROM RAW TO <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-400 via-amber-200 to-white">REFINED</span>.
          </h2>
          <p className="text-slate-400 text-sm sm:text-base font-sans">
            Every project undergoes a rigorous five-stage post-production pipeline engineered for visual rhythm, emotional impact, and viewer retention.
          </p>
        </div>

        {/* Timeline Horizontal / Vertical Cards */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
          {profile.process.map((step, index) => (
            <div
              key={step.number}
              className="group relative p-6 rounded-2xl bg-[#12121a] border border-white/10 hover:border-gold-400/50 transition-all duration-500 flex flex-col justify-between"
            >
              {/* Step Top Badge */}
              <div className="flex items-center justify-between mb-6">
                <span className="text-3xl font-extrabold font-mono text-gold-400">
                  {step.number}
                </span>
                <CheckCircle2 className="w-4 h-4 text-slate-600 group-hover:text-gold-400 transition-colors" />
              </div>

              {/* Details */}
              <div className="space-y-2">
                <h3 className="text-lg font-bold text-white font-sans uppercase tracking-tight group-hover:text-gold-400 transition-colors">
                  {step.title}
                </h3>
                <p className="text-[11px] font-mono tracking-wider text-slate-400 uppercase font-semibold">
                  {step.subtitle}
                </p>
                <p className="text-xs text-slate-400 leading-relaxed font-sans pt-2 border-t border-white/5">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
