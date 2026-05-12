import { FocusRail, type FocusRailItem } from '@/components/ui/focus-rail';

const partnerItems: FocusRailItem[] = [
  {
    id: 'seamless',
    title: 'Seamless Implementation',
    description: 'Our solutions are designed for smooth integration, letting partners lead the deployment while 4AT.AI provides AI and automation expertise.',
    meta: 'Integration',
    imageSrc: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=1000&auto=format&fit=crop',
  },
  {
    id: 'insights',
    title: 'Customer Insights',
    description: 'Gain actionable insights from collaborative engagements, combining our technology intelligence with partners\' process knowledge.',
    meta: 'Analytics',
    imageSrc: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1000&auto=format&fit=crop',
  },
  {
    id: 'impact',
    title: 'Expanded Impact',
    description: 'Extend your reach by driving digital transformation across finance, HR, accounting, and other business operations.',
    meta: 'Growth',
    imageSrc: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1000&auto=format&fit=crop',
  },
  {
    id: 'access',
    title: 'Comprehensive Solution Access',
    description: 'Leverage our end-to-end AI solutions for Accounting, Audit, HR, Finance, and Operations to deliver unified, intelligent business outcomes.',
    meta: 'Solutions',
    imageSrc: 'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=1000&auto=format&fit=crop',
  },
  {
    id: 'scalable',
    title: 'Scalable Collaboration',
    description: 'Explore opportunities in governance, change management, service delivery, and organizational design to ensure long-term growth and client success.',
    meta: 'Partnership',
    imageSrc: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1000&auto=format&fit=crop',
  },
];

export const PartnerBenefits = () => {
  return (
    <section className="section-padding">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-primary font-sans text-sm font-semibold uppercase tracking-widest mb-3">Partnerships</p>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">Partner Benefits</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto font-sans">
            Unlock the full potential of AI-driven collaboration with 4AT.AI.
          </p>
        </div>
        <FocusRail items={partnerItems} autoPlay interval={5000} />
      </div>
    </section>
  );
};
