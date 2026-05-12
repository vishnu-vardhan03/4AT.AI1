import FeaturesCards from '@/components/ui/feature-shader-cards';
import { Lightbulb, Target, Globe } from 'lucide-react';

const features = [
  {
    title: 'Smarter Business Outcomes',
    description:
      "Our partners' expertise combined with 4AT.AI's AI-powered solutions delivers unmatched efficiency, compliance, and transformation for businesses.",
    icon: <Lightbulb className="size-6" />,
  },
  {
    title: 'Committed Success',
    description:
      'Together, we ensure measurable business impact through intelligent automation, predictive analytics, and scalable digital solutions.',
    icon: <Target className="size-6" />,
  },
  {
    title: 'Global Delivery Capability',
    description:
      'Work with us to build implementation centers and frameworks that support global operations, ensuring consistent success across regions.',
    icon: <Globe className="size-6" />,
  },
];

export const WhyCollaborate = () => {
  return (
    <section id="collaborate">
      <FeaturesCards
        features={features}
        title="Why Collaborate with 4AT.AI"
        subtitle="Smarter partnerships for smarter outcomes — together, we transform finance and advisory for the future."
      />
    </section>
  );
};
