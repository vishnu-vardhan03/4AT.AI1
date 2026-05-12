import { Timeline } from '@/components/ui/timeline';
import { Settings, Brain, Shield, Users, Lightbulb } from 'lucide-react';

const timelineData = [
  {
    title: 'Design & Configure',
    content: (
      <div className="space-y-4">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 rounded-lg bg-primary/10 border border-primary/20">
            <Settings className="size-5 text-primary" />
          </div>
        </div>
        <p className="text-foreground text-base md:text-lg font-semibold font-sans">
          Purpose-Built AI Agents
        </p>
        <p className="text-muted-foreground text-sm md:text-base font-sans leading-relaxed">
          Purpose-built AI agents for accounting, audit, assurance, or advisory — tailored to your specific business needs and workflows.
        </p>
      </div>
    ),
  },
  {
    title: 'Train with Context',
    content: (
      <div className="space-y-4">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 rounded-lg bg-primary/10 border border-primary/20">
            <Brain className="size-5 text-primary" />
          </div>
        </div>
        <p className="text-foreground text-base md:text-lg font-semibold font-sans">
          Contextual Intelligence
        </p>
        <p className="text-muted-foreground text-sm md:text-base font-sans leading-relaxed">
          Agents learn your data, policies, and workflows for accurate decision-making that improves over time.
        </p>
      </div>
    ),
  },
  {
    title: 'Deploy Securely',
    content: (
      <div className="space-y-4">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 rounded-lg bg-primary/10 border border-primary/20">
            <Shield className="size-5 text-primary" />
          </div>
        </div>
        <p className="text-foreground text-base md:text-lg font-semibold font-sans">
          Enterprise-Grade Security
        </p>
        <p className="text-muted-foreground text-sm md:text-base font-sans leading-relaxed">
          Operate within your enterprise environment to protect sensitive data with full compliance and risk management.
        </p>
      </div>
    ),
  },
  {
    title: 'Collaborate & Adapt',
    content: (
      <div className="space-y-4">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 rounded-lg bg-primary/10 border border-primary/20">
            <Users className="size-5 text-primary" />
          </div>
        </div>
        <p className="text-foreground text-base md:text-lg font-semibold font-sans">
          Continuous Improvement
        </p>
        <p className="text-muted-foreground text-sm md:text-base font-sans leading-relaxed">
          Agents work alone or together, continuously improving with your business needs and evolving processes.
        </p>
      </div>
    ),
  },
  {
    title: 'Deliver Insights',
    content: (
      <div className="space-y-4">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 rounded-lg bg-primary/10 border border-primary/20">
            <Lightbulb className="size-5 text-primary" />
          </div>
        </div>
        <p className="text-foreground text-base md:text-lg font-semibold font-sans">
          Actionable Intelligence
        </p>
        <p className="text-muted-foreground text-sm md:text-base font-sans leading-relaxed">
          Detect risks, suggest improvements, and support strategic decisions — turning data into actionable intelligence for your business.
        </p>
      </div>
    ),
  },
];

export const HowItWorks = () => {
  return (
    <section id="how-it-works" className="section-padding">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-primary font-sans text-sm font-semibold uppercase tracking-widest mb-3">
            Our Process
          </p>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
            How 4AT.AI Works
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto font-sans">
            Transforming finance and advisory with intelligent AI agents that
            automate tasks, strengthen compliance, and deliver strategic insights.
          </p>
        </div>
        <Timeline data={timelineData} />
      </div>
    </section>
  );
};
