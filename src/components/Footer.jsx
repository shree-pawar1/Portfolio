import React from 'react';
import { ArrowUp, Instagram, Mail, MessageCircle } from 'lucide-react';
import { profile } from '../data/profile';
import { getActiveSocials } from '../data/socials';

export const Footer = () => {
  const activeSocials = getActiveSocials();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="bg-[#050507] border-t border-white/10 py-16 text-slate-400">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-8">
        
        {/* Brand & Title */}
        <div className="space-y-2 text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-2">
            <span className="text-xl font-black tracking-tight text-white font-sans">
              SHRINIVAS PAWAR
            </span>
            <span className="text-gold-400 font-extrabold text-xl">.</span>
          </div>
          <p className="text-xs font-mono text-slate-500 uppercase tracking-widest">
            {profile.title} • {profile.brandName}
          </p>
        </div>

        {/* Quick Social Links */}
        <div className="flex items-center gap-6">
          {activeSocials.map((social) => (
            <a
              key={social.id}
              href={social.url}
              target={social.url.startsWith('http') ? "_blank" : "_self"}
              rel="noopener noreferrer"
              className="text-xs font-mono tracking-widest text-slate-400 hover:text-gold-400 transition-colors uppercase"
            >
              {social.name}
            </a>
          ))}
        </div>

        {/* Copyright & Back to Top */}
        <div className="flex items-center gap-6">
          <p className="text-xs font-mono text-slate-500">
            © 2026 Shrinivas Pawar. All rights reserved.
          </p>
          
          <button
            onClick={scrollToTop}
            className="group flex items-center gap-1.5 text-xs font-mono tracking-widest text-slate-300 hover:text-gold-400 transition-colors cursor-pointer"
          >
            <span>BACK TO TOP</span>
            <ArrowUp className="w-3.5 h-3.5 transition-transform group-hover:-translate-y-1" />
          </button>
        </div>

      </div>
    </footer>
  );
};
