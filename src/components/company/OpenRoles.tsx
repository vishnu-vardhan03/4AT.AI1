import { Careers4 } from '@/components/ui/careers-4';

const openRoles = [
  {
    category: 'AI & Engineering',
    openings: [
      { title: 'AI/ML Engineers → Train and scale intelligent agents', location: 'Remote / Hybrid', url: 'mailto:careers@4at.ai' },
      { title: 'Data Scientists → Turn data into intelligence', location: 'Remote / Hybrid', url: 'mailto:careers@4at.ai' },
      { title: 'Full-Stack Developers → Build future-ready platforms', location: 'Remote / Hybrid', url: 'mailto:careers@4at.ai' },
    ],
  },
  {
    category: 'Design & Advisory',
    openings: [
      { title: 'Product Designers → Make AI intuitive & human-friendly', location: 'Remote', url: 'mailto:careers@4at.ai' },
      { title: 'Consulting Associates → Fuse finance expertise with AI-driven advisory', location: 'Hybrid', url: 'mailto:careers@4at.ai' },
      { title: 'Interns & Young Innovators → Bring fresh ideas and energy', location: 'Remote / On-site', url: 'mailto:careers@4at.ai' },
    ],
  },
];

export const OpenRoles = () => {
  return <Careers4 heading="Open Roles" jobs={openRoles} />;
};
