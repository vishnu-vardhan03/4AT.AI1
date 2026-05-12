import React from "react";
import { cn } from "@/lib/utils";

interface Feature {
  title: string;
  description: string;
  icon: React.ReactNode;
}

interface FeaturesCardsProps {
  features: Feature[];
  title?: string;
  subtitle?: string;
  className?: string;
}

const gradientConfigs = [
  "from-[hsl(280,60%,20%)] via-[hsl(320,50%,25%)] to-[hsl(280,60%,20%)]",
  "from-[hsl(200,60%,18%)] via-[hsl(180,50%,22%)] to-[hsl(200,60%,18%)]",
  "from-[hsl(120,50%,16%)] via-[hsl(140,40%,20%)] to-[hsl(120,50%,16%)]",
  "from-[hsl(30,60%,20%)] via-[hsl(50,50%,24%)] to-[hsl(30,60%,20%)]",
  "from-[hsl(250,60%,20%)] via-[hsl(270,50%,25%)] to-[hsl(250,60%,20%)]",
  "from-[hsl(330,60%,20%)] via-[hsl(350,50%,25%)] to-[hsl(330,60%,20%)]",
];

export default function FeaturesCards({
  features,
  title = "Powerful Features",
  subtitle = "Everything you need to create stunning experiences",
  className,
}: FeaturesCardsProps) {
  return (
    <div className={cn("py-20 px-4 md:px-6", className)}>
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-primary font-sans text-sm font-semibold uppercase tracking-widest mb-3">
            Partnership
          </p>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
            {title}
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto font-sans">
            {subtitle}
          </p>
        </div>

        <div
          className={cn(
            "grid gap-6",
            features.length <= 3
              ? "grid-cols-1 md:grid-cols-3"
              : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
          )}
        >
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5"
            >
              {/* Gradient background */}
              <div
                className={cn(
                  "absolute inset-0 bg-gradient-to-br opacity-50 transition-opacity duration-300 group-hover:opacity-80",
                  gradientConfigs[index % gradientConfigs.length]
                )}
              />

              {/* Content */}
              <div className="relative z-10 p-8">
                <div className="mb-6 inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 text-primary">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3 font-sans">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed font-sans">
                  {feature.description}
                </p>
                <div className="mt-6 flex items-center gap-1 text-primary text-sm font-medium font-sans opacity-0 group-hover:opacity-100 transition-opacity">
                  Learn more
                  <svg
                    className="w-4 h-4 transform group-hover:translate-x-1 transition-transform"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
