import { SolutionModuleTemplate } from '@/components/SolutionModuleTemplate';
import { FileText } from 'lucide-react';

const AccountsPayable = () => {
  return (
    <SolutionModuleTemplate
      title="Accounts Payable"
      subtitle="Vendor management, invoice processing, and automated payment workflows to streamline your payables operations."
      icon={<FileText className="w-8 h-8 text-primary" />}
      processSteps={[
        { title: 'Capture', description: 'Receive and digitize invoices automatically' },
        { title: 'Validate', description: 'Match invoices with POs and receipts' },
        { title: 'Approve', description: 'Route for multi-level approvals' },
        { title: 'Pay', description: 'Execute payments and reconcile' }
      ]}
      features={[
        { title: 'Invoice Automation', description: 'OCR-powered invoice capture with 2-way and 3-way matching' },
        { title: 'Vendor Portal', description: 'Self-service portal for vendors to track invoices and payments' },
        { title: 'Payment Processing', description: 'Automated payment scheduling with multiple payment methods' },
        { title: 'Compliance', description: 'TDS, GST, and tax compliance with automated calculations' }
      ]}
      metrics={[
        { value: '75%', label: 'Faster Processing' },
        { value: '90%', label: 'Touchless Invoices' },
        { value: '65%', label: 'Cost Reduction' },
        { value: '100%', label: 'Visibility' }
      ]}
    />
  );
};

export default AccountsPayable;
