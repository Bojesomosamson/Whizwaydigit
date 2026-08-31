import React, { useState, useEffect } from 'react';
import { useRouter } from '../context/RouterContext';
import { useTheme } from '../context/ThemeContext';
import { 
  Menu, 
  X, 
  ChevronDown, 
  PhoneCall, 
  FolderOpen,
  TrendingUp,
  HelpCircle,
  Eye,
  Sun,
  Moon,
  Code,
  Zap,
  Cpu,
  Layers,
  ArrowRight
} from 'lucide-react';

export default function Header() {
  const { state, navigate } = useRouter();
  const { theme, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [mobilePortfolioOpen, setMobilePortfolioOpen] = useState(false);
  const [mobileContactOpen, setMobileContactOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const [portfolioDropdownOpen, setPortfolioDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [timeString, setTimeString] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Automatic live dynamic time update for the clock widget (time only)
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      let hours = now.getHours();
      const minutes = now.getMinutes().toString().padStart(2, '0');
      const seconds = now.getSeconds().toString().padStart(2, '0');
      const ampm = hours >= 12 ? 'PM' : 'AM';
      hours = hours % 12;
      hours = hours ? hours : 12; // convert '0' to '12'
      
      setTimeString(`${hours}:${minutes}:${seconds} ${ampm}`);
    };

    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
      document.body.style.touchAction = 'none';
    } else {
      document.body.style.overflow = '';
      document.body.style.touchAction = '';
    }
    return () => {
      document.body.style.overflow = '';
      document.body.style.touchAction = '';
    };
  }, [mobileMenuOpen]);

  // Close dropdowns on route changes
  useEffect(() => {
    setMobileMenuOpen(false);
    setServicesDropdownOpen(false);
    setPortfolioDropdownOpen(false);
  }, [state]);

  const handleNav = (path: string) => {
    navigate(path);
  };

  const serviceDropdownItems = [
    {
      name: '01. Website Development',
      path: '/services/website-development',
      desc: 'Shopify 2.0, WordPress & Landing Pages',
      icon: <Code className="w-4 h-4 text-cyan-400" />
    },
    {
      name: '02. Optimization',
      path: '/services/optimization',
      desc: 'CRO, 95+ Speed & Technical SEO',
      icon: <Zap className="w-4 h-4 text-emerald-400" />
    },
    {
      name: '03. Automation',
      path: '/services/automation',
      desc: 'AI Chatbots, Workflows & Email Funnels',
      icon: <Cpu className="w-4 h-4 text-indigo-400" />
    }
  ];

  const portfolioDropdownItems = [
    { name: 'Portfolio Grid', path: '/portfolio', desc: 'Browse our core digital builds', icon: <FolderOpen className="w-4 h-4 text-brand-primary" /> },
    { name: 'Case Studies', path: '/case-studies', desc: 'Real conversion & speed metrics', icon: <TrendingUp className="w-4 h-4 text-indigo-400" /> },
  ];

  const contactDropdownItems = [
    { name: 'Get In Touch', path: '/contact', desc: 'Formulate your custom scope', icon: <PhoneCall className="w-4 h-4 text-brand-primary" /> },
    { name: 'FAQ Support', path: '/faq', desc: 'Bespoke process answers', icon: <HelpCircle className="w-4 h-4 text-amber-400" /> },
  ];

  const isServicesActive = ['services', 'website-development', 'optimization', 'automation'].includes(state.page);

  return (
    <header
      id="app-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-black/95 backdrop-blur-md shadow-lg border-b border-white/10 py-3'
          : 'bg-black py-4 border-b border-white/5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo (Clean Typography Branding matching WhizwayDigit BY SAMSON B) */}
          <div
            onClick={() => handleNav('/')}
            className="flex flex-col cursor-pointer group select-none py-1"
          >
            <span className="font-display font-black text-2xl sm:text-3xl text-white tracking-tight leading-none group-hover:text-cyan-400 transition-colors duration-200">
              WhizwayDigit
            </span>
            <span className="font-mono text-[9px] sm:text-[10px] text-cyan-400 font-extrabold tracking-[0.24em] uppercase leading-none mt-1">
              BY SAMSON B
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-0.5">
            
            {/* Home */}
            <div
              onClick={() => handleNav('/')}
              className={`px-3 py-2 text-xs font-bold rounded-md cursor-pointer transition-colors duration-200 shrink-0 ${
                state.page === '' || state.page === 'home' ? 'text-brand-primary font-extrabold' : 'text-slate-300 hover:text-white'
              }`}
            >
              Home
            </div>

            {/* Services Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setServicesDropdownOpen(true)}
              onMouseLeave={() => setServicesDropdownOpen(false)}
            >
              <button
                onClick={() => handleNav('/services')}
                className={`flex items-center gap-1 px-3 py-2 text-xs font-bold rounded-md transition-colors duration-200 cursor-pointer ${
                  isServicesActive
                    ? 'text-cyan-400 font-extrabold'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                Services
                <ChevronDown className={`w-3 h-3 transition-transform duration-300 ${servicesDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              {servicesDropdownOpen && (
                <div className="absolute left-1/2 -translate-x-1/2 top-full pt-2 w-[310px] animate-fade-in z-50">
                  <div className="bg-slate-950/98 backdrop-blur-lg rounded-2xl p-3 shadow-2xl border border-white/10 space-y-1.5 text-left">
                    <div className="px-3 py-1 text-[10px] font-mono font-bold text-slate-500 uppercase tracking-wider border-b border-white/10 flex items-center justify-between">
                      <span>3 DEDICATED SERVICE PAGES</span>
                      <span
                        onClick={(e) => {
                          e.stopPropagation();
                          handleNav('/services');
                        }}
                        className="text-cyan-400 hover:underline cursor-pointer flex items-center gap-0.5"
                      >
                        Hub <ArrowRight className="w-2.5 h-2.5" />
                      </span>
                    </div>

                    {serviceDropdownItems.map((item) => {
                      const isSelected = state.page === item.path.replace('/services/', '');
                      return (
                        <div
                          key={item.path}
                          onClick={() => handleNav(item.path)}
                          className={`flex items-start gap-3 p-2.5 rounded-xl cursor-pointer transition-all duration-150 text-left hover:bg-white/5 group ${
                            isSelected ? 'bg-cyan-500/10 border-l-2 border-cyan-400' : ''
                          }`}
                        >
                          <div className="mt-0.5 shrink-0 group-hover:scale-110 transition-transform">
                            {item.icon}
                          </div>
                          <div>
                            <span className={`block text-xs font-bold leading-none ${isSelected ? 'text-cyan-400' : 'text-slate-200 group-hover:text-cyan-300'}`}>
                              {item.name}
                            </span>
                            <span className="block text-[10px] text-slate-400 mt-1 font-sans">
                              {item.desc}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Desktop Nav Items */}
            
            {/* Portfolio Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setPortfolioDropdownOpen(true)}
              onMouseLeave={() => setPortfolioDropdownOpen(false)}
            >
              <button
                className={`flex items-center gap-1 px-3 py-2 text-xs font-bold rounded-md transition-colors duration-200 cursor-pointer ${
                  ['portfolio', 'case-studies'].includes(state.page)
                    ? 'text-brand-primary font-extrabold'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                Portfolio
                <ChevronDown className={`w-3 h-3 transition-transform duration-300 ${portfolioDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              {portfolioDropdownOpen && (
                <div className="absolute left-1/2 -translate-x-1/2 top-full pt-2 w-[280px] animate-fade-in z-50">
                  <div className="bg-slate-950/98 backdrop-blur-lg rounded-xl p-3 shadow-2xl border border-white/10 space-y-1">
                    {portfolioDropdownItems.map((item) => {
                      const isSelected = state.page === item.path.replace('/', '');
                      return (
                        <div
                          key={item.path}
                          onClick={() => handleNav(item.path)}
                          className={`flex items-start gap-3 p-2 rounded-lg cursor-pointer transition-all duration-150 text-left hover:bg-white/5 group ${
                            isSelected ? 'bg-brand-primary/10 border-l-2 border-brand-primary' : ''
                          }`}
                        >
                          <div className="mt-0.5 shrink-0 group-hover:scale-110 transition-transform">
                            {item.icon}
                          </div>
                          <div>
                            <span className={`block text-xs font-bold leading-none ${isSelected ? 'text-brand-primary' : 'text-slate-200 group-hover:text-brand-primary'}`}>
                              {item.name}
                            </span>
                            <span className="block text-[10px] text-slate-400 mt-1 font-sans">
                              {item.desc}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Testimonials / Reviews */}
            <div
              onClick={() => handleNav('/reviews')}
              className={`px-3 py-2 text-xs font-bold rounded-md cursor-pointer transition-colors duration-200 shrink-0 ${
                state.page === 'reviews' ? 'text-brand-primary font-extrabold' : 'text-slate-300 hover:text-white'
              }`}
            >
              Testimonials
            </div>

            {/* Pricing */}
            <div
              onClick={() => handleNav('/pricing')}
              className={`px-3 py-2 text-xs font-bold rounded-md cursor-pointer transition-colors duration-200 shrink-0 ${
                state.page === 'pricing' ? 'text-brand-primary font-extrabold' : 'text-slate-300 hover:text-white'
              }`}
            >
              Pricing
            </div>
          </nav>

          {/* Right Action Button & Live Clock & Theme Switcher */}
          <div className="hidden lg:flex items-center gap-3">
            
            {/* Live Clock Widget */}
            <div className="hidden xl:inline-flex items-center gap-2 px-3 py-1.5 bg-white/5 border border-white/10 rounded-full text-[10px] sm:text-[11px] font-mono text-slate-400 tracking-tight">
              <span className="text-slate-500 font-sans uppercase text-[9px] tracking-wider font-bold">Local time</span>
              <span className="font-bold text-white whitespace-nowrap">{timeString}</span>
            </div>

            {/* Sleek 2-Theme Switcher Button (Standard vs Dark Mode) */}
            <button
              onClick={toggleTheme}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                theme === 'dark-mode'
                  ? 'bg-cyan-950/80 text-cyan-300 border-cyan-500/50 shadow-md hover:bg-cyan-900/80'
                  : 'bg-white/10 text-slate-200 border-white/20 hover:bg-white/20 hover:text-white'
              }`}
              title="Toggle theme (Standard / Dark Mode)"
              aria-label="Toggle theme mode"
            >
              {theme === 'dark-mode' ? (
                <Moon className="w-4 h-4 text-cyan-400 shrink-0" />
              ) : (
                <Sun className="w-4 h-4 text-amber-400 shrink-0" />
              )}
              <span className="font-mono uppercase text-[10px] tracking-wider font-extrabold">
                {theme === 'dark-mode' ? 'Dark' : 'Standard'} Mode
              </span>
            </button>

            <button
              onClick={() => handleNav('/book-a-call')}
              className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-brand-primary to-brand-accent text-white font-bold text-xs rounded-lg hover:shadow-[0_0_20px_rgba(13,110,253,0.4)] hover:scale-[1.02] active:scale-95 transition-all duration-300 cursor-pointer"
            >
              <PhoneCall className="w-3.5 h-3.5" />
              Book a Free Call
            </button>
          </div>

          {/* Mobile Right Controls: Mobile Theme Switcher + Hamburger */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={toggleTheme}
              className={`p-2 rounded-lg text-xs font-bold border transition-all cursor-pointer flex items-center gap-1 ${
                theme === 'bw-contrast'
                  ? 'bg-white text-black border-white ring-2 ring-white font-black'
                  : theme === 'eye-care'
                  ? 'bg-amber-950/80 text-amber-300 border-amber-500/60'
                  : 'bg-white/10 text-slate-200 border-white/15'
              }`}
              title="Toggle theme for eye issues (High Contrast B&W / Warm / Color)"
              aria-label="Toggle theme for eye issues"
            >
              <Eye className={`w-4 h-4 shrink-0 ${theme === 'bw-contrast' ? 'text-black' : 'text-brand-primary'}`} />
              <span className="text-[10px] font-mono font-bold uppercase">
                {theme === 'bw-contrast' ? 'B&W' : theme === 'eye-care' ? 'Warm' : 'Eye'}
              </span>
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-white/5 transition-colors duration-200"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile & Tablet Drawer Navigation */}
      {mobileMenuOpen && (
        <div 
          style={{ touchAction: 'pan-y' }}
          className="lg:hidden fixed inset-x-0 top-[60px] h-[calc(100dvh-60px)] bg-slate-950/98 backdrop-blur-xl border-t border-white/10 z-50 overflow-y-auto overscroll-contain animate-fade-in-up"
        >
          <div className="px-4 py-6 space-y-3 text-left max-w-md mx-auto pb-24">

            {/* Home */}
            <div
              onClick={() => handleNav('/')}
              className={`block px-4 py-3 rounded-xl text-base font-bold cursor-pointer transition-all ${
                state.page === '' || state.page === 'home'
                  ? 'bg-brand-primary/15 text-brand-primary border-l-4 border-brand-primary font-extrabold'
                  : 'text-slate-200 hover:bg-white/5 hover:text-white'
              }`}
            >
              Home
            </div>

            {/* Services Mother Page with Nested 3 Pages */}
            <div className="rounded-xl border border-white/10 bg-white/5 overflow-hidden">
              <div className="flex items-center justify-between px-4 py-3 cursor-pointer hover:bg-white/5 transition-colors">
                <div
                  onClick={() => handleNav('/services')}
                  className={`text-base font-bold ${
                    isServicesActive
                      ? 'text-cyan-400 font-extrabold'
                      : 'text-slate-100 hover:text-white'
                  }`}
                >
                  Services
                </div>
                <button
                  onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                  className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors flex items-center gap-1 text-xs font-semibold"
                  aria-label="Toggle Services submenu"
                >
                  <span className="text-[11px] text-slate-400">{mobileServicesOpen ? 'Hide' : '3 Pages'}</span>
                  <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${mobileServicesOpen ? 'rotate-180' : ''}`} />
                </button>
              </div>

              {mobileServicesOpen && (
                <div className="px-3 pb-3 space-y-1 bg-black/50 pt-2 border-t border-white/5">
                  <div
                    onClick={() => handleNav('/services')}
                    className={`flex items-center gap-3 px-3 py-2 rounded-lg cursor-pointer transition-all ${
                      state.page === 'services' ? 'bg-cyan-500/20 text-cyan-400 font-bold' : 'text-slate-300 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    <Layers className="w-4 h-4 text-cyan-400 shrink-0" />
                    <div>
                      <span className="text-xs font-bold block">All Services Overview</span>
                      <span className="text-[10px] text-slate-400 block">Hub of all 11 services</span>
                    </div>
                  </div>

                  {serviceDropdownItems.map((item) => {
                    const isSelected = state.page === item.path.replace('/services/', '');
                    return (
                      <div
                        key={item.path}
                        onClick={() => handleNav(item.path)}
                        className={`flex items-center gap-3 px-3 py-2 rounded-lg cursor-pointer transition-all ${
                          isSelected ? 'bg-cyan-500/20 text-cyan-400 font-bold' : 'text-slate-300 hover:bg-white/10 hover:text-white'
                        }`}
                      >
                        <div className="shrink-0">{item.icon}</div>
                        <div>
                          <span className="text-xs font-medium block">{item.name}</span>
                          <span className="text-[10px] text-slate-400 block">{item.desc}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Portfolio Mother Page with Nested Sub-Pages */}
            <div className="rounded-xl border border-white/10 bg-white/5 overflow-hidden">
              <div className="flex items-center justify-between px-4 py-3 cursor-pointer hover:bg-white/5 transition-colors">
                <div
                  onClick={() => handleNav('/portfolio')}
                  className={`text-base font-bold ${
                    ['portfolio', 'case-studies'].includes(state.page)
                      ? 'text-brand-primary font-extrabold'
                      : 'text-slate-100 hover:text-white'
                  }`}
                >
                  Portfolio
                </div>
                <button
                  onClick={() => setMobilePortfolioOpen(!mobilePortfolioOpen)}
                  className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors flex items-center gap-1 text-xs font-semibold"
                  aria-label="Toggle Portfolio submenu"
                >
                  <span className="text-[11px] text-slate-400">{mobilePortfolioOpen ? 'Hide' : 'Subpages'}</span>
                  <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${mobilePortfolioOpen ? 'rotate-180' : ''}`} />
                </button>
              </div>

              {mobilePortfolioOpen && (
                <div className="px-3 pb-3 space-y-1 bg-black/50 pt-2 border-t border-white/5">
                  {portfolioDropdownItems.map((item) => {
                    const isSelected = state.page === item.path.replace('/', '');
                    return (
                      <div
                        key={item.path}
                        onClick={() => handleNav(item.path)}
                        className={`flex items-center gap-3 px-3 py-2 rounded-lg cursor-pointer transition-all ${
                          isSelected ? 'bg-brand-primary/20 text-brand-primary font-bold' : 'text-slate-300 hover:bg-white/10 hover:text-white'
                        }`}
                      >
                        <div className="shrink-0">{item.icon}</div>
                        <div>
                          <span className="text-xs font-medium block">{item.name}</span>
                          <span className="text-[10px] text-slate-400 block">{item.desc}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Testimonials */}
            <div
              onClick={() => handleNav('/reviews')}
              className={`block px-4 py-3 rounded-xl text-base font-bold cursor-pointer transition-all ${
                state.page === 'reviews'
                  ? 'bg-brand-primary/15 text-brand-primary border-l-4 border-brand-primary font-extrabold'
                  : 'text-slate-200 hover:bg-white/5 hover:text-white'
              }`}
            >
              Testimonials
            </div>

            {/* Pricing */}
            <div
              onClick={() => handleNav('/pricing')}
              className={`block px-4 py-3 rounded-xl text-base font-bold cursor-pointer transition-all ${
                state.page === 'pricing'
                  ? 'bg-brand-primary/15 text-brand-primary border-l-4 border-brand-primary font-extrabold'
                  : 'text-slate-200 hover:bg-white/5 hover:text-white'
              }`}
            >
              Pricing
            </div>

            {/* Contact & FAQ Mother Page */}
            <div className="rounded-xl border border-white/10 bg-white/5 overflow-hidden">
              <div className="flex items-center justify-between px-4 py-3 cursor-pointer hover:bg-white/5 transition-colors">
                <div
                  onClick={() => handleNav('/contact')}
                  className={`text-base font-bold ${
                    ['contact', 'faq'].includes(state.page)
                      ? 'text-brand-primary font-extrabold'
                      : 'text-slate-100 hover:text-white'
                  }`}
                >
                  Contact & Support
                </div>
                <button
                  onClick={() => setMobileContactOpen(!mobileContactOpen)}
                  className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors flex items-center gap-1 text-xs font-semibold"
                  aria-label="Toggle Contact submenu"
                >
                  <span className="text-[11px] text-slate-400">{mobileContactOpen ? 'Hide' : 'Subpages'}</span>
                  <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${mobileContactOpen ? 'rotate-180' : ''}`} />
                </button>
              </div>

              {mobileContactOpen && (
                <div className="px-3 pb-3 space-y-1 bg-black/50 pt-2 border-t border-white/5">
                  {contactDropdownItems.map((item) => {
                    const isSelected = state.page === item.path.replace('/', '');
                    return (
                      <div
                        key={item.path}
                        onClick={() => handleNav(item.path)}
                        className={`flex items-center gap-3 px-3 py-2 rounded-lg cursor-pointer transition-all ${
                          isSelected ? 'bg-brand-primary/20 text-brand-primary font-bold' : 'text-slate-300 hover:bg-white/10 hover:text-white'
                        }`}
                      >
                        <div className="shrink-0">{item.icon}</div>
                        <div>
                          <span className="text-xs font-medium block">{item.name}</span>
                          <span className="text-[10px] text-slate-400 block">{item.desc}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Call to Action Button */}
            <div className="pt-4 border-t border-white/10 mt-4">
              <button
                onClick={() => handleNav('/book-a-call')}
                className="w-full flex items-center justify-center gap-2.5 px-5 py-3.5 bg-gradient-to-r from-brand-primary to-brand-accent text-white font-extrabold text-sm rounded-xl shadow-lg active:scale-95 transition-all cursor-pointer"
              >
                <PhoneCall className="w-4 h-4" />
                Book a Free Call
              </button>
            </div>

          </div>
        </div>
      )}
    </header>
  );
}

