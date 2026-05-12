import { Target, Eye } from 'lucide-react';

export const MissionVision = () => {
  return (
    <section id="mission-vision" className="section-padding">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="rounded-2xl border border-border bg-card p-8 md:p-10">
            <div className="p-3 rounded-lg bg-primary/10 border border-primary/20 w-fit mb-6">
              <Target className="size-6 text-primary" />
            </div>
            <h3 className="text-2xl font-bold text-foreground mb-4">Our Mission</h3>
            <p className="text-muted-foreground font-sans leading-relaxed">
              At 4AT.AI, our mission is to empower organizations to transform Accounting, Audit, Assurance, and Advisory through intelligent AI agents. We aim to automate routine tasks, strengthen compliance, and deliver actionable insights, enabling businesses to make smarter decisions, innovate faster, and achieve sustainable growth.
            </p>
          </div>
          <div className="rounded-2xl border border-border bg-card p-8 md:p-10">
            <div className="p-3 rounded-lg bg-accent/10 border border-accent/20 w-fit mb-6">
              <Eye className="size-6 text-accent" />
            </div>
            <h3 className="text-2xl font-bold text-foreground mb-4">Our Vision</h3>
            <p className="text-muted-foreground font-sans leading-relaxed">
              At 4AT.AI, our vision is to redefine the future of Accounting, Audit, Assurance, and Advisory through intelligent AI. We aim to empower businesses with intelligent agents that enhance accuracy, strengthen compliance, and unlock strategic value — transforming how organizations operate, make decisions, and grow.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
