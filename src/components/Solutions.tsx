import { Calculator, ShieldCheck, TrendingUp, Zap, ArrowRight } from 'lucide-react';
import { GlowCard } from '@/components/ui/spotlight-card';
import { useNavigate } from 'react-router-dom';

const solutions = [
  {
    title: 'Accounting Automation',
    description:
      'GL, AP, AR, and reporting — fully automated with zero manual effort.',
    icon: Calculator,
    glowColor: 'blue' as const,
  },
  {
    title: 'Audit & Assurance',
    description:
      'Continuous reconciliations, compliance tracking, and evidence management made seamless.',
    icon: ShieldCheck,
    glowColor: 'green' as const,
  },
  {
    title: 'Advisory Insights',
    description:
      'Smarter decisions with forecasting, management reports, and performance analytics.',
    icon: TrendingUp,
    glowColor: 'purple' as const,
  },
  {
    title: 'Transformation',
    description:
      'Next-gen finance workflows with ERP integrations, RPA, and automation.',
    icon: Zap,
    glowColor: 'orange' as const,
  },
];

export const Solutions = () => {
  const navigate = useNavigate();

  const handleReadMore = () => {
    navigate('/solutions');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  return (
    <section id="solutions" className="section-padding">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-primary font-sans text-sm font-semibold uppercase tracking-widest mb-3">
            Our Solutions
          </p>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
            Intelligent Automation for Every Function
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto font-sans">
            End-to-end intelligent automation for every corner of your finance
            operations.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {solutions.map((solution) => (
            <GlowCard
              key={solution.title}
              glowColor={solution.glowColor}
              customSize
              className="min-h-[260px] flex flex-col"
            >
              <div className="relative z-10 flex flex-col h-full p-2">
                <div className="bg-card rounded-lg p-3 w-fit mb-4 border border-border">
                  <solution.icon className="size-6 text-primary" />
                </div>
                <h3 className="text-lg font-bold text-foreground mb-2 font-sans">
                  {solution.title}
                </h3>
                <p className="text-muted-foreground text-sm font-sans leading-relaxed">
                  {solution.description}
                </p>
                <button
                  onClick={handleReadMore}
                  className="mt-auto pt-4 inline-flex items-center gap-1 text-primary text-sm font-semibold hover:gap-2 transition-all"
                >
                  Read More <ArrowRight className="size-4" />
                </button>
              </div>
            </GlowCard>
          ))}
        </div>
      </div>
    </section>
  );
};
