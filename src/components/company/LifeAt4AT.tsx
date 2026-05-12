import { useEffect, useRef, useState } from 'react';
import { Briefcase, Sprout, Map, BookOpen, Users, Heart, Compass } from 'lucide-react';
import { Button } from '@/components/ui/button';

const slides = [
  { image: '/lovable-uploads/89th image.png', label: 'Life at 4AT' },
  { image: '/lovable-uploads/95th image.png', label: 'Our Culture' },
  { image: '/lovable-uploads/84th image.png', label: 'Growth & Learning' },
  { image: '/lovable-uploads/79th image.jpg', label: 'Team & Community' },
];

const INTERVAL = 5000;

const HeroSlideshow = () => {
  const [current, setCurrent] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);
  const [paused, setPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const progressRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const startTimeRef = useRef<number>(Date.now());

  const goTo = (index: number) => {
    setPrev(current);
    setCurrent(index);
    setProgress(0);
    startTimeRef.current = Date.now();
  };

  const next = () => goTo((current + 1) % slides.length);

  // Autoplay timer
  useEffect(() => {
    if (paused) { if (timerRef.current) clearInterval(timerRef.current); return; }
    timerRef.current = setInterval(next, INTERVAL);
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [paused, current]);

  // Progress bar
  useEffect(() => {
    if (paused) { if (progressRef.current) clearInterval(progressRef.current); return; }
    startTimeRef.current = Date.now();
    setProgress(0);
    progressRef.current = setInterval(() => {
      const elapsed = Date.now() - startTimeRef.current;
      setProgress(Math.min((elapsed / INTERVAL) * 100, 100));
    }, 30);
    return () => { if (progressRef.current) clearInterval(progressRef.current); };
  }, [paused, current]);

  return (
    <div className="relative w-full h-screen min-h-[600px] overflow-hidden bg-black">
      {/* Slides */}
      {slides.map((slide, i) => (
        <div
          key={i}
          className="absolute inset-0 transition-opacity duration-1000"
          style={{ opacity: i === current ? 1 : 0, zIndex: i === current ? 2 : i === prev ? 1 : 0 }}
        >
          <img
            src={slide.image}
            alt={slide.label}
            className="w-full h-full object-cover"
            style={{
              animation: i === current ? 'kenburns 7s ease-out forwards' : 'none',
            }}
          />
        </div>
      ))}

      {/* Gradient overlay — dark left, transparent right */}
      <div
        className="absolute inset-0 z-10"
        style={{ background: 'linear-gradient(to right, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.35) 55%, transparent 100%)' }}
      />

      {/* Bottom overlay for indicators */}
      <div className="absolute inset-x-0 bottom-0 h-40 z-10"
        style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.6), transparent)' }}
      />

      {/* Static text — bottom left */}
      <div className="absolute bottom-28 left-8 md:left-14 z-20 max-w-xl">
        <p className="text-white/60 text-xs font-semibold uppercase tracking-widest mb-3 font-sans">
          {slides[current].label}
        </p>
        <h2 className="text-4xl md:text-6xl font-black text-white leading-tight mb-4" style={{ fontFamily: 'Arial Black, Impact, sans-serif' }}>
          WE WIN<br />AS ONE
        </h2>
        <p className="text-white/75 text-sm md:text-base font-sans leading-relaxed max-w-sm">
          A culture built on trust, growth, and shared ambition — where every person drives the mission forward.
        </p>
      </div>

      {/* Pause/Play button */}
      <button
        onClick={() => setPaused(p => !p)}
        className="absolute bottom-14 left-8 md:left-14 z-20 text-white/70 hover:text-white text-lg transition-colors focus:outline-none"
        aria-label={paused ? 'Play slideshow' : 'Pause slideshow'}
      >
        {paused ? '▶' : '⏸'}
      </button>

      {/* Slide indicators */}
      <div className="absolute bottom-8 left-8 md:left-14 z-20 flex gap-2 items-center">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => { setPaused(false); goTo(i); }}
            className="relative h-[3px] rounded-none overflow-hidden focus:outline-none"
            style={{ width: 40, background: 'rgba(255,255,255,0.3)' }}
            aria-label={`Go to slide ${i + 1}`}
          >
            <span
              className="absolute left-0 top-0 h-full bg-white transition-none"
              style={{ width: i === current ? `${progress}%` : i < current ? '100%' : '0%' }}
            />
          </button>
        ))}
      </div>

      <style>{`
        @keyframes kenburns {
          0%   { transform: scale(1.0) translate(0px, 0px); }
          100% { transform: scale(1.1) translate(-15px, -8px); }
        }
      `}</style>
    </div>
  );
};

const lifeItems = [
  { icon: Briefcase, text: 'Opportunities that Matter → Work on AI-driven projects with real impact on global businesses.' },
  { icon: Sprout, text: 'Space to Grow → A supportive environment where your ideas are valued, and innovation is encouraged.' },
  { icon: Map, text: 'A Clear Roadmap → Structured career paths to help you achieve your goals with confidence.' },
  { icon: BookOpen, text: 'Continuous Learning → Access to training, certifications, and skill-development programs to keep you ahead.' },
  { icon: Compass, text: 'Mentorship & Guidance → Learn from industry leaders who are invested in your success.' },
  { icon: Users, text: 'Community & Belonging → Collaborate with passionate peers and be part of a strong professional network.' },
  { icon: Heart, text: 'Wellbeing First → Flexible work, balance-driven policies, and a culture that values people above all.' },
];

export const LifeAt4AT = () => {
  return (
    <section id="life-at-4at" className="section-padding">
      <div className="max-w-5xl mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <p className="text-primary font-sans text-sm font-semibold uppercase tracking-widest mb-3">Culture</p>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">Life @ 4AT</h2>
          <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
            At 4AT.AI, we put people first. We believe your career should be more than a role — it should be a journey of growth, learning, and impact.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-4 mb-12">
          {lifeItems.map((item, i) => (
            <div key={i} className="flex items-start gap-3 p-4 rounded-xl border border-border bg-card hover:border-primary/50 transition-colors">
              <item.icon className="w-5 h-5 text-primary mt-0.5 shrink-0" />
              <p className="text-muted-foreground text-sm">{item.text}</p>
            </div>
          ))}
        </div>

        {/* Hero Slideshow */}
        <div className="mb-12 -mx-4 md:-mx-6">
          <HeroSlideshow />
        </div>

        <div className="text-center space-y-4">
          <h3 className="text-2xl md:text-3xl font-bold text-foreground">Shape Your Next Move</h3>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            The door to impactful careers is open. All that's left is you walking in.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg">Apply Now</Button>
            <Button size="lg" variant="outline" asChild>
              <a href="mailto:careers@4at.ai">Send your story to careers@4at.ai</a>
            </Button>
          </div>
          <p className="text-muted-foreground text-sm italic mt-6">
            "4AT.AI — Build. Innovate. Transform."
          </p>
        </div>
      </div>
    </section>
  );
};
