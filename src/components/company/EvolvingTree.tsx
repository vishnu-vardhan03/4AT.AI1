import { useEffect, useRef, useState, useCallback } from 'react';

/* ─────────────────────────────────────────────
   Ken Burns Slideshow
───────────────────────────────────────────── */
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

const SLIDE_INTERVAL = 5000;

const TribeSlideshow = () => {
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
    timerRef.current = setInterval(advance, SLIDE_INTERVAL);
    return () => clearInterval(timerRef.current!);
  }, [paused, advance]);

  useEffect(() => {
    if (paused) { clearInterval(progressRef.current!); return; }
    startRef.current = Date.now();
    setProgress(0);
    progressRef.current = setInterval(() => {
      setProgress(Math.min(((Date.now() - startRef.current) / SLIDE_INTERVAL) * 100, 100));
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
            className="w-full h-full object-cover"
            style={{ animation: i === current ? 'tribeKenBurns 7s ease-out forwards' : 'none' }}
          />
        </div>
      ))}

      {/* Left-to-right dark gradient */}
      <div
        className="absolute inset-0 z-10 pointer-events-none"
        style={{ background: 'linear-gradient(to right, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.35) 55%, transparent 100%)' }}
      />
      {/* Bottom fade for controls */}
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

/* ─────────────────────────────────────────────
   Types
───────────────────────────────────────────── */
export interface TreeLevel {
  title: string;
  subtitle: string;
  images: { src: string; alt: string }[];
}

/* ─────────────────────────────────────────────
   Hook: IntersectionObserver trigger
───────────────────────────────────────────── */
function useVisible(threshold = 0.18) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); io.disconnect(); } },
      { threshold }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return { ref, visible };
}

/* ─────────────────────────────────────────────
   Trunk: continuous vertical line that grows
   as the user scrolls through the container
───────────────────────────────────────────── */
const GrowingTrunk = ({ containerRef }: { containerRef: React.RefObject<HTMLDivElement> }) => {
  const [progress, setProgress] = useState(0);

  const onScroll = useCallback(() => {
    const el = containerRef.current;
    if (!el) return;
    const { top, height } = el.getBoundingClientRect();
    const vh = window.innerHeight;
    // 0 → trunk not started, 1 → trunk fully drawn
    const p = Math.min(1, Math.max(0, (vh - top) / (height + vh)));
    setProgress(p);
  }, [containerRef]);

  useEffect(() => {
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [onScroll]);

  return (
    /* Absolutely positioned behind all content */
    <div className="absolute inset-0 pointer-events-none flex justify-center" aria-hidden="true">
      <div className="relative w-px h-full">
        {/* Static faint guide */}
        <div className="absolute inset-0 bg-gray-800/40" />
        {/* Animated growing fill */}
        <div
          className="absolute top-0 left-0 w-full origin-top"
          style={{
            height: `${progress * 100}%`,
            background:
              'linear-gradient(to bottom, hsl(192 75% 48%), hsl(192 75% 38%), hsl(160 60% 35%), hsl(140 50% 30%))',
            boxShadow: '0 0 8px 1px hsl(192 75% 48% / 0.5)',
            transition: 'height 0.12s linear',
          }}
        />
      </div>
    </div>
  );
};

/* ─────────────────────────────────────────────
   Organic SVG branch from trunk to image card
   side: 'left' | 'right'
───────────────────────────────────────────── */
const Branch = ({
  side,
  index,
  visible,
}: {
  side: 'left' | 'right';
  index: number;
  visible: boolean;
}) => {
  const W = 260;   // horizontal reach
  const H = 80;    // vertical drop
  // Trunk is at x=0 (we'll flip with CSS for left side)
  const d = `M 0 0 C 0 ${H * 0.5} ${W * 0.6} ${H * 0.5} ${W} ${H}`;

  return (
    <div
      className={`absolute top-1/2 hidden md:block ${side === 'left' ? 'right-full scale-x-[-1]' : 'left-full'}`}
      style={{ width: W, height: H, marginTop: -H / 2 }}
      aria-hidden="true"
    >
      <svg
        viewBox={`0 0 ${W} ${H}`}
        width={W}
        height={H}
        fill="none"
        className="overflow-visible"
      >
        <path
          d={d}
          stroke="hsl(192 75% 48%)"
          strokeWidth="1.5"
          strokeLinecap="round"
          style={{
            strokeDasharray: 340,
            strokeDashoffset: visible ? 0 : 340,
            transition: `stroke-dashoffset 0.7s cubic-bezier(0.4,0,0.2,1) ${index * 120 + 200}ms`,
            filter: 'drop-shadow(0 0 4px hsl(192 75% 48% / 0.6))',
          }}
        />
        {/* Leaf dot at branch tip */}
        <circle
          cx={W}
          cy={H}
          r={4}
          fill="hsl(192 75% 48%)"
          style={{
            opacity: visible ? 1 : 0,
            transition: `opacity 0.3s ease ${index * 120 + 800}ms`,
          }}
        />
      </svg>
    </div>
  );
};

/* ─────────────────────────────────────────────
   Image card
───────────────────────────────────────────── */
const ImageCard = ({
  src,
  alt,
  delay,
  visible,
}: {
  src: string;
  alt: string;
  delay: number;
  visible: boolean;
}) => (
  <div
    className="group relative overflow-hidden rounded-2xl border border-gray-800 bg-gray-900
      shadow-xl hover:border-primary/60 hover:shadow-primary/20 hover:shadow-2xl
      focus-within:border-primary/60 transition-colors duration-300"
    style={{
      opacity: visible ? 1 : 0,
      transform: visible ? 'translateY(0) scale(1)' : 'translateY(32px) scale(0.97)',
      transition: `opacity 0.65s ease ${delay}ms, transform 0.65s ease ${delay}ms`,
    }}
    tabIndex={0}
    role="img"
    aria-label={alt}
  >
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      className="w-full aspect-video object-cover transition-transform duration-500 group-hover:scale-105"
    />
    <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/5 group-hover:ring-primary/20 transition-all duration-300" />
  </div>
);

/* ─────────────────────────────────────────────
   Single tree level (node + branches + images)
───────────────────────────────────────────── */
const TreeLevel = ({
  level,
  levelIndex,
  isLast,
}: {
  level: TreeLevel;
  levelIndex: number;
  isLast: boolean;
}) => {
  const { ref, visible } = useVisible();

  // Assign each image a side: alternate left/right
  const sides = level.images.map((_, i): 'left' | 'right' => (i % 2 === 0 ? 'right' : 'left'));

  // Node glow intensifies with depth
  const glowSize = 16 + levelIndex * 4;

  return (
    <div ref={ref} className="relative flex flex-col items-center">

      {/* ── Node: heading block ── */}
      <div
        className="relative z-10 flex flex-col items-center text-center px-6 py-2"
        style={{
          opacity: visible ? 1 : 0,
          transform: visible ? 'translateY(0)' : 'translateY(20px)',
          transition: 'opacity 0.55s ease, transform 0.55s ease',
        }}
      >
        {/* Node dot on trunk */}
        <div
          className="w-5 h-5 rounded-full bg-primary mb-5 ring-4 ring-primary/25"
          style={{
            boxShadow: `0 0 ${glowSize}px ${glowSize / 2}px hsl(192 75% 48% / 0.45)`,
          }}
          aria-hidden="true"
        />

        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-2 leading-tight">
          {level.title}
        </h2>
        <p className="text-primary font-sans text-sm md:text-base font-medium tracking-wide max-w-lg">
          {level.subtitle}
        </p>
      </div>

      {/* ── Trunk spacer between node and branches ── */}
      <div className="relative z-0 w-px bg-transparent" style={{ height: 48 }} aria-hidden="true" />

      {/* ── Branches + image cards ── */}
      <div className="relative z-10 w-full">
        {/* Desktop: alternating left/right layout */}
        <div className="hidden md:flex flex-col gap-16">
          {level.images.map((img, i) => {
            const side = sides[i];
            return (
              <div
                key={i}
                className={`flex items-center gap-0 ${side === 'right' ? 'justify-end' : 'justify-start'}`}
              >
                {/* Card container with branch line */}
                <div className="relative" style={{ width: 'min(420px, 42vw)' }}>
                  {/* Branch SVG */}
                  <Branch side={side} index={i} visible={visible} />
                  <ImageCard src={img.src} alt={img.alt} delay={i * 130 + 100} visible={visible} />
                </div>
              </div>
            );
          })}
        </div>

        {/* Mobile: stacked vertical timeline */}
        <div className="flex md:hidden flex-col gap-6 px-4">
          {level.images.map((img, i) => (
            <ImageCard key={i} src={img.src} alt={img.alt} delay={i * 100} visible={visible} />
          ))}
        </div>
      </div>

      {/* ── Trunk spacer after branches (skip on last level) ── */}
      {!isLast && (
        <div className="relative z-0 w-px bg-transparent" style={{ height: 80 }} aria-hidden="true" />
      )}
    </div>
  );
};

/* ─────────────────────────────────────────────
   Root cap — decorative tree base
───────────────────────────────────────────── */
const TreeRoot = ({ visible }: { visible: boolean }) => (
  <div
    className="flex flex-col items-center mt-4"
    aria-hidden="true"
    style={{
      opacity: visible ? 1 : 0,
      transition: 'opacity 0.8s ease 0.3s',
    }}
  >
    <div className="w-px h-10 bg-gradient-to-b from-primary/40 to-transparent" />
    <div className="w-3 h-3 rounded-full bg-primary/30 ring-2 ring-primary/20" />
  </div>
);

/* ─────────────────────────────────────────────
   Seed cap — decorative tree top
───────────────────────────────────────────── */
const TreeSeed = ({ visible }: { visible: boolean }) => (
  <div
    className="flex flex-col items-center mb-0"
    aria-hidden="true"
    style={{
      opacity: visible ? 1 : 0,
      transition: 'opacity 0.6s ease',
    }}
  >
    <div className="w-3 h-3 rounded-full bg-primary/40 ring-2 ring-primary/20 mb-0" />
    <div className="w-px h-10 bg-gradient-to-b from-transparent to-primary/60" />
  </div>
);

/* ─────────────────────────────────────────────
   EvolvingTree — public component
───────────────────────────────────────────── */
interface EvolvingTreeProps {
  levels: TreeLevel[];
  sectionLabel?: string;
}

export const EvolvingTree = ({ levels, sectionLabel }: EvolvingTreeProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { ref: headerRef, visible: headerVisible } = useVisible(0.2);

  return (
    <section className="relative bg-black py-28 md:py-36 px-4 md:px-6 overflow-hidden">

      {/* Ken Burns hero slideshow */}
      <TribeSlideshow />

      {/* Ambient background glow */}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(ellipse 60% 40% at 50% 20%, hsl(192 75% 48% / 0.06) 0%, transparent 70%)',
        }}
      />

      <div className="max-w-5xl mx-auto">

        {/* Section label */}
        {sectionLabel && (
          <div
            ref={headerRef}
            className="text-center mb-16"
            style={{
              opacity: headerVisible ? 1 : 0,
              transform: headerVisible ? 'translateY(0)' : 'translateY(20px)',
              transition: 'opacity 0.6s ease, transform 0.6s ease',
            }}
          >
            <p className="text-primary font-sans text-sm font-semibold uppercase tracking-widest">
              {sectionLabel}
            </p>
          </div>
        )}

        {/* Tree container — trunk is absolutely positioned inside */}
        <div ref={containerRef} className="relative">
          <GrowingTrunk containerRef={containerRef as React.RefObject<HTMLDivElement>} />

          <TreeSeed visible={headerVisible} />

          <div className="relative z-10 flex flex-col">
            {levels.map((level, i) => (
              <TreeLevel
                key={i}
                level={level}
                levelIndex={i}
                isLast={i === levels.length - 1}
              />
            ))}
          </div>

          <TreeRoot visible={true} />
        </div>
      </div>
    </section>
  );
};
