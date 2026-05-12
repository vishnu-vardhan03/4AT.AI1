import { ConnoisseurStack } from '@/components/ui/connoisseur-stack-interactor';
import { Rocket, Lightbulb, Users } from 'lucide-react';

const careerItems = [
  {
    num: "01",
    name: "Be a Creator",
    clipId: "clip-original",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1000&auto=format&fit=crop"
  },
  {
    num: "02",
    name: "Infinite Learning",
    clipId: "clip-hexagons",
    image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=1000&auto=format&fit=crop"
  },
  {
    num: "03",
    name: "Culture of Builders",
    clipId: "clip-pixels",
    image: "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=1000&auto=format&fit=crop"
  },
];

const benefits = [
  {
    icon: Rocket,
    title: 'Be a Creator, Not Just an Employee',
    description: "Your ideas won't get lost in slides — they'll turn into real solutions that power enterprises.",
  },
  {
    icon: Lightbulb,
    title: 'Infinite Learning',
    description: 'AI moves fast. So do we. With our AI labs, hackathons, and cross-industry projects, your growth curve never flattens.',
  },
  {
    icon: Users,
    title: 'Culture of Builders',
    description: 'Flat, flexible, and future-focused. We thrive on collaboration, experimentation, and bold moves.',
  },
];

export const Careers = () => {
  return (
    <section id="careers" className="section-padding">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <p className="text-primary font-sans text-sm font-semibold uppercase tracking-widest mb-3">Join Us</p>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6">Careers at 4AT.AI</h2>
          <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
            Where Innovation Meets Impact. At 4AT.AI, we don't just build AI — we design the future of Accounting, Audit, Assurance, and Advisory. If you've ever wanted to be at the heart of an AI revolution, this is your stage.
          </p>
        </div>

        {/* Interactive Stack */}
        <div className="mb-16">
          <ConnoisseurStack items={careerItems} />
        </div>

        {/* Why Work With Us */}
        <div className="text-center mb-8">
          <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4">Why Work With Us?</h3>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <div key={index} className="text-center p-6 rounded-xl border border-border bg-card hover:border-primary/50 transition-colors">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10 text-primary mb-4">
                <benefit.icon className="w-6 h-6" />
              </div>
              <h4 className="text-lg font-semibold text-foreground mb-2">{benefit.title}</h4>
              <p className="text-muted-foreground text-sm">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
