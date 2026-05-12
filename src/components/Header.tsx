import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { MenuToggleIcon } from '@/components/ui/menu-toggle-icon';
import { createPortal } from 'react-dom';
import { RainbowButton } from '@/components/ui/rainbow-button';
import { NavDropdown } from '@/components/NavDropdown';

export function Header() {
  const [open, setOpen] = React.useState(false);
  const scrolled = useScroll(60);
  const location = useLocation();

  React.useEffect(() => {
    if (open) document.body.style.overflow = 'hidden';else
    document.body.style.overflow = '';
    return () => {document.body.style.overflow = '';};
  }, [open]);

  React.useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { label: 'Solutions', to: '/solutions' },
    { label: 'Products', to: '/products' },
    { label: 'Company', to: '/company' },
    { label: 'Executive Team', to: '/executive-team' },
  ];

  const solutionsItems = [
    { label: 'Finance', description: 'AI-powered automation for accounting, audit, compliance, and financial reporting.', to: '/solutions/finance', image: '/lovable-uploads/50th image.png' },
    { label: 'HR & Recruitment', description: 'Intelligent workforce automation including payroll, compliance tracking, and employee analytics.', to: '/solutions/hr', image: '/lovable-uploads/51th image.png' },
    { label: 'Advisory', description: 'Strategic AI consulting to design and scale digital transformation across finance operations.', to: '/solutions/advisory', image: '/lovable-uploads/52th image.png' },
    { label: 'AI Agents', description: 'Deploy purpose-built AI agents for invoice processing, reconciliation, and audit evidence collection.', to: '/solutions', hash: 'agent-steps', image: '/lovable-uploads/53th image.png' },
  ];

  const productsItems = [
    { label: 'General Ledger', description: 'Master data management, core GL functions, reporting and analysis.', to: '/products', image: '/lovable-uploads/48th image.png' },
    { label: 'Accounts Payable', description: 'Vendor management, invoice processing, payment workflows and compliance.', to: '/products', image: '/lovable-uploads/49th image.png' },
    { label: 'Accounts Receivable', description: 'Billing, invoicing, collections and customer management.', to: '/products', image: '/lovable-uploads/45th image.png' },
    { label: 'Fixed Assets', description: 'Asset master, depreciation, transactions and classification.', to: '/products', image: '/lovable-uploads/46th image.png' },
    { label: 'Tax Management', description: 'Tax configuration, returns, filing and audit trail.', to: '/products', image: '/lovable-uploads/47th image.png' },
    { label: 'Financial Close', description: 'Close calendar, task management, journal entry automation and reconciliation.', to: '/products', image: '/lovable-uploads/solution image.png' },
  ];

  const companyItems = [
    { label: 'Our Story', description: 'How 4AT.AI was founded and the journey behind our mission.', to: '/company', hash: 'our-story', image: '/lovable-uploads/54th image.png' },
    { label: 'Mission & Vision', description: 'Our purpose, values, and the future we are building toward.', to: '/company', hash: 'mission-vision', image: '/lovable-uploads/55th image.png' },
    { label: 'Life at 4AT', description: 'Culture, values, and what it means to work at 4AT.AI.', to: '/company/life-at-4at', image: '/lovable-uploads/58th image.png' },
    { label: 'Careers', description: 'Join our team and help shape the future of intelligent finance.', to: '/company/careers', image: '/lovable-uploads/57th image.png' },
  ];


  return (
    <header className="fixed top-0 z-50 w-full border-b border-border bg-background/90 backdrop-blur-xl transition-all duration-300">

      <nav className="mx-auto grid h-16 w-full max-w-7xl grid-cols-[1fr_auto_1fr] items-center px-4 md:px-6">
        {/* Logo - left */}
        <Link
          to="/"
          onClick={() => window.scrollTo({ top: 0 })}
          className="flex items-center gap-2 font-sans"
        >
          <img src="/4at symbol.png" alt="4AT Logo" className="w-[40px] h-auto" />
          <div className="flex items-center gap-0.5">
            <span className="text-lg font-bold text-primary">4AT</span>
            <span className="text-lg font-bold text-foreground">.AI</span>
          </div>
        </Link>

        {/* Nav items - exactly centered */}
        <div className="hidden md:flex items-center gap-1">
          <NavDropdown label="Solutions" to="/solutions" items={solutionsItems} columns={2} cardWidth={306} cardHeight={130} />
          <NavDropdown label="Products" to="/products" items={productsItems} columns={3} cardWidth={180} cardHeight={110} />
          <NavDropdown label="Company" to="/company" items={companyItems} columns={2} cardWidth={150} cardHeight={90} />
          <Link
            to="/executive-team"
            className={cn(
              'px-4 py-2 text-sm font-medium rounded-md transition-colors font-sans whitespace-nowrap',
              location.pathname === '/executive-team'
                ? 'text-foreground bg-muted'
                : 'text-foreground/80 hover:text-foreground hover:bg-muted'
            )}
          >
            Executive Team
          </Link>
        </div>

        {/* Right buttons */}
        <div className="hidden md:flex items-center justify-end gap-1">
          <a href="https://consult-4at.com/" target="_blank" rel="noopener noreferrer">
            <RainbowButton>4AT Consulting LLP</RainbowButton>
          </a>
          <a href="https://www.4at-academy.com/" target="_blank" rel="noopener noreferrer">
            <RainbowButton>4AT Academy</RainbowButton>
          </a>
          <Link to="/" onClick={() => window.scrollTo({ top: 0 })}>
            <RainbowButton>4AT.AI</RainbowButton>
          </Link>
        </div>

        {/* Mobile hamburger */}
        <Button
          size="icon"
          variant="outline"
          onClick={() => setOpen(!open)}
          className="md:hidden col-start-3 justify-self-end"
          aria-expanded={open}
          aria-label="Toggle menu">
          <MenuToggleIcon open={open} className="size-5" duration={300} />
        </Button>
      </nav>
      <MobileMenu open={open}>
        <div className="flex flex-col gap-2">
          {navLinks.map((link) =>
          <Link
            key={link.to}
            to={link.to}
            className={cn(
              'px-4 py-3 text-base font-medium rounded-md transition-colors font-sans',
              location.pathname === link.to ?
              'text-foreground bg-muted' :
              'text-foreground/80 hover:text-foreground hover:bg-muted'
            )}>

              {link.label}
            </Link>
          )}
        </div>
        <div className="flex flex-col gap-2 mt-6">
          <a href="https://consult-4at.com/" target="_blank" rel="noopener noreferrer" className="w-full">
            <RainbowButton className="w-full">
              4AT Consulting LLP
            </RainbowButton>
          </a>
          <a href="https://www.4at-academy.com/" target="_blank" rel="noopener noreferrer" className="w-full">
            <RainbowButton className="w-full">
              4AT Academy
            </RainbowButton>
          </a>
          <Link to="/" className="w-full" onClick={() => window.scrollTo({ top: 0 })}>
            <RainbowButton className="w-full">
              4AT.AI
            </RainbowButton>
          </Link>
        </div>
      </MobileMenu>
    </header>);

}

function MobileMenu({ open, children }: {open: boolean;children: React.ReactNode;}) {
  if (!open || typeof window === 'undefined') return null;
  return createPortal(
    <div className="bg-background/95 supports-[backdrop-filter]:bg-background/70 backdrop-blur-xl fixed top-16 right-0 bottom-0 left-0 z-40 flex flex-col overflow-hidden border-t md:hidden">
      <div className="size-full p-4 flex flex-col justify-between overflow-y-auto">
        {children}
      </div>
    </div>,
    document.body
  );
}

function useScroll(threshold: number) {
  const [scrolled, setScrolled] = React.useState(false);
  const onScroll = React.useCallback(() => {
    setScrolled(window.scrollY > threshold);
  }, [threshold]);
  React.useEffect(() => {
    window.addEventListener('scroll', onScroll);
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [onScroll]);
  return scrolled;
}