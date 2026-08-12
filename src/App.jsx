import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Showreel } from './components/Showreel';
import { VideoPlayerModal } from './components/VideoPlayerModal';
import { Lowkyism } from './components/Lowkyism';
import { Services } from './components/Services';
import { Process } from './components/Process';
import { About } from './components/About';
import { Software } from './components/Software';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { profile } from './data/profile';
import { projects } from './data/projects';

export function App() {
  const [selectedProject, setSelectedProject] = useState(null);

  // Open Showreel modal playing public/videos/showreel.mp4
  const handleOpenShowreel = () => {
    setSelectedProject({
      id: "showreel-main",
      title: "SHRINIVAS PAWAR — OFFICIAL SHOWREEL",
      category: "SHOWREEL",
      description: "Featured showreel highlighting short-form fashion, lifestyle, motion graphics, and social media edits.",
      video: profile.showreelVideo || "/videos/showreel.mp4",
      thumbnail: "/images/profile.jpg",
      type: "local",
      duration: "1:00",
      year: "2026",
      tags: ["Showreel", "Fashion", "Reels", "Motion"]
    });
  };

  return (
    <div className="min-h-screen bg-[#070709] text-slate-100 flex flex-col font-sans selection:bg-gold-400 selection:text-black">
      {/* Navigation Bar */}
      <Navbar onOpenShowreel={handleOpenShowreel} />

      {/* Main Content Sections */}
      <main className="flex-grow">
        <Hero onOpenFeaturedVideo={handleOpenShowreel} />
        <Showreel onSelectProject={(project) => setSelectedProject(project)} />
        <Lowkyism />
        <Services />
        <Process />
        <About />
        <Software />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />

      {/* Video Modal Lightbox Player */}
      {selectedProject && (
        <VideoPlayerModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </div>
  );
}

export default App;
