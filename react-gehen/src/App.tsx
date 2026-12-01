import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { UIProvider } from './context/UIContext';
import { AnnouncementBar } from './components/layout/AnnouncementBar';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { CartDrawer } from './components/overlays/CartDrawer';
import { SearchDrawer } from './components/overlays/SearchDrawer';
import { MobileNavDrawer } from './components/overlays/MobileNavDrawer';

const HomePage = lazy(() => import('./pages/HomePage').then((m) => ({ default: m.HomePage })));
const CollectionPage = lazy(() => import('./pages/CollectionPage').then((m) => ({ default: m.CollectionPage })));
const ProductDetailPage = lazy(() => import('./pages/ProductDetailPage').then((m) => ({ default: m.ProductDetailPage })));
const CartPage = lazy(() => import('./pages/CartPage').then((m) => ({ default: m.CartPage })));
const StaticPage = lazy(() => import('./pages/StaticPage').then((m) => ({ default: m.StaticPage })));

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <UIProvider>
          <ScrollToTop />
          <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
            <AnnouncementBar />
            <Header />
            <main style={{ flex: 1 }}>
              <Suspense
                fallback={
                  <div style={{ padding: '64px 20px', textAlign: 'center', color: 'var(--gehen-muted)' }}>
                    Loading...
                  </div>
                }
              >
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/collections/:handle" element={<CollectionPage />} />
                  <Route path="/products/:handle" element={<ProductDetailPage />} />
                  <Route path="/cart" element={<CartPage />} />
                  <Route path="/pages/:slug" element={<StaticPage />} />
                  <Route path="/policies/:slug" element={<StaticPage />} />
                  <Route path="*" element={<HomePage />} />
                </Routes>
              </Suspense>
            </main>
            <Footer />
          </div>
          <CartDrawer />
          <SearchDrawer />
          <MobileNavDrawer />
        </UIProvider>
      </CartProvider>
    </BrowserRouter>
  );
}

export default App;
