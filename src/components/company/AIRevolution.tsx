import { Gallery4, Gallery4Item } from '@/components/ui/gallery4';

const insightItems: Gallery4Item[] = [
  {
    id: 'accounting-productivity',
    title: 'Automating Accounting Productivity',
    description:
      'Research from MIT Sloan illustrates how AI is transforming accounting by automating repetitive processes and accelerating reporting cycles. 4AT.AI brings this vision into practice.',
    href: '#',
    image:
      'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&auto=format&fit=crop',
  },
  {
    id: 'internal-audit',
    title: 'Strengthening Internal Audit and Compliance',
    description:
      'AI agents can streamline risk assessments, compliance checks, and audit planning. 4AT.AI embeds intelligent compliance agents directly into organizational systems.',
    href: '#',
    image:
      'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=800&auto=format&fit=crop',
  },
  {
    id: 'agentic-ai',
    title: 'Advancing Agentic AI in Auditing',
    description:
      'Autonomous agents collaborate to perform complex audit tasks. This principle is central to 4AT.AI: multiple specialized agents working together with human oversight.',
    href: '#',
    image:
      'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&auto=format&fit=crop',
  },
  {
    id: 'global-leaders',
    title: 'Industry Adoption by Global Leaders',
    description:
      'Leading firms like KPMG have integrated AI agents into their audit platforms. 4AT.AI democratizes this capability for organizations of all sizes.',
    href: '#',
    image:
      'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800&auto=format&fit=crop',
  },
  {
    id: 'professional-services',
    title: 'Practical Applications in Professional Services',
    description:
      'CPAs are using AI in communication, technical analysis, and reporting. Discover how 4AT.AI accelerates professional workflows.',
    href: '#',
    image:
      'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&auto=format&fit=crop',
  },
  {
    id: 'trust-security',
    title: 'Ensuring Trust, Reliability, and Security',
    description:
      'Trust, accountability, and reliability are essential to the success of AI agents. 4AT.AI was designed with these principles at its core.',
    href: '#',
    image:
      'https://images.unsplash.com/photo-1563986768609-322da13575f2?w=800&auto=format&fit=crop',
  },
  {
    id: 'advisory-tax',
    title: 'Enhancing Advisory and Tax Functions',
    description:
      'AI enables professionals to transition from compliance-driven tasks to advisory roles. 4AT.AI automates routine compliance work for advisory excellence.',
    href: '#',
    image:
      'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&auto=format&fit=crop',
  },
];

export const AIRevolution = () => {
  return (
    <section className="section-padding">
      <div className="text-center mb-4">
        <p className="text-primary font-sans text-sm font-semibold uppercase tracking-widest mb-3">
          Insights
        </p>
      </div>
      <Gallery4
        title="The AI Revolution in Finance: Why 4AT.AI Leads the Way"
        description="The financial services industry is undergoing a profound transformation. AI has moved beyond experimentation and is now delivering measurable impact in Accounting, Audit, Assurance, and Advisory. 4AT.AI addresses the critical challenge of adopting AI securely, reliably, and at scale."
        items={insightItems}
      />
    </section>
  );
};
