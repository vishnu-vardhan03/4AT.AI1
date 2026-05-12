import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

interface ProcessStep {
  title: string;
  description: string;
}

interface Feature {
  title: string;
  description: string;
}

interface Metric {
  value: string;
  label: string;
}

interface SolutionModuleTemplateProps {
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  processSteps: ProcessStep[];
  features: Feature[];
  metrics: Metric[];
  backLink?: string;
}

export const SolutionModuleTemplate = ({
  title,
  subtitle,
  icon,
  processSteps,
  features,
  metrics,
  backLink = '/solutions/finance'
}: SolutionModuleTemplateProps) => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24 pb-16">
        <div className="max-w-6xl mx-auto px-4 md:px-6">
          <Link to={backLink} className="inline-flex items-center gap-2 text-primary hover:underline mb-8">
            <ArrowLeft className="w-4 h-4" />
            Back to Finance Solutions
          </Link>
          
          <div className="mb-12">
            <div className="flex items-center gap-4 mb-6">
              <div className="bg-primary/10 rounded-lg p-4">
                {icon}
              </div>
              <h1 className="text-4xl md:text-6xl font-bold text-foreground">{title}</h1>
            </div>
            <p className="text-muted-foreground text-lg max-w-3xl">
              {subtitle}
            </p>
          </div>

          {/* Process Steps */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-6">How It Works</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {processSteps.map((step, i) => (
                <div key={i} className="bg-card border border-border rounded-lg p-6">
                  <div className="text-3xl font-bold text-primary mb-3">{i + 1}</div>
                  <h3 className="text-lg font-bold text-foreground mb-2">{step.title}</h3>
                  <p className="text-sm text-muted-foreground">{step.description}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Features */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-6">Key Features</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {features.map((feature, i) => (
                <div key={i} className="bg-card border border-border rounded-lg p-6">
                  <h3 className="text-xl font-bold text-foreground mb-3">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Metrics */}
          <section className="mb-12 bg-card/50 rounded-2xl p-8">
            <h2 className="text-3xl font-bold text-foreground mb-8 text-center">Impact & Results</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {metrics.map((metric, i) => (
                <div key={i} className="text-center">
                  <div className="text-4xl md:text-5xl font-bold text-primary mb-2">{metric.value}</div>
                  <p className="text-muted-foreground">{metric.label}</p>
                </div>
              ))}
            </div>
          </section>

          <div className="flex gap-4">
            <Button size="lg">Get Started</Button>
            <Button size="lg" variant="outline">Schedule Demo</Button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};
