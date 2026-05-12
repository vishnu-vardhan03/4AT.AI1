export function IntegrationSection() {
  const logos = [
    { name: 'Deloitte', ext: 'png' },
    { name: 'FintechForce', ext: 'png' },
    { name: 'BharatMotors', ext: 'png' },
    { name: 'TeamLease', ext: 'webp' },
    { name: 'AEMETIS', ext: 'png' },
    { name: 'BPM', ext: 'jpeg' },
    { name: 'BDO', ext: 'png' },
    { name: 'SSF', ext: 'png' },
  ];

  return (
    <section className="py-20 bg-background overflow-hidden">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
            OUR CLIENTS
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Integrate with the Best Finance & Accounting Tools
          </p>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            4AT.AI works seamlessly with the finance systems you already use.
          </p>
        </div>

        <div className="relative">
          <div className="flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_20%,black_80%,transparent)]">
            <div className="flex animate-scroll gap-16 pr-16">
              {[...logos, ...logos].map((logo, i) => (
                <div
                  key={i}
                  className="flex-shrink-0 w-40 h-20 flex items-center justify-center grayscale hover:grayscale-0 transition-all duration-300 hover:scale-110"
                >
                  <img
                    src={`/lovable-uploads/${logo.name}.${logo.ext}`}
                    alt={logo.name}
                    className="max-w-full max-h-full object-contain"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-scroll {
          animation: scroll 30s linear infinite;
        }
        .animate-scroll:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
}
