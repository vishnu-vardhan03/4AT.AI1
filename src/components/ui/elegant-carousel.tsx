import React, { useState, useEffect, useRef, useCallback } from 'react';

interface SlideData {
  title: string;
  subtitle: string;
  description: string;
  accent: string;
  imageUrl: string;
}

interface ElegantCarouselProps {
  slides?: SlideData[];
}

const defaultSlides: SlideData[] = [
  {
    title: 'Venetian Dusk',
    subtitle: 'Autumn / Winter Collection',
    description: 'Where ancient architecture meets the dying light — a palette drawn from terracotta, aged stone, and the shimmering canals of Venice at twilight.',
    accent: '#C4956A',
    imageUrl: 'https://images.unsplash.com/photo-1534113414509-0eec2bfb493f?w=900&h=1200&fit=crop&q=80',
  },
  {
    title: 'Nordic Silence',
    subtitle: 'Spring / Summer Collection',
    description: 'Inspired by the vast stillness of Scandinavian fjords — clean lines, muted tones, and the quiet power of unadorned beauty.',
    accent: '#8BA7B8',
    imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=900&h=1200&fit=crop&q=80',
  },
  {
    title: 'Kyoto Garden',
    subtitle: 'Resort Collection',
    description: 'Moss-covered pathways and paper lanterns — an ode to the meditative elegance of Japanese garden design and its timeless restraint.',
    accent: '#7A9E7E',
    imageUrl: 'https://images.unsplash.com/photo-1528164344705-47542687000d?w=900&h=1200&fit=crop&q=80',
  },
  {
    title: 'Saharan Gold',
    subtitle: 'Capsule Collection',
    description: 'The desert reveals its secrets at dawn — liquid gold spilling across endless dunes, textures carved by centuries of wind and time.',
    accent: '#D4A955',
    imageUrl: 'https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=900&h=1200&fit=crop&q=80',
  },
];

export default function ElegantCarousel({ slides = defaultSlides }: ElegantCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const progressRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);
  const SLIDE_DURATION = 6000;
  const TRANSITION_DURATION = 800;

  const goToSlide = useCallback(
    (index: number) => {
      if (isTransitioning || index === currentIndex) return;
      setIsTransitioning(true);
      setProgress(0);
      setTimeout(() => {
        setCurrentIndex(index);
        setTimeout(() => setIsTransitioning(false), 50);
      }, TRANSITION_DURATION / 2);
    },
    [isTransitioning, currentIndex]
  );

  const goNext = useCallback(() => {
    const nextIndex = (currentIndex + 1) % slides.length;
    goToSlide(nextIndex);
  }, [currentIndex, goToSlide, slides.length]);

  const goPrev = useCallback(() => {
    const prevIndex = (currentIndex - 1 + slides.length) % slides.length;
    goToSlide(prevIndex);
  }, [currentIndex, goToSlide, slides.length]);

  useEffect(() => {
    if (isPaused) return;
    progressRef.current = setInterval(() => {
      setProgress((prev) => (prev >= 100 ? 100 : prev + 100 / (SLIDE_DURATION / 50)));
    }, 50);
    intervalRef.current = setInterval(goNext, SLIDE_DURATION);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      if (progressRef.current) clearInterval(progressRef.current);
    };
  }, [currentIndex, isPaused, goNext]);

  const handleTouchStart = (e: React.TouchEvent) => { touchStartX.current = e.targetTouches[0].clientX; };
  const handleTouchMove = (e: React.TouchEvent) => { touchEndX.current = e.targetTouches[0].clientX; };
  const handleTouchEnd = () => {
    const diff = touchStartX.current - touchEndX.current;
    if (Math.abs(diff) > 60) { diff > 0 ? goNext() : goPrev(); }
  };

  const currentSlide = slides[currentIndex];

  return (
    <div
      className="relative w-full overflow-hidden rounded-xl bg-card"
      style={{ minHeight: '500px' }}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      {/* Background wash */}
      <div
        className="absolute inset-0 transition-all duration-700 pointer-events-none"
        style={{ background: `radial-gradient(ellipse at 70% 50%, ${currentSlide.accent}18 0%, transparent 70%)` }}
      />

      <div className="relative flex flex-col md:flex-row h-full min-h-[500px]">
        {/* Text Content */}
        <div className="flex-1 flex items-center p-8 md:p-12">
          <div className="max-w-md">
            <div className={`flex items-center gap-3 mb-6 transition-all duration-500 ${isTransitioning ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'}`}>
              <span className="w-8 h-px bg-muted-foreground" />
              <span className="text-xs font-sans tracking-widest text-muted-foreground uppercase">
                {String(currentIndex + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
              </span>
            </div>
            <h2 className={`text-3xl md:text-4xl font-bold text-foreground mb-3 transition-all duration-500 delay-75 ${isTransitioning ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'}`}>
              {currentSlide.title}
            </h2>
            <p className={`text-sm font-sans font-semibold uppercase tracking-wider mb-4 transition-all duration-500 delay-100 ${isTransitioning ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'}`} style={{ color: currentSlide.accent }}>
              {currentSlide.subtitle}
            </p>
            <p className={`text-muted-foreground text-sm font-sans leading-relaxed mb-8 transition-all duration-500 delay-150 ${isTransitioning ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'}`}>
              {currentSlide.description}
            </p>
            {/* Nav Arrows */}
            <div className="flex items-center gap-3">
              <button onClick={goPrev} className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-foreground transition-colors" aria-label="Previous">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M19 12H5M12 19l-7-7 7-7" /></svg>
              </button>
              <button onClick={goNext} className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-foreground transition-colors" aria-label="Next">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
              </button>
            </div>
          </div>
        </div>

        {/* Image */}
        <div className="flex-1 relative min-h-[300px] md:min-h-0">
          <div className={`absolute inset-4 md:inset-6 rounded-lg overflow-hidden transition-all duration-500 ${isTransitioning ? 'opacity-0 scale-95' : 'opacity-100 scale-100'}`}>
            <img src={currentSlide.imageUrl} alt={currentSlide.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0" style={{ background: `linear-gradient(135deg, ${currentSlide.accent}22 0%, transparent 50%)` }} />
          </div>
          {/* Decorative corners */}
          <div className="absolute top-2 left-2 w-6 h-6 border-t-2 border-l-2 rounded-tl-sm transition-colors duration-500" style={{ borderColor: currentSlide.accent }} />
          <div className="absolute bottom-2 right-2 w-6 h-6 border-b-2 border-r-2 rounded-br-sm transition-colors duration-500" style={{ borderColor: currentSlide.accent }} />
        </div>
      </div>

      {/* Progress Indicators */}
      <div className="absolute bottom-0 left-0 right-0 flex gap-1 px-8 pb-4">
        {slides.map((slide, index) => (
          <button key={index} onClick={() => goToSlide(index)} className="flex-1 group" aria-label={`Go to ${slide.title}`}>
            <div className="h-0.5 w-full bg-border rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-100"
                style={{
                  width: index === currentIndex ? `${progress}%` : index < currentIndex ? '100%' : '0%',
                  backgroundColor: index === currentIndex ? currentSlide.accent : 'hsl(var(--muted-foreground))',
                }}
              />
            </div>
            <span className="block mt-1 text-[10px] font-sans text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity truncate">
              {slide.title}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
