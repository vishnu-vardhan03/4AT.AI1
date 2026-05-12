import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

export const WhatIs4AT = () => {
  const imgRef = useRef<HTMLDivElement>(null);
  const inView = useInView(imgRef, { once: true, margin: '-60px' });

  return (
    <section id="what-is-4at" className="section-padding">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="text-center mb-8">
          <p className="text-primary font-sans text-sm font-semibold uppercase tracking-widest mb-3">
            Platform
          </p>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6">
            What is 4AT.AI?
          </h2>
        </div>

        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Image */}
          <div ref={imgRef} className="flex justify-center lg:justify-start shrink-0">
            <div className="w-[400px] h-[400px] rounded-full overflow-hidden flex items-center justify-center bg-card border border-border">
              <motion.img
                src="/lovable-uploads/44th image.png"
                alt="4AT.AI platform"
                initial={{ opacity: 0, scale: 0.92 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="w-[85%] h-[85%] object-contain"
              />
            </div>
          </div>

          {/* Description */}
          <div className="flex-1 space-y-6">
            <p className="text-muted-foreground text-lg leading-relaxed">
              4AT.AI is an intelligent agent platform that transforms how businesses run their Finance and People Operations. Built to power the 4 A's — Accounting, Audit, Assurance, and Advisory — and extended to HR and Workforce Management, 4AT.AI unites transformation and technology in one intelligent system.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Instead of relying on disconnected tools, businesses can design and train AI agents directly within their own infrastructure, keeping control, compliance, and security uncompromised.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Each agent is purpose-built — from processing invoices, reconciling accounts, and compiling audit evidence, to running payroll, managing attendance, streamlining onboarding, and generating workforce insights. Once trained, agents work autonomously, delivering end-to-end outcomes with only strategic human review at key checkpoints.
            </p>
            <p className="text-foreground font-medium leading-relaxed">
              The result: a single AI platform for finance and HR — reimagined processes, resilient margins, empowered teams, faster decisions, and long-term value creation.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
