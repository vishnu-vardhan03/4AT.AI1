import { Link } from 'react-router-dom';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { GlowCard } from '@/components/ui/spotlight-card';
import { Button } from '@/components/ui/button';
import DatabaseWithRestApi from '@/components/ui/database-with-rest-api';
import { Brain, Cpu, BarChart3, Database, BookOpen, Clock, Zap, AlertCircle } from 'lucide-react';
import { ContainerScroll } from '@/components/ui/container-scroll-animation';
import DisplayCards from '@/components/ui/display-cards';
import { Features } from '@/components/ui/features';
import { EvervaultCard } from '@/components/ui/evervault-card';
import { CardSpotlight } from '@/components/ui/card-spotlight';
import { Feature as FeatureCarousel } from '@/components/ui/feature-with-image-carousel';
import { useEffect, useRef, useState } from 'react';
import { FeatureCarousel as StepCarousel } from '@/components/ui/animated-feature-carousel';
import { Features9 } from '@/components/ui/features-9';
import ElegantCarousel from '@/components/ui/elegant-carousel';
import { SolutionsBeamSection } from '@/components/solutions/BeamSection';
import { StickyFeatureSection } from '@/components/ui/sticky-scroll-cards-section';
import { AILoadingAnimation } from '@/components/ui/ai-loading-animation';
import { IntegrationSection } from '@/components/ui/integration-section';
import { PremiumTestimonials } from '@/components/ui/premium-testimonials';

const solutions = [{
  title: 'Finance',
  description: 'AI-powered automation for accounting, audit, compliance, and financial reporting — improving accuracy, speed, and governance.',
  icon: Brain,
  glowColor: 'blue' as const,
  link: '/solutions/finance'
}, {
  title: 'HR',
  description: 'Intelligent workforce automation including payroll integration, compliance tracking, employee analytics, and operational efficiency.',
  icon: Cpu,
  glowColor: 'purple' as const,
  link: '/solutions/hr'
}, {
  title: 'Advisory',
  description: 'Strategic AI consulting to design, implement, and scale digital transformation across finance and enterprise operations.',
  icon: BarChart3,
  glowColor: 'green' as const,
  link: '/solutions/advisory'
}];

const apSlides = [
  {
    title: 'Vendor Management',
    subtitle: 'Accounts Payable',
    description: 'Vendor Master Data, Bank & Tax Details, Payment Terms — complete vendor lifecycle management.',
    accent: '#4ECDC4',
    imageUrl: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=900&h=1200&fit=crop&q=80',
  },
  {
    title: 'Invoice Management',
    subtitle: 'Accounts Payable',
    description: 'PO-based, Non-PO, Credit/Debit Notes, Invoice Matching (2-way, 3-way) — automated invoice processing.',
    accent: '#3B82F6',
    imageUrl: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=900&h=1200&fit=crop&q=80',
  },
  {
    title: 'Payment Processing',
    subtitle: 'Accounts Payable',
    description: 'Manual/Automated Payments, Scheduling, Approval Workflow, Bank Reconciliation.',
    accent: '#8B5CF6',
    imageUrl: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=900&h=1200&fit=crop&q=80',
  },
  {
    title: 'Compliance & Reporting',
    subtitle: 'Accounts Payable',
    description: 'TDS, GST, VAT, Withholding Tax, Aging & AP Reconciliation Reports.',
    accent: '#D4A955',
    imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=900&h=1200&fit=crop&q=80',
  },
];

const agentSteps = [
  {
    title: "Agent Discovery",
    description: "Conduct workshop(s) with relevant stakeholders to identify and prioritize use cases and map the requirements.",
    imageUrl: "/lovable-uploads/agent discovery.mp4",
  },
  {
    title: "Agent Setup",
    description: "Develop and launch your first agent with basic logic and integration (process scoping and recording, test dataset of 30–50 examples, baseline agent running and testing with target output mapping).",
    imageUrl: "/lovable-uploads/agent setup.mp4",
  },
  {
    title: "Agent Training",
    description: "Test performance and gather feedback from process users (agent optimization up to 80% against expected output, variable-level accuracy measurement and optimization, integrations setup, and feedback API interfacing).",
    imageUrl: "/lovable-uploads/agrent training.mp4",
  },
  {
    title: "Agent Live",
    description: "Extend to more workflows and client teams (live and continuous monitoring, human-in-the-loop interfacing, node auto-tuning for automated prompt enhancements, >90% accuracy improvement, weekly business logic improvements).",
    imageUrl: "/lovable-uploads/agent live.mp4",
  },
];

function AnimatedHelpSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="section-padding">
      <div className="max-w-6xl mx-auto">
        <p className="text-primary font-sans text-sm font-semibold uppercase tracking-widest mb-3 text-center">
          Benefits
        </p>
        <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6 text-center">
          How 4AT.AI Helps Your Finance & Accounting Team
        </h2>
        <p className="text-muted-foreground text-lg mb-12 font-sans text-center max-w-3xl mx-auto">
          Our AI Agents can automate repetitive inefficiencies and manual data processing in finance ops, allowing your team to focus on strategic analysis and decision support.
        </p>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          <div
            className={`transition-all duration-1000 ease-in-out ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'
            }`}
          >
            <video
              src="/lovable-uploads/benfits.mp4"
              className="w-full h-full object-cover rounded-2xl shadow-xl"
              autoPlay
              muted
              loop
              playsInline
            />
          </div>
          <div
            className={`space-y-4 transition-all duration-1000 ease-in-out ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'
            }`}
          >
            <img
              src="/lovable-uploads/AI works.png"
              alt="AI Works"
              className="w-full rounded-2xl shadow-lg"
            />
            <img
              src="/lovable-uploads/4AT.AI works.png"
              alt="4AT.AI Works"
              className="w-full rounded-2xl shadow-lg"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function AIBusinessIntelligenceSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold: 0, rootMargin: '0px 0px -50px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="section-padding">
      <div className="max-w-screen-2xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* Left — image */}
          <div className={`transition-all duration-1000 ease-out ${
            isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
          }`}>
            <img
              src="/lovable-uploads/solution image.png"
              alt="AI-Powered Business Intelligence"
              className="w-full object-contain"
              onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
            />
          </div>

          {/* Right — text */}
          <div className={`transition-all duration-1000 ease-out delay-150 ${
            isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
          }`}>
            <p className="text-primary font-sans text-sm font-semibold uppercase tracking-widest mb-3">
              Intelligence
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              AI-Powered Business Intelligence
            </h2>
            <p className="text-muted-foreground text-lg font-sans leading-relaxed max-w-[600px]">
              4AT.AI serves as the intelligent bridge between business professionals, AI technology, and domain experts. By integrating advanced analytics, automation, and expert insights, the platform transforms complex data into actionable intelligence that drives smarter decisions, improves efficiency, and ensures secure and compliant operations.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}

const Solutions = () => {
  return <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* Container Scroll Hero */}
        <ContainerScroll titleComponent={<div className="pt-20">
              <p className="text-primary font-sans text-sm font-semibold uppercase tracking-widest mb-4">
                Solutions
              </p>
              <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-4">
                Stay Ahead of Market Trends with{' '}
                <span className="text-primary">AI-Powered Brilliance</span>
              </h1>
              <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto font-sans">
                Transform your Accounting, Audit, Assurance, and Advisory operations with 4AT.AI.
              </p>
            </div>}>
          <video 
            className="w-full h-full object-cover rounded-2xl" 
            autoPlay 
            muted 
            loop 
            playsInline
          >
            <source src="/lovable-uploads/accounting video.mp4" type="video/mp4" />
          </video>
        </ContainerScroll>

        {/* Solutions Grid */}
        <section id="solutions-grid" className="section-padding">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <p className="text-primary font-sans text-sm font-semibold uppercase tracking-widest mb-3">4AT.AI Solutions</p>
              <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">Our AI Solutions</h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto font-sans">
                Our intelligent platform empowers organizations to automate processes, enhance compliance, improve accuracy, and gain actionable insights.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {solutions.map(solution => (
                solution.link ? (
                  <Link key={solution.title} to={solution.link}>
                    <GlowCard glowColor={solution.glowColor} customSize className="min-h-[280px] flex flex-col transition-transform hover:scale-105">
                      <div className="relative z-10 flex flex-col h-full p-3">
                        <div className="bg-card rounded-lg p-3 w-fit mb-4 border border-border">
                          <solution.icon className="size-6 text-primary" />
                        </div>
                        <h3 className="text-xl font-bold text-foreground mb-3 font-sans">{solution.title}</h3>
                        <p className="text-muted-foreground text-sm font-sans leading-relaxed mb-4">{solution.description}</p>
                        <div className="mt-auto">
                          <span className="text-primary text-sm font-semibold hover:underline">Explore More →</span>
                        </div>
                      </div>
                    </GlowCard>
                  </Link>
                ) : (
                  <GlowCard key={solution.title} glowColor={solution.glowColor} customSize className="min-h-[280px] flex flex-col">
                    <div className="relative z-10 flex flex-col h-full p-3">
                      <div className="bg-card rounded-lg p-3 w-fit mb-4 border border-border">
                        <solution.icon className="size-6 text-primary" />
                      </div>
                      <h3 className="text-xl font-bold text-foreground mb-3 font-sans">{solution.title}</h3>
                      <p className="text-muted-foreground text-sm font-sans leading-relaxed">{solution.description}</p>
                    </div>
                  </GlowCard>
                )
              ))}
            </div>
          </div>
        </section>

        {/* API Visualization */}
        <section id="integrations" className="section-padding">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <p className="text-primary font-sans text-sm font-semibold uppercase tracking-widest mb-3">Integration</p>
              <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">Seamless Data Exchange</h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto font-sans">
                Secure API-driven connectivity enabling real-time synchronization between ERP, accounting, payroll, and enterprise systems.
              </p>
            </div>
            <DatabaseWithRestApi title="Intelligent Finance API" circleText="4AT" buttonTexts={{ first: "Finance Hub", second: "v3_api" }} badgeTexts={{ first: "Fetch", second: "Sync", third: "Update", fourth: "Archive" }} />
          </div>
        </section>

        {/* How 4AT.AI Helps Section */}
        <AnimatedHelpSection />



        {/* Deploy AI Agents - Sticky Cards */}
        <StickyFeatureSection
          heading="Deploy Your Finance AI Agents in 4 Easy Steps"
          subheading="4AT.AI Agents have been fine-tuned for excellence, reliability, and timely task execution."
          features={agentSteps}
        />

        {/* Integration Section */}
        <IntegrationSection />

        {/* AI-Powered Business Intelligence */}
        <AIBusinessIntelligenceSection />

        {/* Client Testimonials */}
        <PremiumTestimonials />

        {/* Accounts Receivable Carousel */}
        <FeatureCarousel />

        {/* Bottom CTA */}
        <section className="section-padding">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6">Ready to Transform Your Operations?</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-10 font-sans">
              Discover how 4AT.AI can automate your finance and audit workflows with intelligent AI agents tailored to your business.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="font-sans">Get Started</Button>
              <Button size="lg" variant="outline" className="font-sans">Contact Sales</Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>;
};

export default Solutions;
