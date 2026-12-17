/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { RouterProvider, useRouter } from './context/RouterContext';
import { ThemeProvider } from './context/ThemeContext';
import Header from './components/Header';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import Preloader from './components/Preloader';
import ErrorBoundary from './components/ErrorBoundary';

import Home from './pages/Home';
import Portfolio from './pages/Portfolio';
import Services from './pages/Services';
import Reviews from './pages/Reviews';
import About from './pages/About';
import Blog from './pages/Blog';
import BookACall from './pages/BookACall';
import Legal from './pages/Legal';
import ThankYou from './pages/ThankYou';
import NotFound from './pages/NotFound';

function AppContent() {
  const { state } = useRouter();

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
        <ErrorBoundary>{renderPage()}</ErrorBoundary>
      </main>

      <Footer />

      {/* Single floating WhatsApp contact button */}
      <WhatsAppButton />
    </div>
  );
}

export default function App({ initialPath }: { initialPath?: string }) {
  return (
    <ThemeProvider>
      <RouterProvider initialPath={initialPath}>
        <AppContent />
      </RouterProvider>
    </ThemeProvider>
  );
}
