import { useState } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Loader from "./components/Loader";
import Index from "./pages/Index";
import Solutions from "./pages/Solutions";
import Finance from "./pages/Finance";
import HR from "./pages/HR";
import CoreHR, { Recruitment, Payroll, LeaveAttendance, Performance, HRAnalytics } from "./pages/hr/CoreHR";
import Advisory from "./pages/Advisory";
import GeneralLedger from "./pages/finance/GeneralLedger";
import AccountsPayable from "./pages/finance/AccountsPayable";
import AccountsReceivable, { ExpenseManagement, FixedAssets, CashBank, Budgeting, Taxation, ProjectAccounting, Reporting, Controls, FinancialClose } from "./pages/finance/AccountsReceivable";
import Products from "./pages/Products";
import Company from "./pages/Company";
import LeaderProfile from "./pages/LeaderProfile";
import ExecutiveTeam from "./pages/ExecutiveTeam";
import CareersPage from "./pages/CareersPage";
import LifeAt4ATPage from "./pages/LifeAt4ATPage";
import CartPage from "./pages/CartPage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => {
  const [showLoader, setShowLoader] = useState(true);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        {showLoader && <Loader onComplete={() => setShowLoader(false)} />}
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/solutions" element={<Solutions />} />
            <Route path="/solutions/finance" element={<Finance />} />
            <Route path="/solutions/finance/general-ledger" element={<GeneralLedger />} />
            <Route path="/solutions/finance/accounts-payable" element={<AccountsPayable />} />
            <Route path="/solutions/finance/accounts-receivable" element={<AccountsReceivable />} />
            <Route path="/solutions/finance/expense-management" element={<ExpenseManagement />} />
            <Route path="/solutions/finance/fixed-assets" element={<FixedAssets />} />
            <Route path="/solutions/finance/cash-bank" element={<CashBank />} />
            <Route path="/solutions/finance/budgeting" element={<Budgeting />} />
            <Route path="/solutions/finance/taxation" element={<Taxation />} />
            <Route path="/solutions/finance/project-accounting" element={<ProjectAccounting />} />
            <Route path="/solutions/finance/reporting" element={<Reporting />} />
            <Route path="/solutions/finance/controls" element={<Controls />} />
            <Route path="/solutions/finance/financial-close" element={<FinancialClose />} />
            <Route path="/solutions/hr" element={<HR />} />
            <Route path="/solutions/hr/core-hr" element={<CoreHR />} />
            <Route path="/solutions/hr/recruitment" element={<Recruitment />} />
            <Route path="/solutions/hr/payroll" element={<Payroll />} />
            <Route path="/solutions/hr/leave-attendance" element={<LeaveAttendance />} />
            <Route path="/solutions/hr/performance" element={<Performance />} />
            <Route path="/solutions/hr/analytics" element={<HRAnalytics />} />
            <Route path="/solutions/advisory" element={<Advisory />} />
            <Route path="/products" element={<Products />} />
            <Route path="/company" element={<Company />} />
            <Route path="/company/executive-team" element={<ExecutiveTeam />} />
            <Route path="/executive-team" element={<ExecutiveTeam />} />
            <Route path="/company/careers" element={<CareersPage />} />
            <Route path="/company/life-at-4at" element={<LifeAt4ATPage />} />
            <Route path="/company/leadership/:id" element={<LeaderProfile />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
