import { ContactSection } from '../components/ContactSection';
import { DemoOfferSection } from '../components/DemoOfferSection';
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
import { WhyZairasoftSection } from '../components/WhyZairasoftSection';

interface HomePageProps {
  selectedPlanId: string;
  onSelectPlan: (planId: string) => void;
  wantsDemo: boolean;
  onWantsDemoChange: (checked: boolean) => void;
}

export function HomePage({
  selectedPlanId,
  onSelectPlan,
  wantsDemo,
  onWantsDemoChange,
}: HomePageProps) {
  const handleRequestDemo = () => {
    onWantsDemoChange(true);
  };

  return (
    <div className="min-h-screen bg-[#070A09] text-[#F2F6F4]">
      <Navbar onRequestDemo={handleRequestDemo} />
      <main>
        <Hero />
        <StatsStrip />
        <ServicesSection />
        <PortfolioSection />
        <DemoOfferSection onRequestDemo={handleRequestDemo} />
        <ProcessSection />
        <PricingSection onSelectPlan={onSelectPlan} />
        <WhyZairasoftSection />
        <FaqSection />
        <ContactSection
          selectedPlanId={selectedPlanId}
          onPlanChange={onSelectPlan}
          wantsDemo={wantsDemo}
          onWantsDemoChange={onWantsDemoChange}
        />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
