import React from 'react';
import { Instagram, ArrowUpRight, Sparkles, Eye, Heart, MessageCircle, Repeat2, Share2 } from 'lucide-react';
import { profile } from '../data/profile';

export const Lowkyism = () => {
  const editorialVisuals = [
    {
      id: "lowky-2",
      title: "EDITORIAL EDIT 02",
      tag: "GRAIN & COLOR",
      image: "/lowkyism/lowky2.jpeg",
      views: "862k",
      likes: "55.1k",
      comments: "126",
      reposts: "1.4k",
      shares: "20.5k"
    },
    {
      id: "lowky-3",
      title: "EDITORIAL EDIT 03",
      tag: "SHORT-FORM",
      image: "/lowkyism/lowky3.jpeg",
      views: "721k",
      likes: "81.4k",
      comments: "1249",
      reposts: "3.9k",
      shares: "30.7k"
    },
    {
      id: "lowky-1",
      title: "EDITORIAL EDIT 01",
      tag: "FASHION",
      image: "/lowkyism/lowky1.jpeg",
      views: "283k",
      likes: "27.5k",
      comments: "79",
      reposts: "1k",
      shares: "7k"
    }
  ];

  return (
    <section id="lowkyism" className="py-28 bg-[#0b0b10] relative border-t border-white/5 overflow-hidden">
      {/* Glow Effects */}
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-gold-400/5 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text & Brand Presentation Column */}
          <div className="lg:col-span-5 space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-gold-400 font-mono text-xs tracking-ultra uppercase">
              <Sparkles className="w-3.5 h-3.5" /> CREATIVE BRAND & LAB
            </div>

            <div className="space-y-3">
              <h2 className="text-5xl sm:text-7xl font-extrabold tracking-tight text-white uppercase font-sans leading-none">
                LOWKY<span className="text-gold-400 font-serif font-normal italic">ISM</span>
              </h2>
              <p className="text-sm font-mono text-gold-400 tracking-widest uppercase flex items-center gap-2">
                <Instagram className="w-4 h-4 text-gold-400" /> {profile.instagram.username}
              </p>
            </div>

            <p className="text-slate-300 text-base sm:text-lg leading-relaxed font-sans font-normal border-l-2 border-gold-400 pl-5 py-1">
              A fashion-focused creative page where I experiment with visual storytelling, editing, aesthetics and short-form content.
            </p>

            <div className="pt-2">
              <a
                href={profile.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 px-8 py-4 text-xs font-bold tracking-widest uppercase text-black bg-gold-400 rounded-full shadow-[0_0_30px_rgba(212,175,55,0.3)] hover:bg-white hover:shadow-[0_0_40px_rgba(255,255,255,0.5)] transition-all duration-300"
              >
                <Instagram className="w-4 h-4" />
                <span>VISIT INSTAGRAM</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>

          {/* Right Editorial Grid Composition */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-6">
            {editorialVisuals.map((item) => (
              <div key={item.id} className="flex flex-col gap-2.5 group">
                {/* Image Container */}
                <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-[#14141d] border border-white/10 group-hover:border-gold-400/50 transition-all duration-500 shadow-xl">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-full object-cover grayscale contrast-125 group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700"
                  />

                  {/* Vignette Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent opacity-80 group-hover:opacity-50 transition-opacity" />

                  {/* Text Badge Overlay */}
                  <div className="absolute inset-x-0 bottom-0 p-4 z-10 flex flex-col justify-end">
                    <span className="text-[10px] font-mono tracking-widest text-gold-400 uppercase">
                      {item.tag}
                    </span>
                    <h4 className="text-xs font-bold text-white tracking-wider font-mono mt-0.5">
                      {item.title}
                    </h4>
                  </div>
                </div>

                {/* Engagement Stats Bar */}
                <div className="flex items-center justify-between px-2.5 py-2 rounded-xl bg-white/5 border border-white/10 text-[10px] font-mono text-slate-300">
                  <span title="Views" className="flex items-center gap-1">
                    <Eye className="w-3 h-3 text-gold-400" />
                    <span>{item.views}</span>
                  </span>
                  <span title="Likes" className="flex items-center gap-1">
                    <Heart className="w-3 h-3 text-rose-400 fill-rose-400/20" />
                    <span>{item.likes}</span>
                  </span>
                  <span title="Comments" className="flex items-center gap-1">
                    <MessageCircle className="w-3 h-3 text-sky-400" />
                    <span>{item.comments}</span>
                  </span>
                  <span title="Reposts" className="flex items-center gap-1">
                    <Repeat2 className="w-3 h-3 text-emerald-400" />
                    <span>{item.reposts}</span>
                  </span>
                  <span title="Shares" className="flex items-center gap-1">
                    <Share2 className="w-3 h-3 text-purple-400" />
                    <span>{item.shares}</span>
                  </span>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};
