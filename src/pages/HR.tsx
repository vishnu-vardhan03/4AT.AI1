import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { GlowingEffect } from '@/components/ui/glowing-effect';
import { AnimatedCounter } from '@/components/AnimatedCounter';
import { Users, UserPlus, Wallet, Calendar, TrendingUp, BarChart3, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const hrModules = [
  {
    icon: Users,
    title: 'Core HR',
    description: 'Employee data management, organizational structure, and document management.',
    link: '/solutions/hr/core-hr'
  },
  {
    icon: UserPlus,
    title: 'Recruitment',
    description: 'End-to-end recruitment from job posting to onboarding automation.',
    link: '/solutions/hr/recruitment'
  },
  {
    icon: Wallet,
    title: 'Payroll',
    description: 'Automated payroll processing with tax compliance and statutory reporting.',
    link: '/solutions/hr/payroll'
  },
  {
    icon: Calendar,
    title: 'Leave & Attendance',
    description: 'Time tracking, leave management, and attendance monitoring.',
    link: '/solutions/hr/leave-attendance'
  },
  {
    icon: TrendingUp,
    title: 'Performance',
    description: 'Goal setting, performance reviews, and continuous feedback management.',
    link: '/solutions/hr/performance'
  },
  {
    icon: BarChart3,
    title: 'HR Analytics',
    description: 'Workforce analytics, predictive insights, and strategic HR reporting.',
    link: '/solutions/hr/analytics'
  },
];

const HR = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* Hero Section */}
        <section className="pt-24 pb-16 section-padding">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
                  Intelligent HR Management with{' '}
                  <span className="text-primary">4AT.AI</span>
                </h1>
                <p className="text-muted-foreground text-lg mb-8">
                  Transform your human resources operations with AI-powered automation. 
                  Streamline recruitment, payroll, performance management, and gain real-time workforce insights.
                </p>
                <div className="flex gap-4">
                  <Button size="lg">Get Started</Button>
                  <Button size="lg" variant="outline">Schedule Demo</Button>
                </div>
              </div>
              <div className="relative w-full rounded-2xl overflow-hidden border border-border shadow-xl" style={{ aspectRatio: '16/9' }}>
                <video
                  src="/lovable-uploads/HR recruitment.mp4"
                  className="absolute inset-0 w-full h-full object-cover"
                  autoPlay
                  muted
                  loop
                  playsInline
                />
              </div>
            </div>
          </div>
        </section>

        {/* HR Modules Grid */}
        <section className="section-padding bg-card/30">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">HR Modules</h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Comprehensive suite of AI-powered HR modules designed to optimize every aspect of your human resources operations.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {hrModules.map((module) => (
                <Link key={module.title} to={module.link}>
                  <div className="relative h-full rounded-[1.25rem] border-[0.75px] border-border p-2 hover:scale-105 transition-transform">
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
                        <module.icon className="w-6 h-6 text-primary" />
                      </div>
                      <h3 className="text-xl font-bold text-foreground mb-2">{module.title}</h3>
                      <p className="text-muted-foreground text-sm mb-4 line-clamp-2">{module.description}</p>
                      <button className="text-primary text-sm font-medium flex items-center gap-1 group-hover:gap-2 transition-all">
                        Explore <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ROI Section */}
        <section className="section-padding">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">Measurable Impact</h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Our clients achieve significant improvements in HR efficiency and employee satisfaction.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <AnimatedCounter value="70%" label="Time Savings" />
              <AnimatedCounter value="90%" label="Employee Satisfaction" />
              <AnimatedCounter value="50%" label="Faster Hiring" />
              <AnimatedCounter value="100%" label="Compliance" />
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="section-padding bg-card/50">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6">
              Ready to Transform Your HR Operations?
            </h2>
            <p className="text-muted-foreground text-lg mb-8">
              Join leading organizations that trust 4AT.AI to power their HR automation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg">Start Free Trial</Button>
              <Button size="lg" variant="outline">Contact Sales</Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default HR;
