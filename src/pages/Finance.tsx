import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { GlowingEffect } from '@/components/ui/glowing-effect';
import { VideoSection } from '@/components/VideoSection';
import { AnimatedCounter } from '@/components/AnimatedCounter';
import { BookOpen, FileText, DollarSign, Receipt, Building2, Wallet, TrendingUp, FileCheck, Briefcase, BarChart3, Shield, CheckCircle2, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const financeModules = [
  {
    icon: BookOpen,
    title: 'General Ledger',
    description: 'Master data management, journal entries, and comprehensive financial reporting.',
    link: '/solutions/finance/general-ledger'
  },
  {
    icon: FileText,
    title: 'Accounts Payable',
    description: 'Vendor management, invoice processing, and automated payment workflows.',
    link: '/solutions/finance/accounts-payable'
  },
  {
    icon: DollarSign,
    title: 'Accounts Receivable',
    description: 'Customer billing, collections management, and cash application automation.',
    link: '/solutions/finance/accounts-receivable'
  },
  {
    icon: Receipt,
    title: 'Expense Management',
    description: 'Employee expense tracking, approval workflows, and reimbursement processing.',
    link: '/solutions/finance/expense-management'
  },
  {
    icon: Building2,
    title: 'Fixed Assets',
    description: 'Asset lifecycle management, depreciation calculations, and compliance tracking.',
    link: '/solutions/finance/fixed-assets'
  },
  {
    icon: Wallet,
    title: 'Cash & Bank Management',
    description: 'Bank reconciliation, cash forecasting, and treasury management.',
    link: '/solutions/finance/cash-bank'
  },
  {
    icon: TrendingUp,
    title: 'Budgeting & Forecasting',
    description: 'Budget planning, variance analysis, and predictive financial modeling.',
    link: '/solutions/finance/budgeting'
  },
  {
    icon: FileCheck,
    title: 'Taxation & Compliance',
    description: 'Multi-jurisdiction tax management, filing automation, and audit trails.',
    link: '/solutions/finance/taxation'
  },
  {
    icon: Briefcase,
    title: 'Project Accounting',
    description: 'Project costing, resource allocation, and profitability analysis.',
    link: '/solutions/finance/project-accounting'
  },
  {
    icon: BarChart3,
    title: 'Reporting & Analytics',
    description: 'Real-time dashboards, custom reports, and AI-powered insights.',
    link: '/solutions/finance/reporting'
  },
  {
    icon: Shield,
    title: 'Controls & Approvals',
    description: 'Multi-level approvals, role-based access, and segregation of duties.',
    link: '/solutions/finance/controls'
  },
  {
    icon: CheckCircle2,
    title: 'Financial Close & Controls',
    description: 'Close calendar management, task automation, and reconciliation workflows.',
    link: '/solutions/finance/financial-close'
  },
];

const Finance = () => {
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
                  Intelligent Finance Automation with{' '}
                  <span className="text-primary">4AT.AI</span>
                </h1>
                <p className="text-muted-foreground text-lg mb-8">
                  Transform your financial operations with AI-powered automation. Streamline processes, 
                  reduce errors, and gain real-time insights across your entire finance ecosystem.
                </p>
                <div className="flex gap-4">
                  <Button size="lg">Get Started</Button>
                  <Button size="lg" variant="outline">Schedule Demo</Button>
                </div>
              </div>
              <VideoSection videoUrl="/lovable-uploads/demo finance video.mp4" />
            </div>
          </div>
        </section>

        {/* Finance Modules Grid */}
        <section className="section-padding bg-card/30">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">Finance Modules</h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Comprehensive suite of AI-powered finance modules designed to optimize every aspect of your financial operations.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {financeModules.map((module) => (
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
              <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">Measurable ROI</h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Our clients achieve significant improvements in efficiency, accuracy, and cost savings.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <AnimatedCounter value="80%" label="Time Savings" />
              <AnimatedCounter value="95%" label="Accuracy Rate" />
              <AnimatedCounter value="60%" label="Cost Reduction" />
              <AnimatedCounter value="24/7" label="Automation" />
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="section-padding bg-card/50">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6">
              Ready to Transform Your Finance Operations?
            </h2>
            <p className="text-muted-foreground text-lg mb-8">
              Join leading organizations that trust 4AT.AI to power their financial automation.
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

export default Finance;
