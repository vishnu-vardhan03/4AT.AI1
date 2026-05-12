import { useEffect, useRef, useState } from 'react';

export const WhatIs4AT = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [visible, setVisible] = useState(false);
  const [ready, setReady] = useState(false); // true after 5s — scroll can now expand
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    // Detect section entering viewport
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          // Start 5s hold — scroll expansion only activates after this
          timerRef.current = setTimeout(() => setReady(true), 5000);
        } else {
          setVisible(false);
          setReady(false);
          setExpanded(false);
          if (timerRef.current) clearTimeout(timerRef.current);
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(section);

    // Scroll listener — only expands after 5s hold
    const onScroll = () => {
      if (!ready) return;
      const rect = section.getBoundingClientRect();
      const progress = (window.innerHeight / 2 - rect.top) / rect.height;
      setExpanded(progress > 0.3);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [ready]);

  return (
    <section
      id="what-is-4at"
      ref={sectionRef}
      className="section-padding overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6">

        {/* Heading */}
        <div
          className="text-center mb-10 transition-all duration-700 ease-out"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateY(0)' : 'translateY(24px)',
          }}
        >
          <p className="text-primary font-sans text-sm font-semibold uppercase tracking-widest mb-3">
            Platform
          </p>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6">
            What is 4AT.AI?
          </h2>
        </div>

        {/* Two-column layout */}
        <div className="relative flex flex-col lg:flex-row items-center gap-10">

          {/* LEFT: Video */}
          <div
            className="relative shrink-0 overflow-hidden"
            style={{
              width: expanded ? '100%' : '45%',
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateY(0)' : 'translateY(32px)',
              transitionProperty: 'width, opacity, transform, border-radius, box-shadow',
              transitionDuration: expanded ? '1.1s, 0.7s, 0.7s, 1.1s, 1.1s' : '0.7s',
              transitionTimingFunction: 'cubic-bezier(0.4, 0, 0.2, 1)',
              borderRadius: expanded ? '12px' : '16px',
              boxShadow: expanded
                ? '0 8px 40px rgba(0,0,0,0.35)'
                : '0 4px 24px rgba(0,0,0,0.25)',
            }}
          >
            <video
              src="/lovable-uploads/what-is-4AT.mp4"
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              className="w-full h-auto block"
            />
          </div>

          {/* RIGHT: Content — visible for 5s, fades out when video expands */}
          <div
            className="flex-1 flex flex-col justify-center space-y-5"
            style={{
              opacity: expanded ? 0 : visible ? 1 : 0,
              transform: expanded ? 'translateX(30px)' : visible ? 'translateX(0)' : 'translateY(24px)',
              pointerEvents: expanded ? 'none' : 'auto',
              transition: 'opacity 0.7s ease, transform 0.7s ease',
              transitionDelay: expanded ? '0s' : '0.2s',
            }}
          >
            <h3 className="text-2xl md:text-3xl font-bold text-foreground">
              Intelligent Agents for Finance & HR
            </h3>
            <p className="text-muted-foreground text-base leading-relaxed">
              4AT.AI is an intelligent agent platform that transforms how businesses run their Finance and People Operations. Built to power the 4 A's — Accounting, Audit, Assurance, and Advisory — and extended to HR and Workforce Management.
            </p>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Instead of relying on disconnected tools, businesses can design and train AI agents directly within their own infrastructure, keeping control, compliance, and security uncompromised.
            </p>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Each agent is purpose-built — from processing invoices and reconciling accounts to running payroll, managing attendance, and generating workforce insights.
            </p>
            <p className="text-foreground font-medium text-sm leading-relaxed">
              The result: reimagined processes, resilient margins, empowered teams, and long-term value creation.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};
