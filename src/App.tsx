/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { Suspense, lazy } from 'react';
import { RouterProvider, useRouter } from './context/RouterContext';
import { ThemeProvider } from './context/ThemeContext';
import Header from './components/Header';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import Preloader from './components/Preloader';
import ErrorBoundary from './components/ErrorBoundary';
import { PhoneCall } from 'lucide-react';

import Home from './pages/Home';

const Portfolio = lazy(() => import('./pages/Portfolio'));
const Services = lazy(() => import('./pages/Services'));
const Reviews = lazy(() => import('./pages/Reviews'));
const About = lazy(() => import('./pages/About'));
const Blog = lazy(() => import('./pages/Blog'));
const BookACall = lazy(() => import('./pages/BookACall'));
const Legal = lazy(() => import('./pages/Legal'));
const ThankYou = lazy(() => import('./pages/ThankYou'));
const NotFound = lazy(() => import('./pages/NotFound'));

function RouteLoadingFallback() {
  return (
    <div className="min-h-[60vh] bg-[#02113B] flex items-center justify-center p-8">
      <div className="w-8 h-8 rounded-full border-2 border-[#D4262C] border-t-transparent animate-spin" aria-label="Loading page" />
    </div>
  );
}

function AppContent() {
  const { state, navigate } = useRouter();

  const renderPage = () => {
    switch (state.page) {
      case 'home':
        return <Home />;
      case 'work':
        return <Portfolio />;
      case 'services':
        return <Services />;
      case 'reviews':
        return <Reviews />;
      case 'about':
        return <About />;
      case 'blog':
        return <Blog />;
      case 'book':
        return <BookACall />;
      case 'privacy-policy':
      case 'terms-conditions':
      case 'refund-policy':
      case 'cookies-policy':
        return <Legal />;
      case 'thank-you':
        return <ThankYou />;
      case '404':
      default:
        return <NotFound />;
    }
  };

  return (
    <div className="min-h-screen bg-[var(--bg-page)] text-[var(--text-primary)] flex flex-col font-sans selection:bg-[#D4262C]/25 selection:text-[var(--text-primary)]">
      <Preloader />
      <Header />

      <main className="flex-grow pt-[64px] sm:pt-[68px]">
        <ErrorBoundary>
          <Suspense fallback={<RouteLoadingFallback />}>{renderPage()}</Suspense>
        </ErrorBoundary>
      </main>

      <Footer />

      {/* Mobile sticky Book a free call bar (desktop uses sticky header CTA) */}
      {state.page !== 'book' && (
        <div className="fixed bottom-5 left-4 z-40 sm:hidden">
          <button
            type="button"
            onClick={() => navigate('/book')}
            className="min-h-[44px] px-4 py-2.5 bg-[#D4262C] hover:bg-[#B81E24] text-white font-display font-bold text-xs rounded-xl shadow-lg flex items-center gap-2 cursor-pointer"
          >
            <PhoneCall className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Book a free call</span>
          </button>
        </div>
      )}

      {/* Single floating WhatsApp contact button */}
      <WhatsAppButton />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <RouterProvider>
        <AppContent />
      </RouterProvider>
    </ThemeProvider>
  );
}
