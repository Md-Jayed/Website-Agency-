import { Navigate, Route, Routes } from 'react-router-dom';
import { RestaurantContact } from './pages/RestaurantContact';
import { RestaurantHome } from './pages/RestaurantHome';
import { RestaurantMenu } from './pages/RestaurantMenu';

export function RestaurantApp() {
  return (
    <Routes>
      <Route index element={<RestaurantHome />} />
      <Route path="menu" element={<RestaurantMenu />} />
      <Route path="contact" element={<RestaurantContact />} />
      <Route path="*" element={<Navigate to="/demo/restaurant" replace />} />
    </Routes>
  );
}
