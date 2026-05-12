import { BounceCard, CardTitle } from '@/components/ui/bounce-card-features';
import { Lightbulb, Users, Shield, Award, TrendingUp } from 'lucide-react';

const values = [
  {
    icon: <Lightbulb className="size-8 text-primary" />,
    title: 'Innovation',
    description: 'We believe in challenging the ordinary. At 4AT.AI, innovation means creating smarter ways to solve problems and shaping the future of finance with AI.',
    gradient: 'from-primary/20 to-primary/5',
  },
  {
    icon: <Users className="size-8 text-accent" />,
    title: 'Collaboration',
    description: 'We grow together. By working side by side with our clients and teams, we design solutions that truly fit their goals and make an impact.',
    gradient: 'from-accent/20 to-accent/5',
  },
  {
    icon: <Shield className="size-8 text-primary" />,
    title: 'Integrity',
    description: 'Trust is non-negotiable. Every decision we make and every solution we deliver is built on ethics, transparency, and responsibility.',
    gradient: 'from-primary/20 to-primary/5',
  },
  {
    icon: <Award className="size-8 text-accent" />,
    title: 'Excellence',
    description: 'Good is never enough. We aim for precision, quality, and lasting results that our clients can see, measure, and rely on.',
    gradient: 'from-accent/20 to-accent/5',
  },
  {
    icon: <TrendingUp className="size-8 text-primary" />,
    title: 'Growth',
    description: 'We succeed when you succeed. Our purpose is to help people, businesses, and industries scale with confidence and resilience in the AI era.',
    gradient: 'from-primary/20 to-primary/5',
  },
];

export const CoreValues = () => {
  return (
    <section className="section-padding">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-primary font-sans text-sm font-semibold uppercase tracking-widest mb-3">What Drives Us</p>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">Our Core Values</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {values.map((value, i) => (
            <BounceCard key={i} className="min-h-[250px] flex flex-col items-center justify-center text-center gap-4">
              <div className={`p-4 rounded-full bg-gradient-to-br ${value.gradient}`}>
                {value.icon}
              </div>
              <CardTitle>{value.title}</CardTitle>
              <p className="text-sm text-muted-foreground font-sans leading-relaxed px-4">
                {value.description}
              </p>
            </BounceCard>
          ))}
        </div>
      </div>
    </section>
  );
};
