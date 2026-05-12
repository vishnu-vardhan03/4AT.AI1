import { Link } from 'react-router-dom';
import { teamMembers } from '@/data/teamMembers';

const TeamCard = ({ id, name, role, image, objectPosition }: { id: string; name: string; role: string; image: string; objectPosition?: string }) => (
  <Link to={`/company/leadership/${id}`}>
    <div className="group flex flex-col bg-[#1a1a1a] hover:bg-[#222] transition-colors duration-300 cursor-pointer">
      <div className="overflow-hidden aspect-[4/5] w-full">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
          style={{ objectPosition: objectPosition ?? 'top' }}
        />
      </div>
      <div className="px-6 py-5 border-t-2 border-primary text-center">
        <h3 className="text-white text-lg font-semibold leading-snug mb-1">{name}</h3>
        <p className="text-gray-400 text-sm font-sans">{role}</p>
      </div>
    </div>
  </Link>
);

export const CompanyLeadership = () => (
  <section id="team" className="section-padding bg-black">
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-14">
        <p className="text-primary font-sans text-sm font-semibold uppercase tracking-widest mb-3">
          Our Leadership
        </p>
        <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
          Meet the Team Behind 4AT.AI
        </h2>
        <p className="text-gray-400 text-lg max-w-2xl mx-auto font-sans">
          Decades of expertise in Accounting, Audit, Assurance, Advisory, and Technology — united by a shared vision for innovation.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {teamMembers.slice(0, 6).map((member) => (
          <TeamCard key={member.id} id={member.id} name={member.name} role={member.role} image={member.image} objectPosition={member.objectPosition} />
        ))}
      </div>

      {/* Last 2 cards centered */}
      <div className="flex justify-center gap-6 mt-6">
        {teamMembers.slice(6).map((member) => (
          <div key={member.id} className="w-full sm:w-1/2 lg:w-1/3">
            <TeamCard id={member.id} name={member.name} role={member.role} image={member.image} objectPosition={member.objectPosition} />
          </div>
        ))}
      </div>
    </div>
  </section>
);
