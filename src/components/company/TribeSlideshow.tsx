import { useEffect, useRef, useState, useCallback } from 'react';

const SLIDES = [
  { image: '/lovable-uploads/83th image.png',  label: 'Our Tribe' },
  { image: '/lovable-uploads/85th image.png',  label: 'Core Operations' },
  { image: '/lovable-uploads/86th image.png',  label: 'Innovation & Growth' },
  { image: '/lovable-uploads/87th image.png',  label: 'The Visionaries' },
  { image: '/lovable-uploads/88th image.png',  label: 'Team Spirit' },
  { image: '/lovable-uploads/90th image.png',  label: 'The Innovation Hub' },
  { image: '/lovable-uploads/91th image.png',  label: 'People First' },
  { image: '/lovable-uploads/92th image.png',  label: 'Building Together' },
  { image: '/lovable-uploads/94th image.png',  label: 'Driven by Purpose' },
  { image: '/lovable-uploads/95th image.png',  label: 'One Team' },
];

const INTERVAL = 5000;

export const TribeSlideshow = () => {
  const [current, setCurrent]   = useState(0);
  const [prev, setPrev]         = useState<number | null>(null);
  const [paused, setPaused]     = useState(false);
  const [progress, setProgress] = useState(0);
  const timerRef                = useRef<ReturnType<typeof setInterval> | null>(null);
  const progressRef             = useRef<ReturnType<typeof setInterval> | null>(null);
  const startRef                = useRef(Date.now());

  const goTo = (i: number) => {
    setPrev(current);
    setCurrent(i);
    setProgress(0);
    startRef.current = Date.now();
  };

  const advance = useCallback(() => goTo((current + 1) % SLIDES.length), [current]);

  useEffect(() => {
    if (paused) { clearInterval(timerRef.current!); return; }
    timerRef.current = setInterval(advance, INTERVAL);
    return () => clearInterval(timerRef.current!);
  }, [paused, advance]);

  useEffect(() => {
    if (paused) { clearInterval(progressRef.current!); return; }
    startRef.current = Date.now();
    setProgress(0);
    progressRef.current = setInterval(() => {
      setProgress(Math.min(((Date.now() - startRef.current) / INTERVAL) * 100, 100));
    }, 30);
    return () => clearInterval(progressRef.current!);
  }, [paused, current]);

  return (
    <div className="relative w-full h-screen min-h-[600px] overflow-hidden bg-black">

      {/* Slides */}
      {SLIDES.map((slide, i) => (
        <div
          key={i}
          className="absolute inset-0 transition-opacity duration-1000"
          style={{ opacity: i === current ? 1 : 0, zIndex: i === current ? 2 : i === prev ? 1 : 0 }}
        >
          <img
            src={slide.image}
            alt={slide.label}
            className="w-full h-full object-cover object-center"
            style={{ animation: i === current ? 'tribeKenBurns 7s ease-out forwards' : 'none' }}
          />
        </div>
      ))}

      {/* Left-to-right dark gradient */}
      <div
        className="absolute inset-0 z-10 pointer-events-none"
        style={{ background: 'linear-gradient(to right, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.35) 55%, transparent 100%)' }}
      />
      {/* Bottom fade */}
      <div
        className="absolute inset-x-0 bottom-0 h-48 z-10 pointer-events-none"
        style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.7), transparent)' }}
      />

      {/* Static text — bottom left */}
      <div className="absolute bottom-32 left-8 md:left-14 z-20 max-w-xl">
        <p className="text-white/55 text-xs font-semibold uppercase tracking-widest mb-3 font-sans">
          {SLIDES[current].label}
        </p>
        <h2
          className="text-4xl md:text-6xl font-black text-white leading-tight mb-4"
          style={{ fontFamily: 'Arial Black, Impact, system-ui, sans-serif' }}
        >
          WE WIN<br />AS ONE
        </h2>
        <p className="text-white/70 text-sm md:text-base font-sans leading-relaxed max-w-sm">
          A tribe united by purpose — bold thinkers, builders, and innovators shaping the future of intelligent finance.
        </p>
      </div>

      {/* Pause / Play */}
      <button
        onClick={() => setPaused(p => !p)}
        className="absolute bottom-16 left-8 md:left-14 z-20 text-white/65 hover:text-white text-lg leading-none transition-colors focus:outline-none"
        aria-label={paused ? 'Play slideshow' : 'Pause slideshow'}
      >
        {paused ? '▶' : '⏸'}
      </button>

      {/* Progress indicators */}
      <div className="absolute bottom-8 left-8 md:left-14 z-20 flex gap-2 items-center">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => { setPaused(false); goTo(i); }}
            className="relative h-[3px] focus:outline-none"
            style={{ width: 28, background: 'rgba(255,255,255,0.28)', borderRadius: 0 }}
            aria-label={`Go to slide ${i + 1}`}
          >
            <span
              className="absolute left-0 top-0 h-full bg-white"
              style={{ width: i === current ? `${progress}%` : i < current ? '100%' : '0%', transition: 'none' }}
            />
          </button>
        ))}
      </div>

      <style>{`
        @keyframes tribeKenBurns {
          0%   { transform: scale(1.0) translate(0px, 0px); }
          100% { transform: scale(1.1) translate(-15px, -8px); }
        }
      `}</style>
    </div>
  );
};
