import { Navigate, Route, Routes } from 'react-router-dom';
import { GymContact } from './pages/GymContact';
import { GymHome } from './pages/GymHome';
import { GymPlans } from './pages/GymPlans';
import { GymTrainers } from './pages/GymTrainers';

export function GymApp() {
  return (
    <Routes>
      <Route index element={<GymHome />} />
      <Route path="plans" element={<GymPlans />} />
      <Route path="trainers" element={<GymTrainers />} />
      <Route path="contact" element={<GymContact />} />
      <Route path="*" element={<Navigate to="/demo/gym" replace />} />
    </Routes>
  );
}
