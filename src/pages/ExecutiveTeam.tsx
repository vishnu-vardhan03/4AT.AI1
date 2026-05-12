import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { CompanyLeadership } from '@/components/company/CompanyLeadership';
import { TribeSlideshow } from '@/components/company/TribeSlideshow';

const ExecutiveTeam = () => (
  <div className="min-h-screen bg-black">
    <Header />
    <main className="pt-24">
      <CompanyLeadership />
      <TribeSlideshow />
    </main>
    <Footer />
  </div>
);

export default ExecutiveTeam;
