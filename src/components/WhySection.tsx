import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

export const WhySection = () => {
  const imgRef = useRef<HTMLDivElement>(null);
  const inView = useInView(imgRef, { once: true, margin: '-60px' });

  return (
    <section id="why" className="section-padding">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left — text */}
          <div>
            <p className="text-primary font-sans text-sm font-semibold uppercase tracking-widest mb-3">
              Why 4AT.AI?
            </p>
            <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6">
              Built for the Future of Finance
            </h2>
            <p className="text-muted-foreground text-lg font-sans leading-relaxed">
              In today's fast-paced business world, traditional accounting,
              audit, assurance, and advisory processes can't keep up.{' '}
              <span className="text-foreground font-medium">4AT.AI changes the game.</span>
            </p>
          </div>

          {/* Right — 59th image */}
          <div ref={imgRef} className="flex justify-center">
            <motion.img
              src="/lovable-uploads/59th image.png"
              alt="Why 4AT.AI"
              initial={{ opacity: 0, x: 40 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="w-full max-w-[520px] h-[480px] object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
