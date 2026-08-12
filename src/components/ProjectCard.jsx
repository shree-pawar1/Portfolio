import React, { useState } from 'react';
import { Play, Clock, ArrowUpRight, Film, Instagram } from 'lucide-react';

export const ProjectCard = ({ project, onSelect, isFeatured = false }) => {
  const [thumbError, setThumbError] = useState(false);
  const isVertical = project.aspectRatio === 'vertical';

  return (
    <div
      onClick={() => onSelect(project)}
      className={`group relative rounded-2xl overflow-hidden bg-[#0e0e14] border border-white/10 hover:border-gold-400/50 transition-all duration-500 cursor-pointer flex flex-col justify-between ${
        isFeatured ? 'lg:col-span-2' : ''
      }`}
    >
      {/* Media Thumbnail Container */}
      <div 
        className={`relative w-full overflow-hidden bg-[#14141d] ${
          isVertical ? 'aspect-[9/14]' : 'aspect-video'
        }`}
      >
        {!thumbError ? (
          <img
            src={project.thumbnail}
            alt={project.title}
            onError={() => setThumbError(true)}
            loading="lazy"
            className="w-full h-full object-cover object-center grayscale contrast-110 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-out"
          />
        ) : (
          /* Sleek fallback when thumbnail image is missing */
          <div className="w-full h-full bg-gradient-to-br from-[#181824] via-[#0e0e14] to-[#08080c] flex flex-col items-center justify-center p-6 text-center">
            <div className="w-14 h-14 rounded-full bg-white/5 border border-gold-400/30 flex items-center justify-center mb-3 group-hover:border-gold-400 group-hover:scale-110 transition-all">
              <Film className="w-6 h-6 text-gold-400" />
            </div>
            <span className="text-xs font-mono text-gold-400 uppercase tracking-widest">{project.title}</span>
            <span className="text-[10px] text-slate-500 font-mono mt-1">Add thumbnail: {project.thumbnail}</span>
          </div>
        )}

        {/* Vignette Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0e0e14] via-black/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-300" />

        {/* Top Badges */}
        <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
          <span className="px-3 py-1 text-[10px] font-mono tracking-ultra uppercase text-gold-400 bg-black/80 backdrop-blur-md rounded border border-gold-400/30">
            {project.category}
          </span>
          <span className="px-2.5 py-1 text-[10px] font-mono tracking-widest text-slate-300 bg-black/70 backdrop-blur-md rounded flex items-center gap-1.5 border border-white/10">
            <Clock className="w-3 h-3 text-gold-400" />
            {project.duration}
          </span>
        </div>

        {/* Center Hover Play Button */}
        <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
          <div className="w-14 h-14 rounded-full bg-gold-400 text-black flex items-center justify-center shadow-[0_0_30px_rgba(212,175,55,0.6)] transform scale-75 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all duration-300">
            <Play className="w-6 h-6 fill-black text-black ml-1" />
          </div>
        </div>
      </div>

      {/* Card Content Footer */}
      <div className="p-6 space-y-3 bg-[#0e0e14] border-t border-white/5 relative z-10 flex-grow flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-2 mb-1">
            <h3 className="text-xl font-bold text-white font-sans group-hover:text-gold-400 transition-colors leading-tight">
              {project.title}
            </h3>
            <div className="flex items-center gap-2">
              {project.instagramUrl && (
                <a
                  href={project.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="p-1 text-slate-400 hover:text-pink-400 transition-colors"
                  title="View Reel on Instagram"
                >
                  <Instagram className="w-4 h-4" />
                </a>
              )}
              <ArrowUpRight className="w-5 h-5 text-slate-500 group-hover:text-gold-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all flex-shrink-0" />
            </div>
          </div>
          <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed font-sans">
            {project.description}
          </p>
        </div>

        {/* Tag pills */}
        <div className="flex flex-wrap gap-1.5 pt-2">
          {project.tags.map((tag, i) => (
            <span
              key={i}
              className="text-[10px] font-mono text-slate-400 bg-white/5 px-2 py-0.5 rounded border border-white/5"
            >
              #{tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};
