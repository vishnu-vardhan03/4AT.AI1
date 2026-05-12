import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { teamMembers } from '@/data/teamMembers';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';

const LeaderProfile = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const member = teamMembers.find((m) => m.id === id);

  if (!member) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <p className="text-white text-xl">Leader not found.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black">
      <Header />
      <main className="max-w-5xl mx-auto px-4 md:px-6 pt-32 pb-20">
        {/* Back button */}
        <button
          onClick={() => { navigate(-1); window.scrollTo({ top: 0 }); }}
          className="flex items-center gap-2 text-gray-400 hover:text-white active:scale-95 transition-all duration-150 mb-12 font-sans text-sm cursor-pointer select-none"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Leadership
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          {/* Image */}
          <div className="w-full max-w-sm aspect-[4/5] overflow-hidden mx-auto md:mx-0">
            <img
              src={member.image}
              alt={member.name}
              className="w-full h-full object-cover object-top"
            />
          </div>

          {/* Content */}
          <div className="flex flex-col">
            <p className="text-primary font-sans text-sm font-semibold uppercase tracking-widest mb-4">
              Our Leadership
            </p>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-3">
              {member.name}
            </h1>
            <p className="text-primary text-lg font-sans border-l-2 border-primary pl-4 mb-10">
              {member.role}
            </p>
            <hr className="border-gray-800 mb-10" />
            <p className="text-gray-400 text-lg font-sans leading-relaxed">
              {member.bio}
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default LeaderProfile;
