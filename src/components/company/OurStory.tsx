import { HoverPreview, HoverLink } from '@/components/ui/hover-preview';

const previewData = {
  consulting: {
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=560&h=320&fit=crop",
    title: "4AT Consulting",
    subtitle: "Decades of financial expertise and innovation",
  },
  ai: {
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=560&h=320&fit=crop",
    title: "4AT.AI Platform",
    subtitle: "Intelligent AI agents for business automation",
  },
  agents: {
    image: "https://images.unsplash.com/photo-1535378917042-10a22c95931a?w=560&h=320&fit=crop",
    title: "AI Agents",
    subtitle: "Purpose-built for compliance and insights",
  },
};

export const OurStory = () => {
  return (
    <section id="our-story" className="section-padding">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-primary font-sans text-sm font-semibold uppercase tracking-widest mb-3">Our Story</p>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">The Journey of 4AT.AI</h2>
        </div>

        <HoverPreview previewData={previewData}>
          {({ onHoverStart, onHoverMove, onHoverEnd }) => (
            <div className="space-y-6 text-muted-foreground font-sans leading-relaxed text-lg">
              <p>
                Finance, accounting, and HR have always been the pillars of every successful business. Yet for decades, these critical functions were weighed down by manual paperwork, repetitive reconciliations, and lengthy audits. Progress was made, but true efficiency always felt just out of reach.
              </p>
              <p>
                Today, the landscape is changing. Artificial Intelligence has transformed the way we work — shifting business from repetition to intelligence. What once took weeks can now be done in minutes, with greater accuracy, sharper insights, and smarter processes.
              </p>
              <p>
                At{' '}
                <HoverLink previewKey="consulting" onHoverStart={onHoverStart} onHoverMove={onHoverMove} onHoverEnd={onHoverEnd}>
                  4AT Consulting
                </HoverLink>
                , we've spent years guiding organizations through complex financial landscapes, optimizing processes, and unlocking opportunities for growth. Our commitment to precision, integrity, and innovation has always defined us. But as the future demanded more, we reimagined how business could truly evolve.
              </p>
              <p className="text-foreground font-semibold text-xl">
                That vision gave rise to{' '}
                <HoverLink previewKey="ai" onHoverStart={onHoverStart} onHoverMove={onHoverMove} onHoverEnd={onHoverEnd}>
                  4AT.AI
                </HoverLink>
                .
              </p>
              <p>
                More than automation, 4AT.AI brings{' '}
                <HoverLink previewKey="agents" onHoverStart={onHoverStart} onHoverMove={onHoverMove} onHoverEnd={onHoverEnd}>
                  intelligent AI agents
                </HoverLink>
                {' '}that adapt to your business, automate routine tasks, strengthen compliance, and deliver actionable insights — all while enhancing human expertise. Every agent is designed to understand your context, operate with security, and continuously learn to meet your evolving needs.
              </p>
              <p>
                Together, 4AT Consulting and 4AT.AI form a powerful alliance: deep consulting expertise combined with AI-driven intelligence. The result? Smarter decisions, faster processes, and a roadmap to sustainable growth.
              </p>
              <p className="text-primary font-semibold text-center text-xl mt-8">
                4AT.AI: Redefining the way the world works.
              </p>
            </div>
          )}
        </HoverPreview>
      </div>
    </section>
  );
};
