import React, { useState, useEffect } from 'react';
import { useRouter } from '../context/RouterContext';
import { OWNER_CONTACT } from '../data/creator_profiles';
import { Menu, X } from 'lucide-react';

export default function Header() {
  const { state, navigate } = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [state]);

  const navItems = [
    { label: 'Work', path: '/work', page: 'work' },
    { label: 'Services', path: '/services', page: 'services' },
    { label: 'Reviews', path: '/reviews', page: 'reviews' },
    { label: 'Blog', path: '/blog', page: 'blog' },
    { label: 'About', path: '/about', page: 'about' }
  ] as const;

  const handleNav = (path: string) => {
    setMobileMenuOpen(false);
    navigate(path);
  };

  return (
    <>
      <header
        id="app-header"
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-200 border-b ${
          scrolled && !mobileMenuOpen
            ? 'bg-[#041A54]/95 backdrop-blur-md border-white/15 py-2.5'
            : 'bg-[#041A54] border-white/10 py-3'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-8">
            {/* Zone 1: Clean single-line Brand Mark + Wordmark */}
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                handleNav('/');
              }}
              className="flex items-center gap-2.5 whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white rounded-md"
            >
              <img
                src={OWNER_CONTACT.logoUrl}
                alt="WhizwayDigit logo"
                className="h-7 w-7 object-cover rounded bg-white p-0.5 shrink-0"
              />
              <span className="font-display font-bold text-lg text-white tracking-tight whitespace-nowrap shrink-0">
                WhizwayDigit
              </span>
            </a>

            {/* Zone 2: Clean typographic Navigation Links */}
            <nav aria-label="Main navigation" className="hidden md:flex items-center gap-7">
              {navItems.map((item) => {
                const active = state.page === item.page;
                return (
                  <a
                    key={item.path}
                    href={item.path}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNav(item.path);
                    }}
                    className={`min-h-[44px] inline-flex items-center text-sm font-medium whitespace-nowrap shrink-0 transition-colors relative ${
                      active ? 'text-white font-semibold' : 'text-[#D7E3FC] hover:text-white'
                    }`}
                  >
                    <span>{item.label}</span>
                    {active && (
                      <span
                        aria-hidden="true"
                        className="absolute bottom-2 left-0 right-0 h-0.5 bg-[#D4262C] rounded-full"
                      />
                    )}
                  </a>
                );
              })}
            </nav>

            {/* Zone 3: Single Primary Action */}
            <div className="hidden md:flex items-center shrink-0">
              <a
                href="/book"
                onClick={(e) => {
                  e.preventDefault();
                  handleNav('/book');
                }}
                className="min-h-[44px] px-5 py-2 bg-[#D4262C] hover:bg-[#B81E24] text-white font-display font-bold text-sm rounded-lg inline-flex items-center justify-center transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Book a free call
              </a>
            </div>

            {/* Mobile Hamburger */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="md:hidden relative z-10 min-h-[44px] min-w-[44px] p-2 rounded-lg text-white hover:bg-white/10 active:bg-white/15 transition-colors flex items-center justify-center cursor-pointer touch-manipulation"
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Clean Mobile Drawer rendered outside header so backdrop-filter never clips fixed positioning */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="md:hidden fixed inset-x-0 top-[64px] bottom-0 bg-[#041A54] border-t border-white/15 z-[90] overflow-y-auto overscroll-contain px-5 py-6"
        >
          <nav aria-label="Mobile navigation" className="max-w-md mx-auto flex flex-col divide-y divide-white/10 text-left">
            {navItems.map((item) => {
              const active = state.page === item.page;
              return (
                <a
                  key={item.path}
                  href={item.path}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNav(item.path);
                  }}
                  className={`min-h-[48px] py-3.5 text-base font-semibold flex items-center justify-between transition-colors ${
                    active ? 'text-[#D4262C]' : 'text-white hover:text-[#9EC0FF]'
                  }`}
                >
                  <span>{item.label}</span>
                </a>
              );
            })}

            <div className="pt-6 border-t-0">
              <a
                href="/book"
                onClick={(e) => {
                  e.preventDefault();
                  handleNav('/book');
                }}
                className="w-full min-h-[48px] px-5 py-3 bg-[#D4262C] hover:bg-[#B81E24] text-white font-display font-bold text-base rounded-lg inline-flex items-center justify-center cursor-pointer"
              >
                Book a free call
              </a>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
