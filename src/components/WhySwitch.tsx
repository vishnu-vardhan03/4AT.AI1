import { FeatureSteps } from '@/components/ui/feature-section';

const features = [
  {
    step: 'Step 1',
    title: 'Efficiency on Autopilot',
    content:
      'Intelligent AI agents handle repetitive tasks like invoice processing, reconciliation, and audit evidence collection — freeing your team to focus on high-value work.',
    image: '/lovable-uploads/45th image.png',
    aspectRatio: 2048 / 1365,
    alignWithStep: false,
  },
  {
    step: 'Step 2',
    title: 'Faster, Smarter Decisions',
    content:
      'Gain real-time insights and predictive analytics to act strategically and confidently.',
    image: '/lovable-uploads/46th image.png',
    aspectRatio: 2048 / 1159,
    alignWithStep: false,
  },
  {
    step: 'Step 3',
    title: 'Security & Compliance Built-In',
    content:
      'Operates within your infrastructure, ensuring full control, regulatory compliance, and risk management.',
    image: '/lovable-uploads/47th image.png',
    aspectRatio: 2121 / 1414,
    alignWithStep: false,
  },
  {
    step: 'Step 4',
    title: 'Measurable Impact',
    content:
      'Reduce operational costs, accelerate reporting, and improve margins — with results you can track.',
    image: '/lovable-uploads/48th image.png',
    aspectRatio: 2827 / 1060,
    alignWithStep: true,
  },
  {
    step: 'Step 5',
    title: 'Future-Ready Operations',
    content:
      'Transform your finance and advisory functions for scalability, agility, and long-term growth.',
    image: '/lovable-uploads/49th image.png',
    aspectRatio: 2048 / 1365,
    alignWithStep: false,
  },
];

export const WhySwitch = () => {
  return (
    <section id="why-switch" className="section-padding">
      <FeatureSteps
        features={features}
        title="Why Switch to 4AT.AI?"
        autoPlayInterval={4000}
      />
    </section>
  );
};
