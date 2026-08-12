import React, { useEffect, useRef, useState } from 'react';
import { X, Film, Clock, Instagram, AlertCircle, ArrowUpRight } from 'lucide-react';

export const VideoPlayerModal = ({ project, onClose }) => {
  const videoRef = useRef(null);
  const [videoError, setVideoError] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [onClose]);

  if (!project) return null;

  // Helper to extract YouTube / Vimeo Embed URL
  const getEmbedUrl = (url, type) => {
    if (type === 'youtube') {
      let videoId = '';
      if (url.includes('youtube.com/watch?v=')) {
        videoId = url.split('v=')[1]?.split('&')[0];
      } else if (url.includes('youtu.be/')) {
        videoId = url.split('youtu.be/')[1]?.split('?')[0];
      } else if (url.includes('youtube.com/shorts/')) {
        videoId = url.split('shorts/')[1]?.split('?')[0];
      }
      return videoId ? `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0` : url;
    }

    if (type === 'vimeo') {
      let videoId = url.split('vimeo.com/')[1]?.split('?')[0];
      return videoId ? `https://player.vimeo.com/video/${videoId}?autoplay=1` : url;
    }

    return url;
  };

  const isEmbed = project.type === 'youtube' || project.type === 'vimeo';
  const embedUrl = isEmbed ? getEmbedUrl(project.video, project.type) : '';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 bg-black/95 backdrop-blur-2xl animate-fadeIn">
      {/* Background overlay click to close */}
      <div 
        className="absolute inset-0 z-0" 
        onClick={onClose} 
        aria-label="Close Video Player"
      />

      {/* Main Player Dialog Box */}
      <div className="relative z-10 w-full max-w-5xl bg-[#0a0a0f] border border-white/15 rounded-3xl overflow-hidden shadow-[0_0_80px_rgba(0,0,0,0.9)] flex flex-col">
        
        {/* Header Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-[#0e0e14]">
          <div className="flex items-center gap-3 truncate">
            <span className="px-3 py-1 text-[10px] font-mono tracking-ultra uppercase text-gold-400 bg-gold-400/10 rounded border border-gold-400/30 flex-shrink-0">
              {project.category}
            </span>
            <h3 className="text-base sm:text-lg font-bold text-white tracking-tight truncate">
              {project.title}
            </h3>
          </div>

          <button
            onClick={onClose}
            className="w-10 h-10 rounded-full bg-white/10 hover:bg-gold-400 hover:text-black text-slate-300 flex items-center justify-center transition-all duration-300 flex-shrink-0 ml-4"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Video Frame */}
        <div className="relative w-full bg-black flex items-center justify-center aspect-video max-h-[70vh]">
          {isEmbed ? (
            <iframe
              src={embedUrl}
              title={project.title}
              className="w-full h-full border-0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : !videoError ? (
            <video
              ref={videoRef}
              src={project.video}
              poster={project.thumbnail}
              onError={() => setVideoError(true)}
              controls
              autoPlay
              playsInline
              className="w-full h-full max-h-[70vh] object-contain"
            >
              Your browser does not support HTML5 video playback.
            </video>
          ) : (
            /* Clean dark luxury state when local MP4 video file is not yet copied */
            <div className="w-full h-full bg-gradient-to-br from-[#12121c] via-[#0a0a0f] to-[#050507] flex flex-col items-center justify-center p-8 text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-white/5 border border-gold-400/30 flex items-center justify-center">
                <Film className="w-8 h-8 text-gold-400" />
              </div>
              <div className="space-y-1">
                <h4 className="text-lg font-bold text-white uppercase tracking-tight">VIDEO FILE PENDING</h4>
                <p className="text-xs text-slate-400 font-mono">
                  Copy your MP4 video file to:
                </p>
                <div className="inline-block bg-white/10 px-4 py-2 rounded font-mono text-gold-400 text-xs border border-white/10 mt-1">
                  public{project.video}
                </div>
              </div>
              <p className="text-[11px] text-slate-500 max-w-md">
                As soon as you place your video inside the folder above, it will automatically play here without any code changes!
              </p>
            </div>
          )}
        </div>

        {/* Player Footer Details */}
        <div className="p-6 bg-[#0c0c12] border-t border-white/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono text-gold-400 font-semibold uppercase">{project.year || '2026'} EDIT</span>
              <span className="text-slate-600">•</span>
              <span className="text-xs text-slate-400 font-mono flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-gold-400" /> {project.duration}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
              {project.description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {project.instagramUrl && (
              <a
                href={project.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-slate-300 hover:text-white hover:bg-white/10 hover:border-gold-400/50 transition-all"
              >
                <Instagram className="w-3.5 h-3.5 text-pink-400" />
                <span>VIEW REEL</span>
                <ArrowUpRight className="w-3 h-3 text-gold-400" />
              </a>
            )}
            
            {project.tags.map((tag, i) => (
              <span
                key={i}
                className="text-[10px] font-mono text-slate-400 bg-white/5 border border-white/10 px-2.5 py-1 rounded"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
