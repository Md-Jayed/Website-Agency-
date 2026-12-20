import { Navigate, Route, Routes } from 'react-router-dom';
import { ClinicAppointment } from './pages/ClinicAppointment';
import { ClinicDoctors } from './pages/ClinicDoctors';
import { ClinicHome } from './pages/ClinicHome';
import { ClinicServices } from './pages/ClinicServices';

export function ClinicApp() {
  return (
    <Routes>
      <Route index element={<ClinicHome />} />
      <Route path="services" element={<ClinicServices />} />
      <Route path="doctors" element={<ClinicDoctors />} />
      <Route path="appointment" element={<ClinicAppointment />} />
      <Route path="*" element={<Navigate to="/demo/clinic" replace />} />
    </Routes>
  );
}
