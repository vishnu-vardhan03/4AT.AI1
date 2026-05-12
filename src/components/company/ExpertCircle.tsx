interface ExpertCardProps {
  name: string;
  role: string;
  image?: string;
  objectPosition?: string;
}

const ExpertCard = ({ name, role, image, objectPosition = 'top' }: ExpertCardProps) => (
  <div className="group flex flex-col items-center text-center cursor-pointer">
    {image ? (
      <div className="w-3/4 aspect-square overflow-hidden rounded-lg mb-3 hover:scale-[1.02] transition-all duration-300">
        <img
          src={image}
          alt={name}
          loading="lazy"
          decoding="async"
          style={{ objectPosition }}
          className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
        />
      </div>
    ) : (
      <div className="w-3/4 aspect-square rounded-lg mb-3 bg-[#1a1a1a] border border-gray-700 flex items-center justify-center">
        <span className="text-3xl font-bold text-primary">
          {name.charAt(0)}
        </span>
      </div>
    )}
    <h3 className="text-[15px] font-semibold text-white leading-snug font-sans">
      {name}
    </h3>
    <p className="text-xs text-primary font-sans mt-1">{role}</p>
  </div>
);

const expertMembers = [
  { name: 'Pragati Lachhiramka',     role: 'Accounting Manager',  image: '/lovable-uploads/82th image.png', objectPosition: 'center' },
  { name: 'Sindhura Tata',           role: 'Assistant Manager',   image: '/lovable-uploads/73th image.jpg' },
  { name: 'Sidhardha Nvn',           role: 'Assistant Manager',   image: '/lovable-uploads/77th image.jpg' },
  { name: 'Surya Teja Sabbavarapu',  role: 'Assistant Manager',   image: '/lovable-uploads/64th image.jpg' },
  { name: 'Vijaya Simha Parnasala',  role: 'Assistant Manager',   image: '/lovable-uploads/63th image.jpg' },
  { name: 'Kiran Vasvani',           role: 'Assistant Manager',   image: '/lovable-uploads/76th image.jpg' },
];

export const ExpertCircle = () => (
  <section className="section-padding bg-black">
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-14">
        <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
          The Expert Circle
        </h2>
        <p className="text-gray-400 text-lg max-w-2xl mx-auto font-sans">
          A curated network of industry leaders, advisors, and domain experts driving innovation at 4AT.AI.
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-8">
        {expertMembers.map((expert, i) => (
          <ExpertCard key={i} name={expert.name} role={expert.role} image={expert.image} />
        ))}
      </div>
    </div>
  </section>
);
