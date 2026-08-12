import React, { useState } from 'react';
import { Play, ArrowUpRight, MapPin, Film, Disc } from 'lucide-react';
import { profile } from '../data/profile';

export const Hero = ({ onOpenShowreel }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-32 pb-20 overflow-hidden bg-[#070709]">
      {/* Background Subtle Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gold-400/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[350px] h-[350px] bg-white/5 rounded-full blur-[100px] pointer-events-none" />
      
      {/* Cinematic Grid Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_40%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Main Content Column */}
          <div className="lg:col-span-8 space-y-8 text-left">
            
            {/* Top Eyebrow Tag */}
            <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gold-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-gold-400"></span>
              </span>
              <span className="text-xs font-mono tracking-ultra text-slate-300 uppercase font-semibold">
                FREELANCE VIDEO EDITOR
              </span>
              <span className="text-white/20">|</span>
              <span className="text-xs font-mono tracking-widest text-slate-400 uppercase flex items-center gap-1">
                <MapPin className="w-3 h-3 text-gold-400" /> {profile.location}
              </span>
            </div>

            {/* Name Heading */}
            <div>
              <h1 className="text-5xl sm:text-7xl lg:text-8xl font-extrabold tracking-tight text-white font-sans uppercase leading-none">
                SHRINIVAS<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-200 to-slate-500">
                  PAWAR
                </span>
                <span className="text-gold-400 font-serif font-light text-6xl sm:text-8xl">.</span>
              </h1>
              <p className="mt-3 text-sm font-mono text-gold-400 tracking-widest uppercase flex items-center gap-2">
                <Disc className="w-4 h-4 animate-spin text-gold-400" /> BRAND: {profile.brandName.toUpperCase()}
              </p>
            </div>

            {/* Core Headline Statement */}
            <h2 className="text-xl sm:text-3xl font-bold tracking-tight text-slate-100 max-w-2xl font-sans leading-snug">
              {profile.tagline}
            </h2>

            {/* Supporting Text */}
            <p className="text-base sm:text-lg text-slate-400 max-w-xl font-sans font-normal leading-relaxed">
              {profile.supportingText}
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <button
                onClick={onOpenShowreel}
                className="group relative inline-flex items-center gap-3 px-8 py-4 text-xs font-bold tracking-widest uppercase text-black bg-gold-400 rounded-full overflow-hidden transition-all duration-300 hover:bg-white hover:shadow-[0_0_35px_rgba(212,175,55,0.4)] cursor-pointer"
              >
                <div className="w-7 h-7 rounded-full bg-black/20 flex items-center justify-center transition-transform group-hover:scale-110">
                  <Play className="w-3.5 h-3.5 fill-black text-black ml-0.5" />
                </div>
                <span>WATCH SHOWREEL</span>
              </button>

              <a
                href={profile.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-4 text-xs font-bold tracking-widest uppercase text-slate-200 bg-white/5 border border-white/10 rounded-full hover:bg-white/10 hover:border-gold-400/50 hover:text-white transition-all duration-300 backdrop-blur-sm"
              >
                <span>VIEW LOWKYISM</span>
                <ArrowUpRight className="w-4 h-4 text-gold-400" />
              </a>
            </div>

          </div>

          {/* Profile Photo Frame */}
          <div className="lg:col-span-4 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-xs sm:max-w-sm aspect-[4/5] rounded-2xl p-1 bg-gradient-to-b from-white/15 via-white/5 to-transparent border border-white/10 backdrop-blur-xl shadow-2xl group">
              <div className="w-full h-full rounded-[14px] overflow-hidden bg-[#0c0c10] relative flex flex-col justify-between p-6">
                
                {!imgError ? (
                  <img
                    src={profile.profileImage}
                    alt={profile.name}
                    onError={() => setImgError(true)}
                    className="absolute inset-0 w-full h-full object-cover grayscale contrast-125 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                  />
                ) : (
                  // Clean Fallback when profile.jpg is missing
                  <div className="absolute inset-0 bg-gradient-to-br from-[#14141d] to-[#08080c] flex flex-col items-center justify-center p-6 text-center border border-white/5">
                    <div className="w-20 h-20 rounded-full bg-white/5 border border-gold-400/30 flex items-center justify-center mb-4 group-hover:scale-110 group-hover:border-gold-400 transition-all">
                      <Film className="w-8 h-8 text-gold-400" />
                    </div>
                    <span className="text-xs font-mono tracking-widest text-gold-400 uppercase mb-1">ADD PROFILE PHOTO</span>
                    <span className="text-[11px] text-slate-400 font-mono bg-white/5 px-2.5 py-1 rounded border border-white/10">
                      public/images/profile.jpg
                    </span>
                  </div>
                )}

                {/* Overlay Details */}
                <div className="relative z-10 mt-auto pt-32 bg-gradient-to-t from-black via-black/80 to-transparent p-4 -mx-6 -mb-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-mono tracking-wider text-gold-400 uppercase font-semibold">
                        {profile.brandName}
                      </p>
                      <h3 className="text-base font-bold text-white tracking-tight">
                        {profile.name}
                      </h3>
                    </div>
                    <span className="px-2.5 py-1 text-[10px] font-mono tracking-widest uppercase bg-white/10 rounded border border-white/10 text-slate-300">
                      EDITING
                    </span>
                  </div>
                </div>

              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
