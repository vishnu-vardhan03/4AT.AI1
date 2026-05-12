import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { GlowingEffect } from '@/components/ui/glowing-effect';
import { AnimatedCounter } from '@/components/AnimatedCounter';
import { Lightbulb, Shield, TrendingUp, Leaf, Zap, CheckCircle2, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const advisoryServices = [
  {
    icon: Lightbulb,
    title: 'Strategic Advisory',
    description: 'Business strategy, operational excellence, and growth planning powered by AI insights.',
  },
  {
    icon: Shield,
    title: 'Risk & Compliance',
    description: 'Enterprise risk management, regulatory compliance, and internal audit optimization.',
  },
  {
    icon: TrendingUp,
    title: 'Financial & Tax Advisory',
    description: 'Tax planning, transfer pricing, M&A advisory, and financial restructuring services.',
  },
  {
    icon: Leaf,
    title: 'ESG & Sustainability',
    description: 'ESG strategy, sustainability reporting, and climate risk assessment frameworks.',
  },
  {
    icon: Zap,
    title: 'Digital Transformation',
    description: 'Technology roadmap, process automation, and AI implementation across enterprise functions.',
  },
];

const whyChoose = [
  { title: 'Industry Expertise', description: 'Deep domain knowledge across finance, accounting, and enterprise operations' },
  { title: 'AI-Powered Insights', description: 'Leverage advanced analytics and machine learning for strategic decisions' },
  { title: 'Proven Methodology', description: 'Structured approach with measurable outcomes and ROI tracking' },
  { title: 'End-to-End Support', description: 'From strategy design to implementation and ongoing optimization' },
];

const Advisory = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* Hero Section */}
        <section className="pt-24 pb-16 section-padding">
          <div className="max-w-6xl mx-auto">
            <div className="text-center max-w-4xl mx-auto">
              <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
                Strategic Advisory Services with{' '}
                <span className="text-primary">4AT.AI</span>
              </h1>
              <p className="text-muted-foreground text-lg mb-8">
                Transform your business with expert advisory services powered by artificial intelligence. 
                We help organizations design, implement, and scale digital transformation across finance and enterprise operations.
              </p>
              <div className="flex gap-4 justify-center">
                <Button size="lg">Schedule Consultation</Button>
                <Button size="lg" variant="outline">View Case Studies</Button>
              </div>
            </div>
          </div>
        </section>

        {/* Services Grid */}
        <section className="section-padding bg-card/30">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">Advisory Services</h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Comprehensive advisory solutions designed to drive strategic growth and operational excellence.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {advisoryServices.map((service) => (
                <div
                  key={service.title}
                  className="relative h-full rounded-[1.25rem] border-[0.75px] border-border p-2 hover:scale-105 transition-transform cursor-pointer"
                >
                  <GlowingEffect
                    spread={40}
                    glow={true}
                    disabled={false}
                    proximity={64}
                    inactiveZone={0.01}
                    borderWidth={3}
                  />
                  <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-xl border-[0.75px] bg-background p-6 shadow-sm">
                    <div className="bg-primary/10 rounded-lg p-3 w-fit mb-4">
                      <service.icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-2">{service.title}</h3>
                    <p className="text-muted-foreground text-sm mb-4">{service.description}</p>
                    <button className="text-primary text-sm font-medium flex items-center gap-1 group-hover:gap-2 transition-all">
                      Learn More <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Section */}
        <section className="section-padding">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">Why Choose 4AT.AI Advisory</h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Partner with experts who combine deep industry knowledge with cutting-edge AI technology.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {whyChoose.map((item, i) => (
                <div key={i} className="bg-card border border-border rounded-lg p-8">
                  <div className="flex items-start gap-4">
                    <div className="bg-primary/10 rounded-lg p-2 mt-1">
                      <CheckCircle2 className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-foreground mb-2">{item.title}</h3>
                      <p className="text-muted-foreground">{item.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="section-padding bg-card/50">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <AnimatedCounter value="500+" label="Projects Delivered" />
              <AnimatedCounter value="98%" label="Client Satisfaction" />
              <AnimatedCounter value="50+" label="Industry Experts" />
              <AnimatedCounter value="25+" label="Countries Served" />
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="section-padding">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6">
              Ready to Transform Your Business?
            </h2>
            <p className="text-muted-foreground text-lg mb-8">
              Schedule a consultation with our advisory experts to discuss your strategic objectives and digital transformation roadmap.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg">Schedule Consultation</Button>
              <Button size="lg" variant="outline">Download Brochure</Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Advisory;
