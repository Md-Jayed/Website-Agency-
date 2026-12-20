import { Navigate, Route, Routes } from 'react-router-dom';
import { FashionCartProvider } from './FashionCartContext';
import { FashionCart } from './pages/FashionCart';
import { FashionCheckout } from './pages/FashionCheckout';
import { FashionHome } from './pages/FashionHome';
import { FashionProduct } from './pages/FashionProduct';
import { FashionShop } from './pages/FashionShop';
import { FashionSuccess } from './pages/FashionSuccess';

export function FashionApp() {
  return (
    <FashionCartProvider>
      <Routes>
        <Route index element={<FashionHome />} />
        <Route path="shop" element={<FashionShop />} />
        <Route path="product/:slug" element={<FashionProduct />} />
        <Route path="cart" element={<FashionCart />} />
        <Route path="checkout" element={<FashionCheckout />} />
        <Route path="success" element={<FashionSuccess />} />
        <Route path="*" element={<Navigate to="/demo/fashion" replace />} />
      </Routes>
    </FashionCartProvider>
  );
}
