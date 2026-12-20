import { Navigate, Route, Routes } from 'react-router-dom';
import { AgencyAbout } from './pages/AgencyAbout';
import { AgencyContact } from './pages/AgencyContact';
import { AgencyHome } from './pages/AgencyHome';
import { AgencyServices } from './pages/AgencyServices';
import { AgencyWork } from './pages/AgencyWork';

export function AgencyApp() {
  return (
    <Routes>
      <Route index element={<AgencyHome />} />
      <Route path="services" element={<AgencyServices />} />
      <Route path="work" element={<AgencyWork />} />
      <Route path="about" element={<AgencyAbout />} />
      <Route path="contact" element={<AgencyContact />} />
      <Route path="*" element={<Navigate to="/demo/agency" replace />} />
    </Routes>
  );
}
