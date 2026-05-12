import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Careers } from '@/components/company/Careers';
import { OpenRoles } from '@/components/company/OpenRoles';

const CareersPage = () => (
  <div className="min-h-screen bg-background">
    <Header />
    <main className="pt-24">
      <Careers />
      <OpenRoles />
    </main>
    <Footer />
  </div>
);

export default CareersPage;
