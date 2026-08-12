import React, { useState } from 'react';
import { profile } from '../data/profile';
import { MapPin, UserCheck, Film, CheckCircle2 } from 'lucide-react';

export const About = () => {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="about" className="py-28 bg-[#070709] relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column - Image / Visual Frame */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-md aspect-[4/5] rounded-3xl p-1 bg-gradient-to-b from-white/10 via-white/5 to-transparent border border-white/10 shadow-2xl overflow-hidden group">
              <div className="w-full h-full rounded-[22px] overflow-hidden bg-[#0e0e14] relative flex flex-col justify-between p-8">
                
                {!imgError ? (
                  <img
                    src={profile.profileImage}
                    alt={profile.name}
                    onError={() => setImgError(true)}
                    className="absolute inset-0 w-full h-full object-cover grayscale contrast-125 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                  />
                ) : (
                  <div className="absolute inset-0 bg-gradient-to-br from-[#14141d] to-[#08080c] flex flex-col items-center justify-center p-8 text-center">
                    <div className="w-24 h-24 rounded-full bg-white/5 border border-gold-400/30 flex items-center justify-center mb-4 group-hover:border-gold-400 group-hover:scale-110 transition-all">
                      <Film className="w-10 h-10 text-gold-400" />
                    </div>
                    <span className="text-xs font-mono tracking-widest text-gold-400 uppercase font-semibold">
                      SHRINIVAS PAWAR
                    </span>
                    <span className="text-xs text-slate-400 font-mono mt-2 bg-white/5 px-3 py-1 rounded border border-white/10">
                      public/images/profile.jpg
                    </span>
                  </div>
                )}

                <div className="relative z-10 mt-auto pt-32 bg-gradient-to-t from-black via-black/80 to-transparent p-4 -mx-8 -mb-8">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-mono tracking-widest text-gold-400 uppercase">
                        LOCATION
                      </p>
                      <p className="text-sm font-bold text-white flex items-center gap-1.5 mt-0.5">
                        <MapPin className="w-4 h-4 text-gold-400" /> {profile.location}
                      </p>
                    </div>
                    <span className="px-3 py-1 text-[10px] font-mono tracking-widest uppercase bg-gold-400/10 rounded text-gold-400 border border-gold-400/30">
                      AVAILABLE
                    </span>
                  </div>
                </div>

              </div>
            </div>
          </div>

          {/* Right Column - Bio & Philosophy */}
          <div className="lg:col-span-7 space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-gold-400 font-mono text-xs tracking-ultra uppercase">
              <UserCheck className="w-3.5 h-3.5" /> BACKGROUND & FOCUS
            </div>

            <div className="space-y-4">
              <h2 className="text-4xl sm:text-6xl font-black tracking-tight text-white uppercase font-sans leading-none">
                THE EDITOR BEHIND <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-400 via-amber-200 to-white">
                  THE CUTS.
                </span>
              </h2>
            </div>

            <div className="space-y-4 text-slate-300 text-base sm:text-lg leading-relaxed font-sans font-normal">
              <p>{profile.bio}</p>
            </div>

            {/* Core Values */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-white/10">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-gold-400 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-white uppercase font-mono">Retention First</h4>
                  <p className="text-xs text-slate-400 mt-0.5">Hooks and cuts engineered for maximum viewer watch time.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-gold-400 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-white uppercase font-mono">Editorial Aesthetic</h4>
                  <p className="text-xs text-slate-400 mt-0.5">Fashion-grade visual polish, typography, and grain.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-gold-400 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-white uppercase font-mono">Audio Precision</h4>
                  <p className="text-xs text-slate-400 mt-0.5">Layered sound effects, hit swooshes, and music sync.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-gold-400 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-white uppercase font-mono">Direct Communication</h4>
                  <p className="text-xs text-slate-400 mt-0.5">Clear timelines, fast revisions, and clean file handoffs.</p>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
