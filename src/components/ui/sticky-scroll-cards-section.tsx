import React, { useState, useEffect, useRef } from 'react';

interface FeatureCard {
  title: string;
  description: string;
  imageUrl: string;
}

interface StickyFeatureSectionProps {
  heading?: string;
  subheading?: string;
  features?: FeatureCard[];
}

const defaultFeatures: FeatureCard[] = [
  {
    title: "Connect Files Locally",
    description: "Hyperlink indexes and tracks your local files and folders in real time. Every update is searchable immediately.",
    imageUrl: "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?q=80&w=2070&auto=format&fit=crop",
  },
  {
    title: "Trace Every AI Answer",
    description: "Every answer includes clickable citations, instantly revealing the original source alongside full context.",
    imageUrl: "https://images.unsplash.com/photo-1608222351212-18fe0ec7b13b?q=80&w=1974&auto=format&fit=crop",
  },
  {
    title: "Focus Searches Precisely",
    description: "Target specific projects or documents effortlessly using @folder and @document for pinpoint accuracy.",
    imageUrl: "https://images.unsplash.com/photo-1477013743164-ffc3a5e556da?q=80&w=2070&auto=format&fit=crop",
  },
  {
    title: "Search Text Within Images",
    description: "Transform text from images into searchable insights. Screenshots and visual notes become fully accessible.",
    imageUrl: "https://images.unsplash.com/premium_photo-1661963874418-df1110ee39c1?q=80&w=1986&auto=format&fit=crop",
  },
];

const useScrollAnimation = (): [React.RefObject<HTMLDivElement | null>, boolean] => {
  const [inView, setInView] = useState(false);
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { root: null, rootMargin: '0px', threshold: 0.1 }
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return [ref, inView];
};

const AnimatedHeader = ({ heading, subheading }: { heading: string; subheading: string }) => {
  const [headerRef, headerInView] = useScrollAnimation();
  const [pRef, pInView] = useScrollAnimation();

  return (
    <div className="text-center mb-16">
      <h2
        ref={headerRef}
        className={`text-3xl md:text-5xl font-bold text-foreground mb-4 transition-all duration-700 ${headerInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
      >
        {heading}
      </h2>
      <p
        ref={pRef}
        className={`text-muted-foreground text-lg max-w-2xl mx-auto font-sans transition-all duration-700 delay-200 ${pInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
      >
        {subheading}
      </p>
    </div>
  );
};

export function StickyFeatureSection({
  heading = "Uncover Insights, Expose Nothing",
  subheading = "We aim to make on-device AI friction-free and production-ready",
  features = defaultFeatures,
}: StickyFeatureSectionProps) {
  return (
    <section className="section-padding">
      <div className="max-w-6xl mx-auto">
        <AnimatedHeader heading={heading} subheading={subheading} />
        <div className="space-y-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="sticky rounded-xl border border-border bg-card overflow-hidden shadow-lg"
              style={{ top: `${80 + index * 40}px` }}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
                <div className="p-8 md:p-12 flex flex-col justify-center">
                  <h3 className="text-xl font-bold text-foreground mb-3 font-sans">{feature.title}</h3>
                  <p className="text-muted-foreground text-sm font-sans leading-relaxed">{feature.description}</p>
                </div>
                <div className="relative min-h-[250px]">
                  {feature.imageUrl.endsWith('.mp4') ? (
                    <video
                      src={feature.imageUrl}
                      className="w-full h-full object-cover"
                      autoPlay
                      muted
                      loop
                      playsInline
                      preload="metadata"
                    />
                  ) : (
                    <img
                      src={feature.imageUrl}
                      alt={feature.title}
                      className="w-full h-full object-cover"
                      onError={(e) => { (e.target as HTMLImageElement).src = "https://placehold.co/600x400/1a1a1a/ffffff?text=Image"; }}
                    />
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
