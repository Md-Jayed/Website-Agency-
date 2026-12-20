import { useEffect, useState } from 'react';
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
} from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { LogoIntro } from './components/LogoIntro';
import { LanguageProvider } from './context/LanguageContext';
import { AgencyApp } from './demos/agency/AgencyApp';
import { ClinicApp } from './demos/clinic/ClinicApp';
import { CoachingApp } from './demos/coaching/CoachingApp';
import { FashionApp } from './demos/fashion/FashionApp';
import { GymApp } from './demos/gym/GymApp';
import { HoneyApp } from './demos/honey/HoneyApp';
import { PersonalApp } from './demos/personal/PersonalApp';
import { RestaurantApp } from './demos/restaurant/RestaurantApp';
import { DemoPage } from './pages/DemoPage';
import { HomePage } from './pages/HomePage';
import { PortfolioPage } from './pages/PortfolioPage';
// TEMPORARY ADMIN HELPER — DELETE src/admin/ AND THIS IMPORT/ROUTE BEFORE PUBLISHING TO PRODUCTION
import { ImageGeneratorPage } from './admin/ImageGeneratorPage';

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const targetId = hash.slice(1);
      // Slight delay lets newly mounted route content settle before scrolling
      const timer = window.setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
      return () => window.clearTimeout(timer);
    }

    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return null;
}

export default function App() {
  const [selectedPlanId, setSelectedPlanId] = useState('business');

  return (
    <MotionConfig reducedMotion="user">
      <LanguageProvider>
        <BrowserRouter>
          <ScrollManager />
          <LogoIntro />
          <Routes>
            <Route
              path="/"
              element={
                <HomePage
                  selectedPlanId={selectedPlanId}
                  onSelectPlan={setSelectedPlanId}
                />
              }
            />
            <Route path="/portfolio" element={<PortfolioPage />} />
            <Route path="/demo/fashion/*" element={<FashionApp />} />
            <Route path="/demo/honey/*" element={<HoneyApp />} />
            <Route path="/demo/gym/*" element={<GymApp />} />
            <Route path="/demo/clinic/*" element={<ClinicApp />} />
            <Route path="/demo/agency/*" element={<AgencyApp />} />
            <Route path="/demo/restaurant/*" element={<RestaurantApp />} />
            <Route path="/demo/personal/*" element={<PersonalApp />} />
            <Route path="/demo/coaching/*" element={<CoachingApp />} />
            <Route path="/demo/:slug" element={<DemoPage />} />
            {/* TEMPORARY ADMIN HELPER — REMOVE BEFORE PUBLISHING TO PRODUCTION */}
            <Route path="/admin/image-generator" element={<ImageGeneratorPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </LanguageProvider>
    </MotionConfig>
  );
}
