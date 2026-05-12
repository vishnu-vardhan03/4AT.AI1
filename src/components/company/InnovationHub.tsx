export const InnovationHub = () => (
  <section className="section-padding bg-black">
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-14">
        <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">The Innovation Hub</h2>
        <p className="text-gray-400 text-lg max-w-2xl mx-auto font-sans">
          Where ideas meet execution — the creative and technical engine powering 4AT.AI's future.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="overflow-hidden rounded-2xl border border-gray-800 hover:border-primary/50 transition-colors duration-300">
          <img
            src="/lovable-uploads/90th image.png"
            alt="Innovation Hub"
            loading="lazy"
            className="w-full h-full object-cover aspect-video hover:scale-105 transition-transform duration-500"
          />
        </div>
        <div className="overflow-hidden rounded-2xl border border-gray-800 hover:border-primary/50 transition-colors duration-300">
          <img
            src="/lovable-uploads/91th image.png"
            alt="Innovation Hub"
            loading="lazy"
            className="w-full h-full object-cover aspect-video hover:scale-105 transition-transform duration-500"
          />
        </div>
      </div>
    </div>
  </section>
);
