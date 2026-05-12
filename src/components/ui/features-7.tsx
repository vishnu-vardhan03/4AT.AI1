import { ReactNode } from 'react';

interface FeatureItem {
  icon: ReactNode;
  title: string;
  description: string;
}

interface Features7Props {
  title: string;
  subtitle: string;
  image: string;
  features: FeatureItem[];
}

export function Features7({ title, subtitle, image, features }: Features7Props) {
  return (
    <section className="py-12 md:py-24 bg-background">
      <div className="mx-auto max-w-5xl space-y-8 px-6 md:space-y-16">
        <div className="relative z-10 grid items-center gap-8 md:grid-cols-2 md:gap-12">
          {/* Text Side */}
          <div className="md:pr-6">
            <h2 className="text-3xl font-bold md:text-4xl lg:text-5xl text-foreground">
              {title}
            </h2>
            <p className="mt-4 text-muted-foreground font-sans leading-relaxed">
              {subtitle}
            </p>
          </div>

          {/* Visual Side */}
          <div className="relative mx-auto w-full max-w-lg space-y-4">
            {/* Hero Image */}
            <div className="relative overflow-hidden rounded-2xl border border-border">
              <div className="bg-muted aspect-[16/10]">
                <img
                  src={image}
                  alt={title}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
            </div>

            {/* Feature Cards Grid */}
            <div className="grid grid-cols-2 gap-2">
              {features.map((feature, i) => (
                <div
                  key={i}
                  className="rounded-xl border border-border bg-card p-4 flex flex-col gap-1"
                >
                  <div className="flex items-center gap-2">
                    <span className="text-primary">{feature.icon}</span>
                    <h3 className="font-medium text-foreground font-sans text-sm">
                      {feature.title}
                    </h3>
                  </div>
                  <p className="text-xs text-muted-foreground font-sans">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
