import { ContactSection } from '../components/ContactSection';
import { FaqSection } from '../components/FaqSection';
import { Footer } from '../components/Footer';
import { Hero } from '../components/Hero';
import { Navbar } from '../components/Navbar';
import { PortfolioSection } from '../components/PortfolioSection';
import { PricingSection } from '../components/PricingSection';
import { ProcessSection } from '../components/ProcessSection';
import { ServicesSection } from '../components/ServicesSection';
import { StatsStrip } from '../components/StatsStrip';
import { WhatsAppButton } from '../components/WhatsAppButton';
import { WhyZairnexSection } from '../components/WhyZairnexSection';

interface HomePageProps {
  selectedPlanId: string;
  onSelectPlan: (planId: string) => void;
}

export function HomePage({ selectedPlanId, onSelectPlan }: HomePageProps) {
  return (
    <div className="min-h-screen bg-[#070A09] text-[#F2F6F4]">
      <Navbar />
      <main>
        <Hero />
        <StatsStrip />
        <ServicesSection />
        <PortfolioSection />
        <ProcessSection />
        <PricingSection onSelectPlan={onSelectPlan} />
        <WhyZairnexSection />
        <FaqSection />
        <ContactSection
          selectedPlanId={selectedPlanId}
          onPlanChange={onSelectPlan}
        />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
