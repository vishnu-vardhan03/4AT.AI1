import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { ReactNode } from 'react';

interface FeatureItem {
  icon: ReactNode;
  title: string;
  description: string;
}

interface Features2Props {
  title: string;
  subtitle: string;
  features: FeatureItem[];
}

const CardDecorator = ({ children }: { children: ReactNode }) => (
  <div className="relative mx-auto size-36 duration-200 [--color:hsl(var(--muted))] group-hover:[--color:hsl(var(--primary))]">
    <div
      aria-hidden
      className="absolute inset-0 bg-[linear-gradient(to_right,var(--color)_1px,transparent_1px),linear-gradient(to_bottom,var(--color)_1px,transparent_1px)] bg-[size:24px_24px]"
    />
    <div
      aria-hidden
      className="absolute inset-0 bg-radial from-transparent to-70% to-background"
    />
    <div className="bg-background absolute inset-0 m-auto flex size-12 items-center justify-center border-2 border-border shadow-sm rounded-lg">
      {children}
    </div>
  </div>
);

export function Features2({ title, subtitle, features }: Features2Props) {
  return (
    <section className="py-12 md:py-24">
      <div className="mx-auto max-w-5xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold md:text-4xl text-foreground">
            {title}
          </h2>
          <p className="mt-4 text-muted-foreground font-sans">{subtitle}</p>
        </div>
        <div className="mx-auto mt-8 grid max-w-sm gap-6 md:mt-16 md:max-w-full md:grid-cols-3 [&>*]:text-center">
          {features.map((feature, i) => (
            <Card key={i} className="group">
              <CardHeader>
                <CardDecorator>{feature.icon}</CardDecorator>
                <h3 className="mt-6 font-medium text-foreground font-sans">
                  {feature.title}
                </h3>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground font-sans">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
