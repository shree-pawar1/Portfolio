import React from 'react';
import { Mail, MessageCircle, Instagram, ArrowUpRight, Send, MapPin } from 'lucide-react';
import { profile } from '../data/profile';

export const Contact = () => {
  return (
    <section id="contact" className="py-28 bg-[#070709] relative border-t border-white/5 overflow-hidden">
      {/* Dramatic Backdrop Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-gold-400/5 rounded-full blur-[200px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        <div className="max-w-4xl mx-auto rounded-3xl p-8 sm:p-12 md:p-16 bg-gradient-to-b from-[#12121a] via-[#0b0b10] to-[#070709] border border-white/10 shadow-2xl text-center space-y-8 relative overflow-hidden">
          
          {/* Subtle Top Accent */}
          <div className="w-24 h-1 bg-gold-400 mx-auto rounded-full shadow-[0_0_20px_rgba(212,175,55,0.6)]" />

          <div className="space-y-4">
            <span className="text-xs font-mono tracking-ultra text-gold-400 uppercase font-semibold">
              START A PROJECT
            </span>
            <h2 className="text-4xl sm:text-6xl font-black tracking-tight text-white uppercase font-sans leading-none">
              HAVE A VIDEO <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-amber-100 to-gold-400">
                IN MIND?
              </span>
            </h2>
            <p className="text-xl sm:text-2xl font-semibold text-slate-200 font-sans max-w-xl mx-auto">
              Let's turn it into something worth watching.
            </p>
          </div>

          <p className="text-slate-400 text-sm max-w-md mx-auto font-sans leading-relaxed">
            Available for freelance edits, fashion Reels, creator retainers, and motion design projects worldwide. Based in {profile.location}.
          </p>

          {/* Contact Action Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            
            {/* Email Button */}
            <a
              href={`mailto:${profile.email}`}
              className="group relative inline-flex items-center gap-3 px-8 py-4 text-xs font-bold tracking-widest uppercase text-black bg-gold-400 rounded-full shadow-[0_0_30px_rgba(212,175,55,0.4)] hover:bg-white hover:shadow-[0_0_40px_rgba(255,255,255,0.6)] transition-all duration-300"
            >
              <Mail className="w-4 h-4" />
              <span>EMAIL ME</span>
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            {/* WhatsApp Button */}
            {profile.whatsapp.url && (
              <a
                href={profile.whatsapp.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 px-8 py-4 text-xs font-bold tracking-widest uppercase text-slate-200 bg-white/5 border border-white/10 rounded-full hover:bg-white/10 hover:border-gold-400/50 hover:text-white transition-all duration-300"
              >
                <MessageCircle className="w-4 h-4 text-emerald-400" />
                <span>WHATSAPP</span>
                <ArrowUpRight className="w-4 h-4 text-gold-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            )}

            {/* Instagram Button */}
            <a
              href={profile.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 px-8 py-4 text-xs font-bold tracking-widest uppercase text-slate-200 bg-white/5 border border-white/10 rounded-full hover:bg-white/10 hover:border-gold-400/50 hover:text-white transition-all duration-300"
            >
              <Instagram className="w-4 h-4 text-pink-400" />
              <span>INSTAGRAM</span>
              <ArrowUpRight className="w-4 h-4 text-gold-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

          </div>

          <div className="pt-6 border-t border-white/5 flex items-center justify-center gap-2 text-xs font-mono text-slate-500">
            <MapPin className="w-3.5 h-3.5 text-gold-400" />
            <span>PUNE, INDIA • WORKING GLOBALLY</span>
          </div>

        </div>

      </div>
    </section>
  );
};
