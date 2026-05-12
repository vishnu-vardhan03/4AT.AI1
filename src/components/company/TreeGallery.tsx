import { useEffect, useRef, useState } from 'react';

export interface TreeSection {
  title: string;
  description?: string;
  images: { src: string; alt: string }[];
}

interface ImageCardProps {
  src: string;
  alt: string;
  delay: number;
  visible: boolean;
}

const ImageCard = ({ src, alt, delay, visible }: ImageCardProps) => (
  <div
    className="group relative overflow-hidden rounded-2xl border border-gray-800 bg-gray-900 shadow-xl
      transition-all duration-500 hover:border-primary/60 hover:shadow-primary/20 hover:shadow-2xl focus-within:border-primary/60"
    style={{
      opacity: visible ? 1 : 0,
      transform: visible ? 'translateY(0)' : 'translateY(28px)',
      transition: `opacity 0.6s ease ${delay}ms, transform 0.6s ease ${delay}ms, box-shadow 0.3s ease, border-color 0.3s ease`,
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

interface BranchLinesProps {
  count: number;
  visible: boolean;
}

const BranchLines = ({ count, visible }: BranchLinesProps) => {
  if (count === 0) return null;

  // Build symmetric branch paths from center trunk down to each card slot
  const W = 900;
  const CX = W / 2;
  const trunkY = 0;
  const branchY = 60;
  const cardY = 110;

  // Evenly space card anchors
  const slotWidth = W / count;
  const anchors = Array.from({ length: count }, (_, i) => slotWidth * i + slotWidth / 2);

  const paths = anchors.map((ax) => {
    const midX = (CX + ax) / 2;
    return `M ${CX} ${trunkY} L ${CX} ${branchY} Q ${midX} ${branchY} ${ax} ${cardY}`;
  });

  return (
    <svg
      viewBox={`0 0 ${W} ${cardY + 10}`}
      preserveAspectRatio="none"
      className="w-full hidden md:block"
      style={{ height: 120 }}
      aria-hidden="true"
    >
      {paths.map((d, i) => (
        <path
          key={i}
          d={d}
          fill="none"
          stroke="hsl(192 75% 48%)"
          strokeWidth="1.5"
          strokeLinecap="round"
          className="tree-branch-line"
          style={{ animationDelay: `${i * 120}ms` } as React.CSSProperties}
          opacity={visible ? 1 : 0}
        />
      ))}
    </svg>
  );
};

interface TreeNodeProps {
  section: TreeSection;
  index: number;
}

const TreeNode = ({ section, index }: TreeNodeProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.disconnect(); } },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const isEven = index % 2 === 0;

  return (
    <div ref={ref} className="relative flex flex-col items-center">
      {/* Trunk connector from previous node */}
      {index > 0 && (
        <div
          className="w-px bg-gradient-to-b from-primary/60 to-primary/20"
          style={{
            height: 56,
            opacity: visible ? 1 : 0,
            transition: 'opacity 0.5s ease',
          }}
          aria-hidden="true"
        />
      )}

      {/* Node indicator + title */}
      <div
        className="flex flex-col items-center mb-2"
        style={{
          opacity: visible ? 1 : 0,
          transform: visible ? 'translateY(0)' : 'translateY(20px)',
          transition: 'opacity 0.55s ease, transform 0.55s ease',
        }}
      >
        {/* Circular node dot */}
        <div className="w-4 h-4 rounded-full bg-primary shadow-lg shadow-primary/40 ring-4 ring-primary/20 mb-4" aria-hidden="true" />

        <div className="text-center px-4">
          <h3
            className={`text-2xl md:text-3xl font-bold text-white mb-1 ${isEven ? 'text-gradient-primary' : ''}`}
          >
            {section.title}
          </h3>
          {section.description && (
            <p className="text-gray-400 text-sm max-w-md mx-auto font-sans">{section.description}</p>
          )}
        </div>
      </div>

      {/* SVG branch lines — desktop only */}
      <BranchLines count={section.images.length} visible={visible} />

      {/* Image cards grid */}
      <div
        className={`w-full grid gap-5 mt-2 md:mt-0
          ${section.images.length === 1 ? 'grid-cols-1 max-w-lg mx-auto' : ''}
          ${section.images.length === 2 ? 'grid-cols-1 sm:grid-cols-2' : ''}
          ${section.images.length === 3 ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3' : ''}
          ${section.images.length >= 4 ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4' : ''}
        `}
      >
        {section.images.map((img, i) => (
          <ImageCard
            key={i}
            src={img.src}
            alt={img.alt}
            delay={i * 100}
            visible={visible}
          />
        ))}
      </div>
    </div>
  );
};

interface TreeGalleryProps {
  heading?: string;
  subheading?: string;
  sections: TreeSection[];
}

export const TreeGallery = ({ heading, subheading, sections }: TreeGalleryProps) => {
  const headerRef = useRef<HTMLDivElement>(null);
  const [headerVisible, setHeaderVisible] = useState(false);

  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setHeaderVisible(true); observer.disconnect(); } },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="section-padding bg-black">
      <div className="max-w-7xl mx-auto">

        {/* Section header */}
        {(heading || subheading) && (
          <div
            ref={headerRef}
            className="text-center mb-16"
            style={{
              opacity: headerVisible ? 1 : 0,
              transform: headerVisible ? 'translateY(0)' : 'translateY(24px)',
              transition: 'opacity 0.6s ease, transform 0.6s ease',
            }}
          >
            {heading && (
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">{heading}</h2>
            )}
            {subheading && (
              <p className="text-gray-400 text-lg max-w-2xl mx-auto font-sans">{subheading}</p>
            )}
          </div>
        )}

        {/* Tree nodes */}
        <div className="flex flex-col gap-16 md:gap-20">
          {sections.map((section, i) => (
            <TreeNode key={i} section={section} index={i} />
          ))}
        </div>

        {/* Root cap */}
        <div className="flex justify-center mt-12" aria-hidden="true">
          <div className="w-px h-10 bg-gradient-to-b from-primary/30 to-transparent" />
        </div>
      </div>
    </section>
  );
};
