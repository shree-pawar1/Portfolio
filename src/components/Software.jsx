import React from 'react';
import { profile } from '../data/profile';
import { Cpu, Film, Sparkles, Palette, Image, Zap } from 'lucide-react';

const softwareIconMap = {
  Film,
  Sparkles,
  Palette,
  Image,
  Zap
};

export const Software = () => {
  return (
    <section className="py-20 bg-[#0b0b10] relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-gold-400 font-mono text-xs tracking-ultra uppercase mb-2">
              <Cpu className="w-3.5 h-3.5" /> POST-PRODUCTION TOOLKIT
            </div>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white uppercase font-sans">
              SOFTWARE & <span className="text-gold-400">TOOLS</span>
            </h2>
          </div>
          <p className="text-xs font-mono text-slate-400 max-w-sm">
            Industry standard NLEs, motion suites, and color platforms used daily.
          </p>
        </div>

        {/* Software Cards Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {profile.software.map((sw, idx) => {
            const IconComp = softwareIconMap[sw.icon] || Film;
            return (
              <div
                key={idx}
                className="group p-6 rounded-2xl bg-[#12121a] border border-white/10 hover:border-gold-400/50 hover:bg-[#161622] transition-all duration-300 flex flex-col justify-between"
              >
                <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gold-400 group-hover:scale-110 group-hover:bg-gold-400 group-hover:text-black transition-all duration-300 mb-6">
                  <IconComp className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white font-sans group-hover:text-gold-400 transition-colors">
                    {sw.name}
                  </h3>
                  <p className="text-[11px] font-mono text-slate-400 mt-1 uppercase">
                    {sw.level}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
