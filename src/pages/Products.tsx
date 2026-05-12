import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { InteractiveCheckout, Product } from '@/components/ui/interactive-checkout';
import { motion } from 'framer-motion';

const accountingModules: Product[] = [
  { id: '1', name: 'General Ledger', price: 2999, category: 'Core', image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=200&h=200&fit=crop', color: 'Master Data Management' },
  { id: '2', name: 'Core GL Functions', price: 2499, category: 'Core', image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=200&h=200&fit=crop', color: 'Reporting & Analysis' },
  { id: '3', name: 'Accounts Payable', price: 1999, category: 'AP', image: 'https://images.unsplash.com/photo-1554224154-26032ffc0d07?w=200&h=200&fit=crop', color: 'Vendor Management' },
  { id: '4', name: 'Invoice Management', price: 1799, category: 'AP', image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=200&h=200&fit=crop', color: 'Payment Processing' },
  { id: '5', name: 'Compliance & Reporting', price: 2199, category: 'AP', image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=200&h=200&fit=crop', color: 'Expense Management' },
  { id: '6', name: 'Accounts Receivable', price: 1999, category: 'AR', image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=200&h=200&fit=crop', color: 'Customer Management' },
  { id: '7', name: 'Billing & Invoicing', price: 1699, category: 'AR', image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=200&h=200&fit=crop', color: 'Collection & Receipts' },
  { id: '8', name: 'Fixed Assets', price: 2299, category: 'Assets', image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=200&h=200&fit=crop', color: 'Asset Master & Classification' },
  { id: '9', name: 'Transactions', price: 1599, category: 'Assets', image: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=200&h=200&fit=crop', color: 'Depreciation' },
  { id: '10', name: 'Cash Management', price: 2499, category: 'Cash', image: 'https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=200&h=200&fit=crop', color: 'Bank Setup & Management' },
  { id: '11', name: 'Reconciliation', price: 1899, category: 'Cash', image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=200&h=200&fit=crop', color: 'Cash Forecasting' },
  { id: '12', name: 'Budgeting', price: 2799, category: 'Planning', image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=200&h=200&fit=crop', color: 'Budget Planning' },
  { id: '13', name: 'Budget Management', price: 2599, category: 'Planning', image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=200&h=200&fit=crop', color: 'Integration' },
  { id: '14', name: 'Tax Management', price: 3299, category: 'Tax', image: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=200&h=200&fit=crop', color: 'Tax Configuration' },
  { id: '15', name: 'Returns & Filing', price: 2899, category: 'Tax', image: 'https://images.unsplash.com/photo-1554224311-beee460ae6fb?w=200&h=200&fit=crop', color: 'Audit Trail' },
  { id: '16', name: 'Project Accounting', price: 3499, category: 'Projects', image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=200&h=200&fit=crop', color: 'Project Setup' },
  { id: '17', name: 'Cost Tracking', price: 2199, category: 'Projects', image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=200&h=200&fit=crop', color: 'Billing & Revenue Recognition' },
  { id: '18', name: 'Reporting', price: 2999, category: 'Reports', image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=200&h=200&fit=crop', color: 'Standard Reports' },
  { id: '19', name: 'Custom Reporting', price: 3299, category: 'Reports', image: 'https://images.unsplash.com/photo-1543286386-713bdd548da4?w=200&h=200&fit=crop', color: 'Dashboards' },
  { id: '20', name: 'Workflow Management', price: 1999, category: 'Admin', image: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=200&h=200&fit=crop', color: 'Access Controls' },
  { id: '21', name: 'Close Calendar', price: 2499, category: 'Close', image: 'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=200&h=200&fit=crop', color: 'Close Calendar & Scheduling' },
  { id: '22', name: 'Task Management', price: 1799, category: 'Close', image: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=200&h=200&fit=crop', color: 'Task Management & Checklists' },
  { id: '23', name: 'Journal Entry Automation', price: 2299, category: 'Close', image: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?w=200&h=200&fit=crop', color: 'Journal Entry Automation & Approval' },
  { id: '24', name: 'Reconciliation Management', price: 2099, category: 'Close', image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=200&h=200&fit=crop', color: 'Variance Analysis & Review' },
  { id: '25', name: 'Document Repository', price: 1599, category: 'Close', image: 'https://images.unsplash.com/photo-1568992687947-868a62a9f521?w=200&h=200&fit=crop', color: 'Supporting Document Repository' },
  { id: '26', name: 'Workflow & Approvals', price: 1899, category: 'Close', image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=200&h=200&fit=crop', color: 'Dashboard & Analytics' },
  { id: '27', name: 'Compliance & Audit', price: 3499, category: 'Close', image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=200&h=200&fit=crop', color: 'Compliance & Audit Readiness' },
];

const Products = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <section className="pt-32 pb-20 px-4 md:px-6">
          <div className="max-w-6xl mx-auto text-center mb-16">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-primary font-sans text-sm font-semibold uppercase tracking-widest mb-4"
            >
              Accounting Modules
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-6xl font-bold text-foreground mb-6"
            >
              Complete Accounting Suite
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-muted-foreground text-lg md:text-xl max-w-3xl mx-auto font-sans"
            >
              Select the modules you need to build your perfect accounting solution
            </motion.p>
          </div>
          <InteractiveCheckout products={accountingModules} />
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Products;
