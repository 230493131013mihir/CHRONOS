import { Navigate, Route, Routes } from 'react-router-dom';
import ProductCatalog from './pages/ProductCatalog';
import ProductDetailPlaceholder from './pages/ProductDetailPlaceholder';

/**
 * Minimal routing foundation for CHRONOS catalog development.
 * - `/` redirects to `/products` until Kunal's Homepage module is integrated.
 * - `/products` renders Vaishnavi's Product Catalog & Filters page.
 * - `/products/:id` provides a compatible handoff route for Om's Product Detail page.
 */
export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/products" replace />} />
      <Route path="/products" element={<ProductCatalog />} />
      <Route path="/products/:id" element={<ProductDetailPlaceholder />} />
      <Route path="*" element={<Navigate to="/products" replace />} />
    </Routes>
  );
}
