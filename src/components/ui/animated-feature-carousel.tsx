"use client";

import { forwardRef, useCallback, useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
} from "framer-motion";
import { CheckCircle, Circle } from "lucide-react";

const cn = (...classes: (string | boolean | undefined)[]) => {
  return classes.filter(Boolean).join(" ");
};

interface Step {
  id: string;
  name: string;
  title: string;
  description: string;
}

const steps: readonly Step[] = [
  {
    id: "1",
    name: "Step 1",
    title: "Seamless Integration",
    description:
      "Connect your tools and workflows effortlessly. Our platform integrates with hundreds of popular apps.",
  },
  {
    id: "2",
    name: "Step 2",
    title: "Powerful Analytics",
    description:
      "Gain deep insights with our advanced analytics dashboard. Track your performance and make data-driven decisions.",
  },
  {
    id: "3",
    name: "Step 3",
    title: "Collaborative Workspace",
    description:
      "Work together in real-time. Share, comment, and edit with your team from anywhere in the world.",
  },
  {
    id: "4",
    name: "Step 4",
    title: "Automated Workflows",
    description:
      "Put your tasks on autopilot. Create custom automations to save time and reduce manual work.",
  },
];

function useNumberCycler(totalSteps: number = 4, interval: number = 5000) {
  const [currentNumber, setCurrentNumber] = useState(0);

  useEffect(() => {
    const timerId = setTimeout(() => {
      setCurrentNumber((prev) => (prev + 1) % totalSteps);
    }, interval);

    return () => clearTimeout(timerId);
  }, [currentNumber, totalSteps, interval]);

  const setStep = useCallback(
    (stepIndex: number) => {
      setCurrentNumber(stepIndex % totalSteps);
    },
    [totalSteps]
  );

  return { currentNumber, setStep };
}

function StepsNav({
  steps: stepItems,
  current,
  onChange,
}: {
  steps: readonly Step[];
  current: number;
  onChange: (index: number) => void;
}) {
  return (
    <div className="flex items-center gap-4">
      {stepItems.map((step, stepIdx) => {
        const isCompleted = current > stepIdx;
        const isCurrent = current === stepIdx;
        return (
          <div
            key={step.id}
            onClick={() => onChange(stepIdx)}
            className="flex items-center gap-2 cursor-pointer"
          >
            <div className={cn("flex-shrink-0", isCurrent && "ring-2 ring-primary p-0.5 rounded-full")}>
              {isCompleted ? (
                <CheckCircle className="w-6 h-6 text-primary" />
              ) : (
                <Circle
                  className={cn(
                    "w-6 h-6",
                    isCurrent ? "text-primary" : "text-muted-foreground"
                  )}
                />
              )}
            </div>
            <span className={cn("text-sm font-medium", isCurrent ? "text-foreground" : "text-muted-foreground")}>
              {step.name}
            </span>
          </div>
        );
      })}
    </div>
  );
}

const StepImage = forwardRef(({ src, alt, className, ...props }: any, ref: any) => {
  return (
    <img
      ref={ref}
      src={src}
      alt={alt}
      className={className}
      onError={(e: any) => {
        e.currentTarget.src = "https://placehold.co/600x400/1a1a1a/ffffff?text=Image";
      }}
      {...props}
    />
  );
});
StepImage.displayName = "StepImage";

const MotionStepImage = motion(StepImage);

export function FeatureCarousel() {
  const { currentNumber: step, setStep } = useNumberCycler();
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove({
    currentTarget,
    clientX,
    clientY,
  }: React.MouseEvent) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  const backgroundImage = useMotionTemplate`radial-gradient(
    ${mouseX} ${mouseY},
    rgba(79, 172, 254, 0.1),
    rgba(79, 172, 254, 0) 50%
  )`;

  const renderStepContent = () => {
    switch (step) {
      case 0:
        return (
          <div className="flex gap-6">
            <MotionStepImage
              key="img1"
              src="https://images.unsplash.com/photo-1618761714954-0b8cd0026356?q=80&w=400&h=300&fit=crop"
              alt="Step 1 Image 1"
              className="w-1/2 rounded-lg border border-border"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
            />
            <MotionStepImage
              key="img2"
              src="https://images.unsplash.com/photo-1607705703571-c5a8695f18f6?q=80&w=400&h=300&fit=crop"
              alt="Step 1 Image 2"
              className="w-1/2 rounded-lg border border-border"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3, delay: 0.1 }}
            />
          </div>
        );
      case 1:
        return (
          <div className="flex gap-6">
            <MotionStepImage
              key="img3"
              src="https://images.unsplash.com/photo-1542393545-10f5cde2c810?q=80&w=400&h=300&fit=crop"
              alt="Step 2 Image 1"
              className="w-1/2 rounded-lg border border-border"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
            />
            <MotionStepImage
              key="img4"
              src="https://images.unsplash.com/photo-1504639725590-34d0984388bd?q=80&w=400&h=300&fit=crop"
              alt="Step 2 Image 2"
              className="w-1/2 rounded-lg border border-border"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3, delay: 0.1 }}
            />
          </div>
        );
      case 2:
        return (
          <MotionStepImage
            key="img5"
            src="https://images.unsplash.com/photo-1587620962725-abab7fe55159?q=80&w=600&h=400&fit=crop"
            alt="Step 3 Image"
            className="w-full rounded-lg border border-border"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3 }}
          />
        );
      case 3:
        return (
          <MotionStepImage
            key="img6"
            src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=600&h=400&fit=crop"
            alt="Step 4 Image"
            className="w-full rounded-lg border border-border"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3 }}
          />
        );
      default:
        return null;
    }
  };

  return (
    <section className="section-padding">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div
            className="rounded-lg border border-border p-8 bg-card"
            onMouseMove={handleMouseMove}
            style={{ background: backgroundImage as any }}
          >
            <div className="flex flex-col gap-8">
              <div>
                <span className="text-primary text-sm font-semibold uppercase tracking-widest">
                  {steps[step].name}
                </span>
                <h3 className="text-2xl font-bold text-foreground mt-2">
                  {steps[step].title}
                </h3>
                <p className="text-muted-foreground mt-4">
                  {steps[step].description}
                </p>
              </div>

              <StepsNav steps={steps} current={step} onChange={setStep} />
            </div>
          </div>

          <div className="flex items-center justify-center">
            <AnimatePresence mode="wait">
              {renderStepContent()}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
