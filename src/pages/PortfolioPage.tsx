import { Footer } from '../components/Footer';
import { Navbar } from '../components/Navbar';
import { PortfolioSection } from '../components/PortfolioSection';
import { WhatsAppButton } from '../components/WhatsAppButton';

export function PortfolioPage() {
  return (
    <div className="min-h-screen bg-[#070A09] text-[#F2F6F4]">
      <Navbar />
      <main>
        <PortfolioSection isPage />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
