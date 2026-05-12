interface MemberCardProps {
  name: string;
  role: string;
  image?: string;
}

const MemberCard = ({ name, role, image }: MemberCardProps) => (
  <div className="group flex flex-col items-center text-center cursor-pointer">
    {image ? (
      <div className="w-3/4 aspect-square overflow-hidden rounded-lg mb-3 hover:scale-[1.02] transition-all duration-300">
        <img
          src={image}
          alt={name}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover object-top grayscale group-hover:grayscale-0 transition-all duration-500"
        />
      </div>
    ) : (
      <div className="w-3/4 aspect-square rounded-lg mb-3 bg-[#1a1a1a] border border-gray-700 flex items-center justify-center">
        <span className="text-3xl font-bold text-primary">{name.charAt(0)}</span>
      </div>
    )}
    <h3 className="text-[15px] font-semibold text-white leading-snug font-sans">{name}</h3>
    <p className="text-xs text-primary font-sans mt-1">{role}</p>
  </div>
);

const members = [
  { name: 'Bharathi Aryasomayajula', role: 'Admin Manager',      image: '/lovable-uploads/74th image.jpg' },
  { name: 'Bhagat Reddy Metkadi',    role: 'Accounting Manager', image: '/lovable-uploads/75th image.jpg' },
  { name: 'Kiran Vasvani',           role: 'Audit Manager',      image: '/lovable-uploads/76th image.jpg' },
  { name: 'Sidhardha Nvn',           role: 'Accounting Manager', image: '/lovable-uploads/77th image.jpg' },
  { name: 'Surya Teja Sabbavarapu',  role: 'Accounting Manager', image: '/lovable-uploads/64th image.jpg' },
  { name: 'Sindhura Tata',           role: 'Accounting Manager', image: '/lovable-uploads/73th image.jpg' },
  { name: 'Vijaya Simha Parnasala',  role: 'Audit Manager',      image: '/lovable-uploads/63th image.jpg' },
  { name: 'Maitreyi Sistla',         role: 'SOX Manager',        image: '/lovable-uploads/69th image.jpg' },
  { name: 'Akhil Vudayagiri',        role: 'Audit Manager',      image: '/lovable-uploads/71th image.jpg' },
  { name: 'Bhargavi Boyapati',       role: 'Audit Manager',      image: '/lovable-uploads/70th image.jpg' },
  { name: 'Sudarshan Dadhich',       role: 'Talent Acquisition', image: '/lovable-uploads/72th image.jpg' },
];

export const ManagementTeam = () => (
  <section className="section-padding bg-black">
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-14">
        <p className="text-primary font-sans text-sm font-semibold uppercase tracking-widest mb-3">
          Our Team
        </p>
        <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
          Management Team
        </h2>
        <p className="text-gray-400 text-lg max-w-2xl mx-auto font-sans">
          The dedicated professionals driving excellence across operations, finance, audit, and people at 4AT.AI.
        </p>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8">
        {members.map((m, i) => (
          <MemberCard key={i} name={m.name} role={m.role} image={m.image} />
        ))}
      </div>
    </div>
  </section>
);
