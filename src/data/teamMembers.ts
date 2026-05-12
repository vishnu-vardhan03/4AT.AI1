export interface TeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
  bio: string;
  objectPosition?: string;
}

export const teamMembers: TeamMember[] = [
  {
    id: 'ravi-krovvidi',
    name: 'Ravi Krovvidi',
    role: 'Founder & Managing Partner',
    image: '/lovable-uploads/40th image.png',
    bio: "Over 20 years of expertise in Finance & Accounting with leadership across global Pharma, IT, and Service industries. A Qualified Accountant and FP&A expert driving 4AT's vision of trusted, technology-enabled transformation.",
  },
  {
    id: 'aruna-sharma',
    name: 'Aruna Sharma',
    role: 'Co-Founder & Managing Partner',
    image: '/lovable-uploads/37th image.jpg',
    bio: '15+ years in Public Accounting and Financial Services. Part of the pioneer group establishing Big 4 offshore services in India. Deep expertise in SEC audits, Benefit Plan Audits, and M&A Transaction Services.',
  },
  {
    id: 'vetukuri-prudvi-raju',
    name: 'Vetukuri Prudvi Raju',
    role: 'Chief Executive Officer (CEO)',
    image: '/lovable-uploads/81th image.png',
    bio: 'Visionary CEO leading 4AT.AI with a focus on building intelligent, scalable solutions that transform finance and enterprise operations across global markets.',
  },
  {
    id: 'shashank',
    name: 'Shashank',
    role: 'Associate Partner',
    image: '/lovable-uploads/38th image.jpg',
    bio: '7+ years across internal and external audits, financial reporting, and business process reviews. Passionate mentor who has trained numerous professionals in accounting and audit.',
  },
  {
    id: 'vinita-anand-shastry',
    name: 'Vinita Anand Shastry',
    role: 'Associate Partner',
    image: '/lovable-uploads/36th image.jpg',
    bio: "Contributing to 4AT's mission of transforming Accounting, Audit, Assurance, and Advisory with deep industry knowledge and client-focused insights. A collaborative leader strengthening our consulting solutions.",
  },
  {
    id: 'bhavana-chiriki',
    name: 'Bhavana Chiriki',
    role: 'People & Operations Leader',
    image: '/lovable-uploads/39th image.jpg',
    bio: 'A new generation leader bringing a people-first approach to transformation. Bridging people, processes, and technology across 4AT Consulting, 4AT.AI, and 4AT Academy to build future-ready organizations.',
  },
  {
    id: 'vandita-kondapaneni',
    name: 'Vandita Kondapaneni',
    role: 'Manager',
    image: '/lovable-uploads/41th image.png',
    objectPosition: 'center 20%',
    bio: "Driving operational excellence and strategic initiatives across 4AT's growing portfolio. Focused on building scalable systems that empower teams and deliver consistent client value.",
  },
  {
    id: 'vivek-varshith-velichala',
    name: 'Vivek Varshith Velichala',
    role: 'Manager',
    image: '/lovable-uploads/42th image.jpg',
    bio: 'Spearheading the technology vision at 4AT.AI, building intelligent automation solutions that redefine how finance and audit teams operate in the modern enterprise.',
  },
];
