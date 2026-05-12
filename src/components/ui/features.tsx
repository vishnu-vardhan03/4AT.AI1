"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";

interface FeaturesProps {
  features: {
    id: number;
    icon: React.ElementType;
    title: string;
    description: string;
    image: string;
  }[];
  primaryColor?: string;
  progressGradientLight?: string;
  progressGradientDark?: string;
}

export function Features({
  features,
  primaryColor = "primary",
  progressGradientLight = "bg-gradient-to-r from-primary to-primary",
  progressGradientDark = "bg-gradient-to-r from-primary to-primary",
}: FeaturesProps) {
  const [currentFeature, setCurrentFeature] = useState(0);
  const [progress, setProgress] = useState(0);
  const featureRefs = useRef<(HTMLDivElement | null)[]>([]);
  const containerRef = useRef(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => (prev >= 100 ? 100 : prev + 1));
    }, 100);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (progress >= 100) {
      setTimeout(() => {
        setCurrentFeature((prev) => (prev + 1) % features.length);
        setProgress(0);
      }, 200);
    }
  }, [progress, features.length]);

  useEffect(() => {
    const activeFeatureElement = featureRefs.current[currentFeature];
    const container = containerRef.current;

    if (activeFeatureElement && container) {
      const containerRect = container.getBoundingClientRect();
      const elementRect = activeFeatureElement.getBoundingClientRect();

      container.scrollTo({
        left:
          activeFeatureElement.offsetLeft -
          (containerRect.width - elementRect.width) / 2,
        behavior: "smooth",
      });
    }
  }, [currentFeature]);

  const handleFeatureClick = (index: number) => {
    setCurrentFeature(index);
    setProgress(0);
  };

  return (
    <section className="section-padding">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-primary font-sans text-sm font-semibold uppercase tracking-widest mb-3">
            Core Modules
          </p>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
            AI Mentors. Real Results.
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto font-sans">
            AI That Actually Teaches
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="flex flex-col">
            <div
              ref={containerRef}
              className="flex overflow-x-auto gap-4 pb-4 snap-x snap-mandatory"
            >
              {features.map((feature, index) => {
                const Icon = feature.icon;
                const isActive = currentFeature === index;

                return (
                  <div
                    key={feature.id}
                    ref={(el) => {
                      featureRefs.current[index] = el;
                    }}
                    className="relative cursor-pointer flex-shrink-0 snap-center"
                    onClick={() => handleFeatureClick(index)}
                  >
                    <div className="rounded-lg border border-border bg-card p-6 hover:bg-card/80 transition-all duration-300 w-full">
                      <div className="flex items-center gap-3 mb-3">
                        <Icon className="size-6 text-primary" />
                      </div>

                      <div>
                        <h3 className="text-lg font-bold text-foreground mb-2">
                          {feature.title}
                        </h3>
                        <p className="text-sm text-muted-foreground mb-4">
                          {feature.description}
                        </p>

                        {isActive && (
                          <motion.div
                            className={`h-1 w-full rounded-full ${progressGradientLight}`}
                            style={{ width: `${progress}%` }}
                            initial={{ width: 0 }}
                            animate={{ width: `${progress}%` }}
                          />
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex items-center justify-center">
            <motion.div
              key={currentFeature}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              className="w-full"
            >
              <img
                src={features[currentFeature].image}
                alt={features[currentFeature].title}
                className="rounded-lg border border-border shadow-lg w-full h-auto"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
