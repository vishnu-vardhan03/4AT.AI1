import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { Header } from '@/components/Header';
import { WovenLightHero } from '@/components/ui/woven-light-hero';
import { WhatIs4AT } from '@/components/WhatIs4AT';
import { Footer } from '@/components/Footer';
import { SectionDivider } from '@/components/SectionDivider';

const WhySection = lazy(() => import('@/components/WhySection').then(m => ({ default: m.WhySection })));
const HowItWorks = lazy(() => import('@/components/HowItWorks').then(m => ({ default: m.HowItWorks })));
const Solutions  = lazy(() => import('@/components/Solutions').then(m => ({ default: m.Solutions })));
const WhySwitch  = lazy(() => import('@/components/WhySwitch').then(m => ({ default: m.WhySwitch })));

// Lazy-loads + attaches intersection observer after content mounts
const LazySection = ({
  children,
  minHeight = '100px',
  dataAttr,
}: {
  children: React.ReactNode;
  minHeight?: string;
  dataAttr?: string;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  // Trigger lazy load when near viewport
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const loader = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); loader.disconnect(); } },
      { rootMargin: '300px' }
    );
    loader.observe(el);
    return () => loader.disconnect();
  }, []);

  // Attach animation observer after content is rendered
  useEffect(() => {
    if (!visible || !dataAttr) return;
    const el = ref.current;
    if (!el) return;
    const animator = new IntersectionObserver(
      ([entry]) => { el.classList.toggle('is-visible', entry.isIntersecting); },
      { threshold: 0.15 }
    );
    animator.observe(el);
    return () => animator.disconnect();
  }, [visible, dataAttr]);

  const attrs = dataAttr ? { [dataAttr]: '' } : {};

  return (
    <div ref={ref} style={{ minHeight: visible ? undefined : minHeight }} {...attrs}>
      {visible && <Suspense fallback={<div style={{ minHeight }} />}>{children}</Suspense>}
    </div>
  );
};

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <WovenLightHero />

      {/* Section 1 — attaches observer immediately since it's not lazy */}
      <AnimatedSection dataAttr="data-section-one">
        <WhatIs4AT />
      </AnimatedSection>

      <LazySection minHeight="400px" dataAttr="data-section-two">
        <WhySection />
      </LazySection>

      <LazySection minHeight="400px" dataAttr="data-section-three">
        <HowItWorks />
        <SectionDivider />
      </LazySection>

      <LazySection minHeight="400px"><Solutions /></LazySection>
      <LazySection minHeight="300px"><WhySwitch /></LazySection>
      <Footer />
    </div>
  );
};

// Non-lazy animated section wrapper
const AnimatedSection = ({ children, dataAttr }: { children: React.ReactNode; dataAttr: string }) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { el.classList.toggle('is-visible', entry.isIntersecting); },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} {...{ [dataAttr]: '' }}>
      {children}
    </div>
  );
};

export default Index;
