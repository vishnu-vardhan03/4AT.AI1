import { Link } from 'react-router-dom';

export const Footer = () => {
  return (
    <footer id="contact" className="border-t border-border bg-card/50">
      <div className="max-w-6xl mx-auto px-4 md:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="md:col-span-2">
            <Link to="/" className="flex items-center gap-0.5 mb-4 font-sans">
              <span className="text-2xl font-bold text-primary">4AT</span>
              <span className="text-2xl font-bold text-foreground">.AI</span>
            </Link>
            <p className="text-muted-foreground font-sans text-sm max-w-md leading-relaxed">
              Transforming finance and audit with intelligent automation.
              Delivering trusted, technology-enabled solutions for accounting,
              audit, assurance, and advisory.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-foreground mb-4 font-sans text-sm">
              Solutions
            </h4>
            <ul className="space-y-2 font-sans text-sm">
              <li>
                <Link to="/solutions" className="text-muted-foreground hover:text-foreground transition-colors">
                  Accounting Automation
                </Link>
              </li>
              <li>
                <Link to="/solutions" className="text-muted-foreground hover:text-foreground transition-colors">
                  Audit & Assurance
                </Link>
              </li>
              <li>
                <Link to="/solutions" className="text-muted-foreground hover:text-foreground transition-colors">
                  Advisory Insights
                </Link>
              </li>
              <li>
                <Link to="/solutions" className="text-muted-foreground hover:text-foreground transition-colors">
                  Transformation
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-foreground mb-4 font-sans text-sm">
              Company
            </h4>
            <ul className="space-y-2 font-sans text-sm">
              <li>
                <Link to="/company" className="text-muted-foreground hover:text-foreground transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/company" className="text-muted-foreground hover:text-foreground transition-colors">
                  Leadership
                </Link>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                  4AT Academy
                </a>
              </li>
              <li>
                <a href="#contact" className="text-muted-foreground hover:text-foreground transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-muted-foreground text-xs font-sans">
            © 2026 4AT.AI. All rights reserved.
          </p>
          <div className="flex gap-6 font-sans text-xs">
            <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
