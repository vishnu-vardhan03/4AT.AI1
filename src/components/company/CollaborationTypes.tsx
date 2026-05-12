import RadialOrbitalTimeline from '@/components/ui/radial-orbital-timeline';
import { Handshake, Cloud, Globe, Settings, Database } from 'lucide-react';

const collaborationData = [
  {
    id: 1,
    title: 'Consulting & Advisory',
    date: 'Partners',
    content: 'Bring domain expertise to co-deliver AI-powered business solutions across industries.',
    category: 'Consulting',
    icon: Handshake,
    relatedIds: [2, 3],
    status: 'completed' as const,
    energy: 95,
  },
  {
    id: 2,
    title: 'Technology & Cloud',
    date: 'Partners',
    content: "Integrate 4AT.AI's AI tools with existing platforms for seamless operations.",
    category: 'Technology',
    icon: Cloud,
    relatedIds: [1, 5],
    status: 'completed' as const,
    energy: 90,
  },
  {
    id: 3,
    title: 'Industry Networks',
    date: 'Associations',
    content: 'Collaborate to drive sector-specific innovation and standards.',
    category: 'Networks',
    icon: Globe,
    relatedIds: [1, 4],
    status: 'in-progress' as const,
    energy: 70,
  },
  {
    id: 4,
    title: 'Service Providers',
    date: 'Partners',
    content: 'Expand operational efficiency, compliance, and automation capabilities together.',
    category: 'Services',
    icon: Settings,
    relatedIds: [3, 5],
    status: 'in-progress' as const,
    energy: 65,
  },
  {
    id: 5,
    title: 'ERP & Enterprise',
    date: 'Systems',
    content: 'Connect 4AT.AI solutions to core enterprise workflows and systems.',
    category: 'Enterprise',
    icon: Database,
    relatedIds: [2, 4],
    status: 'pending' as const,
    energy: 40,
  },
];

export const CollaborationTypes = () => {
  return (
    <section className="section-padding">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <p className="text-primary font-sans text-sm font-semibold uppercase tracking-widest mb-3">Collaborate</p>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">Types of Collaborations</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto font-sans">
            Explore partnership models designed for mutual growth and innovation.
          </p>
        </div>
        <RadialOrbitalTimeline timelineData={collaborationData} />
      </div>
    </section>
  );
};
