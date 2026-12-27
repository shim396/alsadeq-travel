import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, MotionConfig } from 'framer-motion';
import { LanguageProvider } from './context/LanguageContext';
import { ErrorBoundary } from './components/ErrorBoundary';
import { SplashScreen } from './components/SplashScreen';
import { Header } from './components/Header';
import { RouteSeo } from './components/RouteSeo';
import { HomePage } from './pages/HomePage';

// Route-level code-splitting for lightning-fast navigation on Yemen 3G/4G
const ServicesPage = lazy(() =>
  import('./pages/ServicesPage').then((m) => ({ default: m.ServicesPage })),
);
const DestinationsPage = lazy(() =>
  import('./pages/DestinationsPage').then((m) => ({ default: m.DestinationsPage })),
);
const VisasPage = lazy(() =>
  import('./pages/VisasPage').then((m) => ({ default: m.VisasPage })),
);
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage })),
);
const NotFoundPage = lazy(() =>
  import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage })),
);
const BoardingPassFooter = lazy(() =>
  import('./components/BoardingPassFooter').then((m) => ({ default: m.BoardingPassFooter })),
);

function RouteScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [pathname, hash]);

  return null;
}

function PageLoader() {
  return (
    <div className="flex min-h-[55vh] items-center justify-center bg-white">
      <span className="h-6 w-6 animate-spin rounded-full border-2 border-line border-t-brand-amber" />
    </div>
  );
}

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -4 }}
        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
      >
        <Suspense fallback={<PageLoader />}>
          <Routes location={location}>
            <Route path="/" element={<HomePage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/destinations" element={<DestinationsPage />} />
            <Route path="/visas" element={<VisasPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </motion.div>
    </AnimatePresence>
  );
}

const routerBasename =
  import.meta.env.BASE_URL === '/' ? '/' : import.meta.env.BASE_URL.replace(/\/$/, '');

export default function App() {
  return (
    <ErrorBoundary>
      <MotionConfig reducedMotion="user">
        <LanguageProvider>
          <BrowserRouter basename={routerBasename}>
            <RouteScrollManager />
            <RouteSeo />
            <div className="min-h-screen bg-white text-ink pure-canvas">
              <SplashScreen />
              <Header />
              <main>
                <AnimatedRoutes />
              </main>
              <Suspense fallback={<div className="h-24 bg-white" />}>
                <BoardingPassFooter />
              </Suspense>
            </div>
          </BrowserRouter>
        </LanguageProvider>
      </MotionConfig>
    </ErrorBoundary>
  );
}
