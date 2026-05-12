import { AnimatedTestimonials } from '@/components/ui/animated-testimonials';

const teamMembers = [
  {
    name: 'Ravi Krovvidi',
    designation: 'Founder & Visionary Leader',
    quote:
      'Over 20 years of expertise in Finance & Accounting with leadership across global Pharma, IT, and Service industries. A Qualified Accountant and FP&A expert driving 4AT\'s vision of trusted, technology-enabled transformation.',
    src: '/lovable-uploads/40th image.png',
    objectPosition: 'center 30%',
  },
  {
    name: 'Aruna Sharma',
    designation: 'Co-Founder & Assurance Leader',
    quote:
      '15+ years in Public Accounting and Financial Services. Part of the pioneer group establishing Big 4 offshore services in India. Deep expertise in SEC audits, Benefit Plan Audits, and M&A Transaction Services.',
    src: '/lovable-uploads/37th image.jpg',
    objectPosition: 'center 10%',
  },
  {
    name: 'Shashank',
    designation: 'Associate Partner',
    quote:
      '7+ years across internal and external audits, financial reporting, and business process reviews. Passionate mentor who has trained numerous professionals in accounting and audit.',
    src: '/lovable-uploads/38th image.jpg',
    objectPosition: 'center 15%',
  },
  {
    name: 'Vinita Anand Shastry',
    designation: 'Associate Partner',
    quote:
      'Contributing to 4AT\'s mission of transforming Accounting, Audit, Assurance, and Advisory with deep industry knowledge and client-focused insights. A collaborative leader strengthening our consulting solutions.',
    src: '/lovable-uploads/36th image.jpg',
    objectPosition: 'center 10%',
  },
  {
    name: 'Vandita Kondapaneni',
    designation: 'People & Operations Leader',
    quote:
      'A new generation leader bringing a people-first approach to transformation. Bridging people, processes, and technology across 4AT Consulting, 4AT.AI, and 4AT Academy to build future-ready organizations.',
    src: '/lovable-uploads/41th image.png',
    objectPosition: 'center 15%',
  },
  {
    name: 'Bhavana Chiriki',
    designation: 'Operations & Strategy',
    quote:
      'Driving operational excellence and strategic initiatives across 4AT\'s growing portfolio. Focused on building scalable systems that empower teams and deliver consistent client value.',
    src: '/lovable-uploads/39th image.jpg',
    objectPosition: 'center 10%',
  },
  {
    name: 'Vivek Varshith Velichala',
    designation: 'Technology & Innovation',
    quote:
      'Spearheading the technology vision at 4AT.AI, building intelligent automation solutions that redefine how finance and audit teams operate in the modern enterprise.',
    src: '/lovable-uploads/42th image.png',
    objectPosition: 'center 15%',
  },
];

export const Team = () => {
  return (
    <section id="team" className="section-padding">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <p className="text-primary font-sans text-sm font-semibold uppercase tracking-widest mb-3">
            Our Leadership
          </p>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
            Meet the Team Behind 4AT.AI
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto font-sans">
            Decades of expertise in Accounting, Audit, Assurance, Advisory, and
            Technology — united by a shared vision for innovation.
          </p>
        </div>
        <AnimatedTestimonials testimonials={teamMembers} autoplay />
      </div>
    </section>
  );
};
