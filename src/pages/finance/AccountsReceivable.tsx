import { SolutionModuleTemplate } from '@/components/SolutionModuleTemplate';
import { DollarSign, Receipt, Building2, Wallet, TrendingUp, FileCheck, Briefcase, BarChart3, Shield, CheckCircle2 } from 'lucide-react';

const AccountsReceivable = () => (
  <SolutionModuleTemplate
    title="Accounts Receivable"
    subtitle="Customer billing, collections management, and cash application automation for optimized receivables."
    icon={<DollarSign className="w-8 h-8 text-primary" />}
    processSteps={[
      { title: 'Invoice', description: 'Generate and send customer invoices' },
      { title: 'Collect', description: 'Automated dunning and reminders' },
      { title: 'Apply', description: 'Match payments to invoices' },
      { title: 'Analyze', description: 'Monitor aging and DSO' }
    ]}
    features={[
      { title: 'Billing Automation', description: 'Automated invoice generation with recurring billing support' },
      { title: 'Collections', description: 'AI-powered collections prioritization and automated reminders' },
      { title: 'Cash Application', description: 'Intelligent payment matching with auto-reconciliation' },
      { title: 'Credit Management', description: 'Real-time credit limit monitoring and risk assessment' }
    ]}
    metrics={[
      { value: '40%', label: 'Faster Collections' },
      { value: '95%', label: 'Auto-matching' },
      { value: '30%', label: 'DSO Reduction' },
      { value: '100%', label: 'Visibility' }
    ]}
  />
);

const ExpenseManagement = () => (
  <SolutionModuleTemplate
    title="Expense Management"
    subtitle="Employee expense tracking, approval workflows, and reimbursement processing for efficient expense control."
    icon={<Receipt className="w-8 h-8 text-primary" />}
    processSteps={[
      { title: 'Submit', description: 'Employees submit expense reports' },
      { title: 'Review', description: 'Policy compliance checks' },
      { title: 'Approve', description: 'Manager approval workflows' },
      { title: 'Reimburse', description: 'Automated reimbursement' }
    ]}
    features={[
      { title: 'Mobile Capture', description: 'Snap photos of receipts with OCR data extraction' },
      { title: 'Policy Engine', description: 'Automated policy compliance and violation detection' },
      { title: 'Approvals', description: 'Configurable multi-level approval workflows' },
      { title: 'Integration', description: 'Corporate card and travel booking integration' }
    ]}
    metrics={[
      { value: '80%', label: 'Time Saved' },
      { value: '95%', label: 'Compliance' },
      { value: '60%', label: 'Faster Reimbursement' },
      { value: '100%', label: 'Visibility' }
    ]}
  />
);

const FixedAssets = () => (
  <SolutionModuleTemplate
    title="Fixed Assets"
    subtitle="Asset lifecycle management, depreciation calculations, and compliance tracking for complete asset control."
    icon={<Building2 className="w-8 h-8 text-primary" />}
    processSteps={[
      { title: 'Acquire', description: 'Capitalize and register assets' },
      { title: 'Depreciate', description: 'Calculate depreciation automatically' },
      { title: 'Transfer', description: 'Track asset movements' },
      { title: 'Dispose', description: 'Manage asset retirement' }
    ]}
    features={[
      { title: 'Asset Register', description: 'Comprehensive asset tracking with barcode/RFID support' },
      { title: 'Depreciation', description: 'Multiple depreciation methods (SLM, WDV, custom)' },
      { title: 'Lifecycle', description: 'Complete asset lifecycle from acquisition to disposal' },
      { title: 'Compliance', description: 'Automated compliance reporting and audit trails' }
    ]}
    metrics={[
      { value: '90%', label: 'Accuracy' },
      { value: '70%', label: 'Time Saved' },
      { value: '100%', label: 'Compliance' },
      { value: '24/7', label: 'Tracking' }
    ]}
  />
);

const CashBank = () => (
  <SolutionModuleTemplate
    title="Cash & Bank Management"
    subtitle="Bank reconciliation, cash forecasting, and treasury management for optimal liquidity control."
    icon={<Wallet className="w-8 h-8 text-primary" />}
    processSteps={[
      { title: 'Import', description: 'Import bank statements automatically' },
      { title: 'Match', description: 'Auto-match transactions' },
      { title: 'Reconcile', description: 'Identify and resolve discrepancies' },
      { title: 'Forecast', description: 'Predict cash positions' }
    ]}
    features={[
      { title: 'Auto Reconciliation', description: 'AI-powered bank statement matching and reconciliation' },
      { title: 'Cash Forecasting', description: 'Predictive cash flow analysis and forecasting' },
      { title: 'Multi-bank', description: 'Manage multiple bank accounts and currencies' },
      { title: 'Treasury', description: 'Treasury management with investment tracking' }
    ]}
    metrics={[
      { value: '95%', label: 'Auto-match Rate' },
      { value: '85%', label: 'Faster Reconciliation' },
      { value: '100%', label: 'Accuracy' },
      { value: '24/7', label: 'Visibility' }
    ]}
  />
);

const Budgeting = () => (
  <SolutionModuleTemplate
    title="Budgeting & Forecasting"
    subtitle="Budget planning, variance analysis, and predictive financial modeling for strategic planning."
    icon={<TrendingUp className="w-8 h-8 text-primary" />}
    processSteps={[
      { title: 'Plan', description: 'Create budgets and forecasts' },
      { title: 'Collaborate', description: 'Department-level input' },
      { title: 'Analyze', description: 'Variance and what-if analysis' },
      { title: 'Report', description: 'Budget vs actual reporting' }
    ]}
    features={[
      { title: 'Budget Planning', description: 'Top-down and bottom-up budgeting with version control' },
      { title: 'Forecasting', description: 'Rolling forecasts with AI-powered predictions' },
      { title: 'Variance Analysis', description: 'Real-time budget vs actual with drill-down capabilities' },
      { title: 'Scenarios', description: 'What-if scenario modeling and sensitivity analysis' }
    ]}
    metrics={[
      { value: '60%', label: 'Faster Planning' },
      { value: '95%', label: 'Accuracy' },
      { value: '50%', label: 'Time Saved' },
      { value: '100%', label: 'Visibility' }
    ]}
  />
);

const Taxation = () => (
  <SolutionModuleTemplate
    title="Taxation & Compliance"
    subtitle="Multi-jurisdiction tax management, filing automation, and audit trails for complete tax compliance."
    icon={<FileCheck className="w-8 h-8 text-primary" />}
    processSteps={[
      { title: 'Calculate', description: 'Automated tax calculations' },
      { title: 'Validate', description: 'Compliance checks' },
      { title: 'File', description: 'E-filing integration' },
      { title: 'Audit', description: 'Maintain audit trails' }
    ]}
    features={[
      { title: 'Multi-jurisdiction', description: 'Support for GST, VAT, TDS, and international tax rules' },
      { title: 'Automation', description: 'Automated tax calculation and return preparation' },
      { title: 'E-filing', description: 'Direct integration with government portals' },
      { title: 'Audit Trail', description: 'Complete audit trail and documentation management' }
    ]}
    metrics={[
      { value: '100%', label: 'Compliance' },
      { value: '80%', label: 'Time Saved' },
      { value: '99%', label: 'Accuracy' },
      { value: '24/7', label: 'Monitoring' }
    ]}
  />
);

const ProjectAccounting = () => (
  <SolutionModuleTemplate
    title="Project Accounting"
    subtitle="Project costing, resource allocation, and profitability analysis for project-based organizations."
    icon={<Briefcase className="w-8 h-8 text-primary" />}
    processSteps={[
      { title: 'Setup', description: 'Define project structure and budget' },
      { title: 'Track', description: 'Capture time and expenses' },
      { title: 'Bill', description: 'Generate project invoices' },
      { title: 'Analyze', description: 'Monitor profitability' }
    ]}
    features={[
      { title: 'Project Setup', description: 'Flexible project structure with WBS and milestones' },
      { title: 'Cost Tracking', description: 'Real-time cost allocation and tracking' },
      { title: 'Revenue Recognition', description: 'Automated revenue recognition based on milestones' },
      { title: 'Profitability', description: 'Project profitability analysis and forecasting' }
    ]}
    metrics={[
      { value: '85%', label: 'Visibility' },
      { value: '70%', label: 'Faster Billing' },
      { value: '95%', label: 'Accuracy' },
      { value: '100%', label: 'Real-time' }
    ]}
  />
);

const Reporting = () => (
  <SolutionModuleTemplate
    title="Reporting & Analytics"
    subtitle="Real-time dashboards, custom reports, and AI-powered insights for data-driven decision making."
    icon={<BarChart3 className="w-8 h-8 text-primary" />}
    processSteps={[
      { title: 'Collect', description: 'Aggregate data from all sources' },
      { title: 'Analyze', description: 'AI-powered insights' },
      { title: 'Visualize', description: 'Interactive dashboards' },
      { title: 'Share', description: 'Distribute reports' }
    ]}
    features={[
      { title: 'Dashboards', description: 'Real-time interactive dashboards with drill-down capabilities' },
      { title: 'Custom Reports', description: 'Drag-and-drop report builder with 100+ templates' },
      { title: 'AI Insights', description: 'Predictive analytics and anomaly detection' },
      { title: 'Distribution', description: 'Automated report scheduling and distribution' }
    ]}
    metrics={[
      { value: '100%', label: 'Real-time' },
      { value: '90%', label: 'Faster Insights' },
      { value: '80%', label: 'Time Saved' },
      { value: '24/7', label: 'Access' }
    ]}
  />
);

const Controls = () => (
  <SolutionModuleTemplate
    title="Controls & Approvals"
    subtitle="Multi-level approvals, role-based access, and segregation of duties for robust financial controls."
    icon={<Shield className="w-8 h-8 text-primary" />}
    processSteps={[
      { title: 'Configure', description: 'Setup approval hierarchies' },
      { title: 'Route', description: 'Automated workflow routing' },
      { title: 'Approve', description: 'Multi-level approvals' },
      { title: 'Audit', description: 'Track all activities' }
    ]}
    features={[
      { title: 'Approval Workflows', description: 'Configurable multi-level approval hierarchies' },
      { title: 'Access Control', description: 'Role-based access with segregation of duties' },
      { title: 'Audit Trail', description: 'Complete audit trail of all transactions and changes' },
      { title: 'Compliance', description: 'SOX, IFRS, and regulatory compliance monitoring' }
    ]}
    metrics={[
      { value: '100%', label: 'Compliance' },
      { value: '90%', label: 'Faster Approvals' },
      { value: '99%', label: 'Audit Ready' },
      { value: '24/7', label: 'Monitoring' }
    ]}
  />
);

const FinancialClose = () => (
  <SolutionModuleTemplate
    title="Financial Close & Controls"
    subtitle="Close calendar management, task automation, and reconciliation workflows for faster period close."
    icon={<CheckCircle2 className="w-8 h-8 text-primary" />}
    processSteps={[
      { title: 'Plan', description: 'Setup close calendar and tasks' },
      { title: 'Execute', description: 'Automated task execution' },
      { title: 'Reconcile', description: 'Account reconciliations' },
      { title: 'Close', description: 'Sign-off and lock period' }
    ]}
    features={[
      { title: 'Close Calendar', description: 'Automated close calendar with task dependencies' },
      { title: 'Task Management', description: 'Checklist-based task management with assignments' },
      { title: 'Reconciliation', description: 'Automated reconciliation workflows with variance analysis' },
      { title: 'Sign-off', description: 'Electronic sign-off with audit trail' }
    ]}
    metrics={[
      { value: '50%', label: 'Faster Close' },
      { value: '95%', label: 'On-time Close' },
      { value: '80%', label: 'Time Saved' },
      { value: '100%', label: 'Visibility' }
    ]}
  />
);

export default AccountsReceivable;
export { ExpenseManagement, FixedAssets, CashBank, Budgeting, Taxation, ProjectAccounting, Reporting, Controls, FinancialClose };
