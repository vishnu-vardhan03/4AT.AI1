import { SolutionModuleTemplate } from '@/components/SolutionModuleTemplate';
import { BookOpen } from 'lucide-react';

const GeneralLedger = () => {
  return (
    <SolutionModuleTemplate
      title="General Ledger"
      subtitle="Master data management, journal entries, and comprehensive financial reporting for complete control over your financial operations."
      icon={<BookOpen className="w-8 h-8 text-primary" />}
      processSteps={[
        { title: 'Setup', description: 'Configure chart of accounts and master data' },
        { title: 'Process', description: 'Record journal entries and transactions' },
        { title: 'Reconcile', description: 'Match and verify account balances' },
        { title: 'Report', description: 'Generate financial statements' }
      ]}
      features={[
        { title: 'Chart of Accounts', description: 'Flexible account structure with multi-level hierarchies and custom dimensions' },
        { title: 'Journal Entries', description: 'Automated and manual journal entry processing with approval workflows' },
        { title: 'Intercompany', description: 'Seamless intercompany transaction management and elimination' },
        { title: 'Reconciliation', description: 'Automated account reconciliation with variance analysis' }
      ]}
      metrics={[
        { value: '85%', label: 'Faster Close' },
        { value: '99%', label: 'Accuracy' },
        { value: '70%', label: 'Time Saved' },
        { value: '24/7', label: 'Real-time' }
      ]}
    />
  );
};

export default GeneralLedger;
