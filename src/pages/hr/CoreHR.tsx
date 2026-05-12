import { SolutionModuleTemplate } from '@/components/SolutionModuleTemplate';
import { Users, UserPlus, Wallet, Calendar, TrendingUp, BarChart3 } from 'lucide-react';

const CoreHR = () => (
  <SolutionModuleTemplate
    title="Core HR"
    subtitle="Employee data management, organizational structure, and document management for complete HR control."
    icon={<Users className="w-8 h-8 text-primary" />}
    processSteps={[
      { title: 'Onboard', description: 'Digital employee onboarding' },
      { title: 'Manage', description: 'Centralized employee records' },
      { title: 'Organize', description: 'Org structure management' },
      { title: 'Comply', description: 'Document & compliance tracking' }
    ]}
    features={[
      { title: 'Employee Database', description: 'Centralized employee information with custom fields and data security' },
      { title: 'Org Management', description: 'Visual org charts with hierarchy and reporting structure' },
      { title: 'Document Management', description: 'Digital document storage with e-signature capabilities' },
      { title: 'Self-Service Portal', description: 'Employee self-service for profile updates and requests' }
    ]}
    metrics={[
      { value: '80%', label: 'Faster Onboarding' },
      { value: '100%', label: 'Data Accuracy' },
      { value: '90%', label: 'Employee Satisfaction' },
      { value: '24/7', label: 'Self-Service' }
    ]}
    backLink="/solutions/hr"
  />
);

const Recruitment = () => (
  <SolutionModuleTemplate
    title="Recruitment"
    subtitle="End-to-end recruitment from job posting to onboarding automation with AI-powered candidate matching."
    icon={<UserPlus className="w-8 h-8 text-primary" />}
    processSteps={[
      { title: 'Post', description: 'Multi-channel job posting' },
      { title: 'Screen', description: 'AI-powered resume screening' },
      { title: 'Interview', description: 'Automated interview scheduling' },
      { title: 'Hire', description: 'Offer management & onboarding' }
    ]}
    features={[
      { title: 'Job Posting', description: 'Multi-channel job posting with career site integration' },
      { title: 'AI Screening', description: 'Automated resume parsing and candidate matching' },
      { title: 'Interview Management', description: 'Scheduling, video interviews, and feedback collection' },
      { title: 'Offer Management', description: 'Digital offer letters with e-signature and tracking' }
    ]}
    metrics={[
      { value: '50%', label: 'Faster Hiring' },
      { value: '85%', label: 'Quality of Hire' },
      { value: '70%', label: 'Time Saved' },
      { value: '100%', label: 'Candidate Experience' }
    ]}
    backLink="/solutions/hr"
  />
);

const Payroll = () => (
  <SolutionModuleTemplate
    title="Payroll"
    subtitle="Automated payroll processing with tax compliance, statutory reporting, and seamless bank integration."
    icon={<Wallet className="w-8 h-8 text-primary" />}
    processSteps={[
      { title: 'Configure', description: 'Setup salary structures' },
      { title: 'Process', description: 'Automated payroll calculation' },
      { title: 'Disburse', description: 'Bank file generation' },
      { title: 'Report', description: 'Statutory compliance reporting' }
    ]}
    features={[
      { title: 'Payroll Processing', description: 'Automated salary calculation with tax and deduction management' },
      { title: 'Tax Compliance', description: 'Automated tax calculations and statutory compliance' },
      { title: 'Bank Integration', description: 'Direct bank file generation and payment processing' },
      { title: 'Payslips', description: 'Digital payslips with employee self-service access' }
    ]}
    metrics={[
      { value: '95%', label: 'Accuracy' },
      { value: '80%', label: 'Time Saved' },
      { value: '100%', label: 'Compliance' },
      { value: '24/7', label: 'Access' }
    ]}
    backLink="/solutions/hr"
  />
);

const LeaveAttendance = () => (
  <SolutionModuleTemplate
    title="Leave & Attendance"
    subtitle="Time tracking, leave management, and attendance monitoring with biometric integration."
    icon={<Calendar className="w-8 h-8 text-primary" />}
    processSteps={[
      { title: 'Track', description: 'Biometric time tracking' },
      { title: 'Request', description: 'Leave application & approval' },
      { title: 'Monitor', description: 'Real-time attendance monitoring' },
      { title: 'Report', description: 'Attendance & leave reports' }
    ]}
    features={[
      { title: 'Time Tracking', description: 'Biometric integration with shift management and overtime tracking' },
      { title: 'Leave Management', description: 'Configurable leave policies with approval workflows' },
      { title: 'Attendance Monitoring', description: 'Real-time attendance tracking with alerts and notifications' },
      { title: 'Mobile App', description: 'Mobile attendance marking with GPS tracking' }
    ]}
    metrics={[
      { value: '90%', label: 'Attendance Accuracy' },
      { value: '75%', label: 'Faster Approvals' },
      { value: '100%', label: 'Visibility' },
      { value: '24/7', label: 'Mobile Access' }
    ]}
    backLink="/solutions/hr"
  />
);

const Performance = () => (
  <SolutionModuleTemplate
    title="Performance Management"
    subtitle="Goal setting, performance reviews, and continuous feedback management for employee development."
    icon={<TrendingUp className="w-8 h-8 text-primary" />}
    processSteps={[
      { title: 'Set Goals', description: 'Define objectives & KPIs' },
      { title: 'Track', description: 'Continuous progress monitoring' },
      { title: 'Review', description: 'Performance appraisals' },
      { title: 'Develop', description: 'Development plans & training' }
    ]}
    features={[
      { title: 'Goal Management', description: 'OKR and KPI tracking with cascading goals' },
      { title: 'Performance Reviews', description: '360-degree feedback and appraisal cycles' },
      { title: 'Continuous Feedback', description: 'Real-time feedback and recognition system' },
      { title: 'Development Plans', description: 'Individual development plans with training recommendations' }
    ]}
    metrics={[
      { value: '85%', label: 'Employee Engagement' },
      { value: '70%', label: 'Goal Achievement' },
      { value: '90%', label: 'Manager Satisfaction' },
      { value: '100%', label: 'Visibility' }
    ]}
    backLink="/solutions/hr"
  />
);

const HRAnalytics = () => (
  <SolutionModuleTemplate
    title="HR Analytics"
    subtitle="Workforce analytics, predictive insights, and strategic HR reporting for data-driven decisions."
    icon={<BarChart3 className="w-8 h-8 text-primary" />}
    processSteps={[
      { title: 'Collect', description: 'Aggregate HR data' },
      { title: 'Analyze', description: 'AI-powered insights' },
      { title: 'Visualize', description: 'Interactive dashboards' },
      { title: 'Predict', description: 'Workforce forecasting' }
    ]}
    features={[
      { title: 'Workforce Analytics', description: 'Comprehensive workforce metrics and trend analysis' },
      { title: 'Predictive Insights', description: 'AI-powered attrition prediction and succession planning' },
      { title: 'Custom Dashboards', description: 'Real-time HR dashboards with drill-down capabilities' },
      { title: 'Compliance Reporting', description: 'Automated statutory and compliance reporting' }
    ]}
    metrics={[
      { value: '100%', label: 'Real-time Data' },
      { value: '85%', label: 'Prediction Accuracy' },
      { value: '90%', label: 'Faster Insights' },
      { value: '24/7', label: 'Dashboard Access' }
    ]}
    backLink="/solutions/hr"
  />
);

export default CoreHR;
export { Recruitment, Payroll, LeaveAttendance, Performance, HRAnalytics };
