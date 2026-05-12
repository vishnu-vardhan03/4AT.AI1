import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

interface Feature {
  step: string;
  title?: string;
  content: string;
  image: string;
  aspectRatio?: number;
  alignWithStep?: boolean;
}

interface FeatureStepsProps {
  features: Feature[];
  className?: string;
  title?: string;
  autoPlayInterval?: number;
  imageHeight?: string;
}

export function FeatureSteps({
  features,
  className,
  title = "How to get Started",
  autoPlayInterval = 3000,
  imageHeight = "h-[400px]",
}: FeatureStepsProps) {
  const [currentFeature, setCurrentFeature] = useState(0);
  const [progress, setProgress] = useState(0);
  const [imageTop, setImageTop] = useState(0);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);
  const stepsContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      if (progress < 100) {
        setProgress((prev) => prev + 100 / (autoPlayInterval / 100));
      } else {
        setCurrentFeature((prev) => (prev + 1) % features.length);
        setProgress(0);
      }
    }, 100);
    return () => clearInterval(timer);
  }, [progress, features.length, autoPlayInterval]);

  // Recalculate image top offset whenever active step changes or layout changes
  useEffect(() => {
    const container = stepsContainerRef.current;
    const stepEl = stepRefs.current[currentFeature];
    if (!container || !stepEl) return;
    const containerTop = container.getBoundingClientRect().top;
    const stepTop = stepEl.getBoundingClientRect().top;
    setImageTop(stepTop - containerTop);
  }, [currentFeature]);

  const handleStepClick = (index: number) => {
    setCurrentFeature(index);
    setProgress(0);
  };

  const current = features[currentFeature];
  const ratio = current.aspectRatio;

  return (
    <div className={cn("p-8 md:p-12", className)}>
      <div className="max-w-6xl mx-auto w-full">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-center mb-12 text-foreground">
          {title}
        </h2>

        <div className="flex flex-col md:grid md:grid-cols-2 gap-6 md:gap-10">
          {/* Steps */}
          <div ref={stepsContainerRef} className="space-y-8 order-2 md:order-1 relative">
            {features.map((feature, index) => (
              <div
                key={index}
                ref={(el) => { stepRefs.current[index] = el; }}
                className="flex items-start gap-6 cursor-pointer"
                onClick={() => handleStepClick(index)}
              >
                <div
                  className={cn(
                    "w-8 h-8 rounded-full flex items-center justify-center border-2 text-sm font-bold shrink-0 transition-colors",
                    index <= currentFeature
                      ? "bg-primary border-primary text-primary-foreground"
                      : "border-border text-muted-foreground"
                  )}
                >
                  {index <= currentFeature ? (
                    <span className="text-xs">✔</span>
                  ) : (
                    <span>{index + 1}</span>
                  )}
                </div>
                <div>
                  <h3
                    className={cn(
                      "text-xl font-semibold transition-colors font-sans",
                      index === currentFeature
                        ? "text-foreground"
                        : "text-muted-foreground"
                    )}
                  >
                    {feature.title || feature.step}
                  </h3>
                  <p
                    className={cn(
                      "text-sm mt-1 transition-colors font-sans leading-relaxed",
                      index === currentFeature
                        ? "text-muted-foreground"
                        : "text-muted-foreground/60"
                    )}
                  >
                    {feature.content}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Image — top edge moves to match the active step's top edge only when alignWithStep is true */}
          <div className="order-1 md:order-2 relative hidden md:block">
            <motion.div
              animate={{ y: current.alignWithStep ? imageTop : 0 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className={cn(
                "relative overflow-hidden rounded-xl border border-border w-full",
                !ratio && imageHeight
              )}
              style={ratio ? { aspectRatio: ratio } : undefined}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentFeature}
                  className="absolute inset-0"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.04 }}
                  transition={{ duration: 0.5, ease: "easeInOut" }}
                >
                  <img
                    src={current.image}
                    alt={current.title || current.step}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </motion.div>
              </AnimatePresence>
            </motion.div>
          </div>

          {/* Mobile: image above steps, no offset needed */}
          <div className="order-1 md:hidden">
            <div
              className={cn(
                "relative overflow-hidden rounded-xl border border-border w-full",
                !ratio && imageHeight
              )}
              style={ratio ? { aspectRatio: ratio } : undefined}
            >
              <img
                src={current.image}
                alt={current.title || current.step}
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
