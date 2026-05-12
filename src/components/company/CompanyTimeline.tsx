import { Timeline } from '@/components/ui/timeline';
import { Rocket, Award, Target, Globe } from 'lucide-react';

const companyTimeline = [
  {
    title: 'Foundation',
    content: (
      <div className="space-y-3">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 rounded-lg bg-primary/10 border border-primary/20">
            <Rocket className="size-5 text-primary" />
          </div>
        </div>
        <p className="text-foreground text-base font-semibold font-sans">4AT Consulting LLP Established</p>
        <p className="text-muted-foreground text-sm font-sans leading-relaxed">
          Founded with a vision to transform traditional accounting and audit practices through technology and innovation.
        </p>
      </div>
    ),
  },
  {
    title: 'Growth',
    content: (
      <div className="space-y-3">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 rounded-lg bg-primary/10 border border-primary/20">
            <Award className="size-5 text-primary" />
          </div>
        </div>
        <p className="text-foreground text-base font-semibold font-sans">Expanding Service Excellence</p>
        <p className="text-muted-foreground text-sm font-sans leading-relaxed">
          Expanded our service offerings across Accounting Automation, Audit & Assurance, Advisory Insights, and Transformation.
        </p>
      </div>
    ),
  },
  {
    title: '4AT Academy',
    content: (
      <div className="space-y-3">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 rounded-lg bg-primary/10 border border-primary/20">
            <Target className="size-5 text-primary" />
          </div>
        </div>
        <p className="text-foreground text-base font-semibold font-sans">Training the Next Generation</p>
        <p className="text-muted-foreground text-sm font-sans leading-relaxed">
          Launched 4AT Academy to train and develop the next generation of finance and audit professionals.
        </p>
      </div>
    ),
  },
  {
    title: '4AT.AI',
    content: (
      <div className="space-y-3">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 rounded-lg bg-primary/10 border border-primary/20">
            <Globe className="size-5 text-primary" />
          </div>
        </div>
        <p className="text-foreground text-base font-semibold font-sans">The AI-Powered Future</p>
        <p className="text-muted-foreground text-sm font-sans leading-relaxed">
          Launched 4AT.AI — our intelligent automation platform deploying purpose-built AI agents for finance operations globally.
        </p>
      </div>
    ),
  },
];

export const CompanyTimeline = () => {
  return (
    <section className="section-padding">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-primary font-sans text-sm font-semibold uppercase tracking-widest mb-3">Our Journey</p>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">Building the Future of Finance</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto font-sans">
            From our founding to the launch of 4AT.AI, every milestone has been driven by our commitment to innovation.
          </p>
        </div>
        <Timeline data={companyTimeline} />
      </div>
    </section>
  );
};
