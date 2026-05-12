import { Features2 } from '@/components/ui/features-2';
import { Bot, Lock, BarChart3 } from 'lucide-react';

const features = [
  {
    icon: <Bot className="size-5 text-primary" />,
    title: 'Purpose-Built AI Agents',
    description: 'Agents purpose-built for accounting, audit, assurance, and advisory. End-to-end automation with human oversight at critical checkpoints.',
  },
  {
    icon: <Lock className="size-5 text-primary" />,
    title: 'Secure & Compliant',
    description: 'Full compliance and data security through on-premise deployment. Your data stays within your infrastructure at all times.',
  },
  {
    icon: <BarChart3 className="size-5 text-primary" />,
    title: 'Measurable Results',
    description: 'Measurable improvements in margins, decision-making, and long-term value. Track ROI with clear, quantifiable outcomes.',
  },
];

export const WhyChoose = () => {
  return (
    <div>
      <div className="text-center pt-20">
        <p className="text-primary font-sans text-sm font-semibold uppercase tracking-widest mb-3">Why Us</p>
      </div>
      <Features2
        title="Why Choose 4AT.AI?"
        subtitle="The message is clear: AI agents are redefining the future of finance. Leading firms are already implementing them. 4AT.AI makes this transformation secure, scalable, and accessible."
        features={features}
      />
      {/* Industry Insights */}
      <div className="max-w-5xl mx-auto px-6 pb-12 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="rounded-2xl border border-border bg-card p-6">
          <h4 className="font-bold text-foreground mb-2 font-sans">AI in Banking & Finance</h4>
          <p className="text-sm text-muted-foreground font-sans">Fraud detection, customer support, credit scoring, algorithmic trading, and regulatory compliance — all powered by AI.</p>
        </div>
        <div className="rounded-2xl border border-border bg-card p-6">
          <h4 className="font-bold text-foreground mb-2 font-sans">Transforming Risk Management</h4>
          <p className="text-sm text-muted-foreground font-sans">Predictive analytics, real-time monitoring, and automated compliance for faster, smarter decision-making.</p>
        </div>
        <div className="rounded-2xl border border-border bg-card p-6">
          <h4 className="font-bold text-foreground mb-2 font-sans">Future of Wealth Management</h4>
          <p className="text-sm text-muted-foreground font-sans">Robo-advisors, AI trading systems, and personalized insights making investment advisory more accessible.</p>
        </div>
      </div>
    </div>
  );
};
