import React, { lazy, Suspense, useEffect, useRef, useState, ReactNode } from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';

const OurStory          = lazy(() => import('@/components/company/OurStory').then(m => ({ default: m.OurStory })));
const MissionVision     = lazy(() => import('@/components/company/MissionVision').then(m => ({ default: m.MissionVision })));
const CoreValues        = lazy(() => import('@/components/company/CoreValues').then(m => ({ default: m.CoreValues })));
const WhyChoose         = lazy(() => import('@/components/company/WhyChoose').then(m => ({ default: m.WhyChoose })));
const AIRevolution      = lazy(() => import('@/components/company/AIRevolution').then(m => ({ default: m.AIRevolution })));
const PartnerBenefits   = lazy(() => import('@/components/company/PartnerBenefits').then(m => ({ default: m.PartnerBenefits })));
const CompanyTimeline   = lazy(() => import('@/components/company/CompanyTimeline').then(m => ({ default: m.CompanyTimeline })));
const Careers           = lazy(() => import('@/components/company/Careers').then(m => ({ default: m.Careers })));
const OpenRoles         = lazy(() => import('@/components/company/OpenRoles').then(m => ({ default: m.OpenRoles })));
const LifeAt4AT         = lazy(() => import('@/components/company/LifeAt4AT').then(m => ({ default: m.LifeAt4AT })));
const OfficeMap         = lazy(() => import('@/components/company/OfficeMap').then(m => ({ default: m.OfficeMap })));

// Renders immediately with a fixed height placeholder until visible
const LazySection = ({ children, minHeight = '400px' }: { children: ReactNode; minHeight?: string }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.disconnect(); } },
      { rootMargin: '800px' } // preload aggressively
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} style={{ minHeight: visible ? undefined : minHeight }}>
      {visible && <Suspense fallback={<div style={{ minHeight }} />}>{children}</Suspense>}
    </div>
  );
};

const VIDEO_SRC = "/lovable-uploads/SBS_2025_1080p_20Mbps_AAC (online-video-cutter.com).mp4";

const AboutHero = () => {
  const bgVideoRef = useRef<HTMLVideoElement>(null);
  const fullVideoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  const handlePlay = () => {
    setPlaying(true);
    setTimeout(() => {
      if (fullVideoRef.current) {
        fullVideoRef.current.muted = false;
        fullVideoRef.current.play();
      }
    }, 50);
  };

  const handleClose = () => {
    setPlaying(false);
    if (fullVideoRef.current) {
      fullVideoRef.current.pause();
      fullVideoRef.current.currentTime = 0;
    }
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape' && playing) handleClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [playing]);

  return (
    <section className="relative w-full h-screen min-h-[600px] overflow-hidden flex items-center justify-center">
      {/* Background video — always mounted */}
      <video
        ref={bgVideoRef}
        src={VIDEO_SRC}
        autoPlay
        muted
        loop
        playsInline
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Full video — fades in over background when playing */}
      <video
        ref={fullVideoRef}
        src={VIDEO_SRC}
        playsInline
        controls
        onEnded={handleClose}
        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
          playing ? 'opacity-100 z-20' : 'opacity-0 z-[-1]'
        }`}
      />

      {/* Dark overlay — hidden when playing */}
      <div className={`absolute inset-0 bg-black/55 transition-opacity duration-500 z-10 ${
        playing ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`} />

      {/* Content — hidden when playing */}
      <div className={`relative z-10 max-w-4xl mx-auto px-4 md:px-6 text-center pt-16 transition-opacity duration-500 ${
        playing ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}>
        <p className="text-primary font-sans text-sm font-semibold uppercase tracking-widest mb-4">About Us</p>
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">About Our Company</h1>
        <p className="text-white/80 text-lg md:text-xl max-w-2xl mx-auto font-sans mb-10">
          At 4AT.AI, our people are our greatest strength. We bring together
          decades of expertise in Accounting, Audit, Assurance, Advisory,
          Legal, and Technology.
        </p>
        <button
          onClick={handlePlay}
          className="inline-flex items-center gap-3 px-7 py-3.5 rounded-full bg-white/15 hover:bg-white/25 border border-white/40 text-white font-semibold text-sm font-sans backdrop-blur-sm transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-white/60"
          aria-label="Play video"
        >
          <span className="flex items-center justify-center w-7 h-7 rounded-full bg-white text-black text-xs">▶</span>
          Play Video
        </button>
      </div>

      {/* Close button — visible only when playing */}
      {playing && (
        <button
          onClick={handleClose}
          className="absolute top-20 right-6 z-30 text-white bg-black/50 hover:bg-black/80 rounded-full w-9 h-9 flex items-center justify-center text-lg transition-colors focus:outline-none focus:ring-2 focus:ring-white"
          aria-label="Close video"
        >
          ✕
        </button>
      )}
    </section>
  );
};

const Company = () => {
  useEffect(() => {
    const scrollToHash = () => {
      const hash = window.location.hash.replace('#', '');
      if (!hash) return;
      let attempts = 0;
      const tryScroll = () => {
        const el = document.getElementById(hash);
        if (el) {
          setTimeout(() => el.scrollIntoView({ behavior: 'smooth' as ScrollBehavior }), 50);
        } else if (attempts < 200) {
          attempts++;
          setTimeout(tryScroll, 100);
        }
      };
      tryScroll();
    };

    scrollToHash();
    window.addEventListener('hashchange', scrollToHash);
    return () => window.removeEventListener('hashchange', scrollToHash);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <AboutHero />

        <LazySection minHeight="500px"><OurStory /></LazySection>
        <LazySection minHeight="400px"><MissionVision /></LazySection>
        <LazySection minHeight="400px"><CoreValues /></LazySection>
        <LazySection minHeight="400px"><WhyChoose /></LazySection>
        <LazySection minHeight="400px"><AIRevolution /></LazySection>
        <LazySection minHeight="400px"><PartnerBenefits /></LazySection>
        <LazySection minHeight="400px"><CompanyTimeline /></LazySection>
        <LazySection minHeight="500px"><Careers /></LazySection>
        <LazySection minHeight="300px"><OpenRoles /></LazySection>
        <LazySection minHeight="500px"><LifeAt4AT /></LazySection>
        <LazySection minHeight="400px"><OfficeMap /></LazySection>
      </main>
      <Footer />
    </div>
  );
};

export default Company;
