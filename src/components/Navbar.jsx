import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, Film } from 'lucide-react';
import { profile } from '../data/profile';

export const Navbar = ({ onOpenShowreel }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'WORK', href: '#work' },
    { name: 'ABOUT', href: '#about' },
    { name: 'SERVICES', href: '#services' },
    { name: 'LOWKYISM', href: '#lowkyism' },
    { name: 'CONTACT', href: '#contact' },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-[#070709]/90 backdrop-blur-md border-b border-white/10 py-4 shadow-2xl' 
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Brand Logo */}
        <a 
          href="#" 
          className="group flex items-center gap-2 text-2xl font-black tracking-tight text-white font-sans"
        >
          <span className="group-hover:text-gold-400 transition-colors">SP</span>
          <span className="text-gold-400 font-extrabold group-hover:scale-125 transition-transform inline-block">.</span>
          <span className="hidden sm:inline-block text-xs font-mono tracking-widest text-slate-400 font-normal uppercase pl-2 border-l border-white/10">
            {profile.brandName}
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-xs font-semibold tracking-widest text-slate-300 hover:text-gold-400 transition-colors py-1 relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-gold-400 hover:after:w-full after:transition-all after:duration-300"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Action CTA */}
        <div className="hidden md:flex items-center gap-4">
          <a
            href="#contact"
            className="group relative inline-flex items-center justify-center px-5 py-2.5 text-xs font-bold tracking-widest uppercase text-black bg-white rounded-full overflow-hidden transition-all duration-300 hover:bg-gold-400 hover:shadow-[0_0_20px_rgba(212,175,55,0.4)]"
          >
            <span>LET'S WORK</span>
            <ArrowUpRight className="w-3.5 h-3.5 ml-1.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 text-slate-300 hover:text-white focus:outline-none"
          aria-label="Toggle Navigation Menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6 text-gold-400" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Slide-down Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-[#070709]/98 border-b border-white/10 backdrop-blur-xl px-6 py-8 shadow-2xl animate-fadeIn">
          <nav className="flex flex-col gap-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-lg font-bold tracking-widest text-slate-200 hover:text-gold-400 transition-colors flex items-center justify-between border-b border-white/5 pb-3"
              >
                <span>{link.name}</span>
                <span className="text-xs text-slate-500 font-mono">→</span>
              </a>
            ))}
            <div className="pt-4 flex flex-col gap-3">
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center px-6 py-3.5 text-xs font-bold tracking-widest uppercase text-black bg-gold-400 rounded-full shadow-lg"
              >
                LET'S WORK
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
