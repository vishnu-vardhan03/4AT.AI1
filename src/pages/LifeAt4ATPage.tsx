import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { LifeAt4AT } from '@/components/company/LifeAt4AT';

const LifeAt4ATPage = () => (
  <div className="min-h-screen bg-background">
    <Header />
    <main className="pt-24">
      <LifeAt4AT />
    </main>
    <Footer />
  </div>
);

export default LifeAt4ATPage;
