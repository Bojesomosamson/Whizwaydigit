import React, { useState, useEffect, useRef } from 'react';
import { useRouter } from '../context/RouterContext';
import { servicesData } from '../data/services';
import { projectsData } from '../data/projects';
import { blogData } from '../data/blog';
import {
  cloudinaryPortfolioData,
  croProofsData,
  salesProofsData,
  clientVideosData,
  freelanceReviewsScreenshots,
  founderImages
} from '../data/cloudinary_assets';
import {
  Sparkles,
  ArrowRight,
  TrendingUp,
  Award,
  Zap,
  CheckCircle,
  ChevronDown,
  ShieldAlert,
  Star,
  Users,
  Clock,
  Laptop,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Play,
  ArrowUpRight,
  ExternalLink,
  X,
  Volume2,
  VolumeX,
  ShieldCheck
} from 'lucide-react';

function CountUpNumber({ end, decimals = 0, suffix = '', duration = 2000, textColor = 'text-slate-900' }: { end: number; decimals?: number; suffix?: string; duration?: number; textColor?: string }) {
  const [val, setVal] = useState(0);

  useEffect(() => {
    let startTime: number | null = null;
    let animationFrame: number;

    const animate = (time: number) => {
      if (!startTime) startTime = time;
      const progress = Math.min((time - startTime) / duration, 1);
      const easeOut = 1 - Math.pow(1 - progress, 3);
      setVal(easeOut * end);

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [end, duration]);

  return (
    <span className={`font-display font-extrabold text-4xl sm:text-5xl ${textColor} tracking-tight`}>
      {val.toFixed(decimals)}
      <span className="text-brand-primary">{suffix}</span>
    </span>
  );
}

export default function Home() {
  const { navigate } = useRouter();
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  
  // Slider states
  const [portfolioIndex, setPortfolioIndex] = useState(0);
  const [lightboxImg, setLightboxImg] = useState<string | null>(null);
  const [activeVideoUrl, setActiveVideoUrl] = useState<string | null>(null);
  const [activeVideoClient, setActiveVideoClient] = useState<string>('');
  const [videoMuted, setVideoMuted] = useState(false);
  const [isHoveringSlider, setIsHoveringSlider] = useState(false);

  const totalPortfolioItems = cloudinaryPortfolioData.length;

  // Auto-play sliding carousel when not hovering
  useEffect(() => {
    if (isHoveringSlider) return;
    const interval = setInterval(() => {
      setPortfolioIndex((prev) => (prev + 1) % totalPortfolioItems);
    }, 4500);
    return () => clearInterval(interval);
  }, [isHoveringSlider, totalPortfolioItems]);

  const stats = [
    { label: 'Client Revenue Generated', value: '$12M+' },
    { label: 'Core Web Vitals Speed', value: '<400ms' },
    { label: 'Active Platforms Built', value: '140+' },
    { label: 'Lighthouse Score Target', value: '98%' }
  ];

  const partners = [
    'Stripe Partner', 'Shopify Experts', 'AWS Certified', 'Framer Guild', 'WordPress VIP'
  ];

  const highlights = [
    {
      title: 'Lightning Fast Loading Speed',
      desc: 'We build clean websites without slow plugins. Your pages open instantly so visitors stay on your site and buy.',
      icon: <Zap className="w-5 h-5 text-amber-500" />
    },
    {
      title: 'Modern & Professional Look',
      desc: 'Beautiful layouts, clear typography, and easy navigation that make your brand look established and trustworthy right away.',
      icon: <Award className="w-5 h-5 text-blue-500" />
    },
    {
      title: 'Built To Increase Your Sales',
      desc: 'Every page is designed to guide visitors smoothly toward taking action, booking calls, and placing orders.',
      icon: <TrendingUp className="w-5 h-5 text-emerald-500" />
    }
  ];

  const toggleFaq = (index: number) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  const  homeFaqs = [
    {
      q: 'What is your core design philosophy?',
      a: 'We believe premium design isn\'t just art; it is a measurable business pipeline. We threw out traditional slow templates to craft bespoke, glassmorphic interfaces designed to establish immediate brand trust, load instantly on mobile, and drive conversions.'
    },
    {
      q: 'Do you display standardized pricing charts?',
      a: 'No. Every project is completely unique. We formulate bespoke custom quotes based on your exact speed, catalog, and software specifications. This guarantees you only pay for exactly what your brand requires to scale.'
    },
    {
      q: 'How do project payments work?',
      a: "Once we've discussed your project, agreed on the scope of work, and finalized the pricing, you can securely make payment using any of the following methods:\n\n• Direct bank transfer to the official payment details provided by WhizwayDigit (Samson).\n• Cryptocurrency payment (USDT, BTC, or ETH).\n• Place your order through any of our trusted freelancing platforms if you prefer the added protection of an escrow payment system.\n\nWork begins once payment has been confirmed."
    }
  ];

  return (
    <div className="space-y-24 pb-20 animate-fade-in">
      
      {/* 1. DARK PREMIUM HERO SECTION */}
      <section className="relative bg-brand-dark pt-16 sm:pt-20 pb-16 overflow-hidden border-b border-white/5">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,#0D6EFD,transparent_45%)] opacity-35" />
        <div className="absolute top-1/2 right-1/4 w-[400px] h-[400px] bg-brand-accent/15 rounded-full filter blur-[120px]" />
        
        {/* Giant background scrolling text */}
        <div className="absolute bottom-2 left-0 right-0 overflow-hidden pointer-events-none select-none z-0 opacity-10">
          <div className="animate-marquee-left flex items-center gap-12 font-display font-extrabold text-[70px] sm:text-[100px] lg:text-[120px] uppercase leading-none whitespace-nowrap"
            style={{ WebkitTextStroke: '1px rgba(255, 255, 255, 0.5)', color: 'transparent' }}
          >
            <span>WHIZWAYDIGIT</span>
            <span>•</span>
            <span>HIGH CONVERTING WEBSITES</span>
            <span>•</span>
            <span>WHIZWAYDIGIT</span>
            <span>•</span>
            <span>HIGH CONVERTING WEBSITES</span>
            <span>•</span>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Content Column */}
            <div className="lg:col-span-7 space-y-6 text-left">
              
              {/* Eyebrow badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-mono font-bold tracking-wider uppercase">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                <span>Web Architecture • CRO • AI & Automation Lab</span>
              </div>

              <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl text-white leading-tight tracking-tight">
                High-Converting Websites <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary via-blue-400 to-white">That Grow Your Business</span>
              </h1>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl font-sans">
                Hi, I'm Samson Bojesomo. I build fast, high-converting websites with WordPress, Shopify, and custom React. I also help businesses use AI, automation, and smart workflows to save time, improve efficiency, and turn more visitors into customers.
              </p>

              {/* CTAs */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  onClick={() => navigate('/contact')}
                  className="px-6 py-3.5 bg-gradient-to-r from-brand-primary to-brand-accent text-white font-bold rounded-xl shadow-[0_0_30px_rgba(13,110,253,0.3)] hover:shadow-[0_0_40px_rgba(13,110,253,0.5)] hover:scale-[1.02] active:scale-95 transition-all duration-300 flex items-center gap-2 cursor-pointer"
                >
                  Start Your Project
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => navigate('/book-a-call')}
                  className="px-6 py-3.5 bg-white/5 border border-white/10 hover:bg-white/10 text-white font-bold rounded-xl transition-all duration-300 flex items-center gap-2 cursor-pointer"
                >
                  Book a Free Call
                </button>
              </div>

            </div>

            {/* Right Column: Prominent Portrait Founder Display */}
            <div className="lg:col-span-5 relative flex flex-col items-center justify-center">

              {/* Pulsing visual glow effect */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[380px] h-[380px] bg-brand-primary/20 rounded-full filter blur-[90px] pointer-events-none" />

              {/* Full Portrait Founder Card */}
              <div className="relative w-full max-w-md rounded-3xl overflow-hidden border border-white/20 bg-slate-900/90 shadow-2xl group">
                
                {/* Visual Portrait Container */}
                <div className="relative w-full aspect-[4/5] sm:aspect-[3/4] overflow-hidden rounded-3xl bg-slate-950">
                  <img
                    src={founderImages.avatar2}
                    alt="Samson Bojesomo - Founder & Lead Engineer @ WhizwayDigit"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                  />
                  
                  {/* Top Bar with Status & Rating Badges (Responsive No-Overlap Layout) */}
                  <div className="absolute top-3 sm:top-4 left-3 sm:left-4 right-3 sm:right-4 flex items-center justify-between gap-2 z-10">
                    {/* Top Left Online Status */}
                    <div className="bg-slate-950/90 backdrop-blur-md border border-white/15 px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-full flex items-center gap-1.5 shrink-0 shadow-lg">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
                      <span className="text-[9px] sm:text-[10px] font-mono font-bold text-emerald-300 uppercase tracking-wider whitespace-nowrap">
                        Online & Available
                      </span>
                    </div>

                    {/* Top Right Rating Badge */}
                    <div className="bg-slate-950/90 backdrop-blur-md border border-white/15 px-2.5 py-1 sm:px-3.5 sm:py-2 rounded-xl sm:rounded-2xl shadow-xl flex items-center gap-1.5 sm:gap-2.5 shrink-0">
                      <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-md bg-amber-500/20 border border-amber-500/40 flex items-center justify-center shrink-0">
                        <Star className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-amber-400 fill-amber-400" />
                      </div>
                      <div>
                        <div className="text-[10px] sm:text-xs font-black text-white leading-tight whitespace-nowrap">
                          5.0 / 5.0 Stars
                        </div>
                        <div className="hidden sm:block text-[9px] font-mono text-cyan-300 font-bold whitespace-nowrap">
                          190+ Verified Projects
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Bottom Overlay Founder Info Box */}
                  <div className="absolute bottom-4 left-4 right-4 p-4 rounded-2xl bg-slate-950/90 backdrop-blur-md border border-white/20 shadow-2xl flex items-center justify-between z-10">
                    <div>
                      <h3 className="font-display font-black text-lg sm:text-xl text-white tracking-tight leading-tight">
                        Samson Bojesomo
                      </h3>
                      <p className="text-xs font-mono font-bold text-cyan-400 mt-0.5">
                        Founder & Web Architect @ WhizwayDigit
                      </p>
                    </div>
                    <button 
                      onClick={() => navigate('/about')}
                      className="w-10 h-10 rounded-xl bg-cyan-500/20 border border-cyan-500/40 hover:bg-cyan-500/40 text-cyan-300 flex items-center justify-center transition-all cursor-pointer shrink-0"
                      title="View Founder Profile"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

              </div>

            </div>

          </div>
        </div>
      </section>

      {/* 2. ANIMATED METRICS COUNTER CARD (White Box with Hover Shadow) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20 relative z-20">
        <div className="bg-white border border-slate-200/80 rounded-3xl p-8 sm:p-10 shadow-xl hover:shadow-2xl transition-all duration-300 relative overflow-hidden group">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-0 divide-y md:divide-y-0 md:divide-x divide-slate-100 text-center relative z-10">
            
            {/* Stat 1: Projects Completed */}
            <div className="flex flex-col items-center justify-center py-4 md:py-0 px-4 space-y-2">
              <CountUpNumber end={190} suffix="+" duration={2200} textColor="text-slate-900" />
              <span className="text-[11px] sm:text-xs text-slate-500 font-mono font-extrabold tracking-widest uppercase">
                PROJECTS COMPLETED
              </span>
            </div>

            {/* Stat 2: Average Load Time */}
            <div className="flex flex-col items-center justify-center py-4 md:py-0 px-4 space-y-2 pt-6 md:pt-0">
              <CountUpNumber end={1.5} decimals={1} suffix="s" duration={2000} textColor="text-slate-900" />
              <span className="text-[11px] sm:text-xs text-slate-500 font-mono font-extrabold tracking-widest uppercase">
                AVERAGE LOAD TIME
              </span>
            </div>

            {/* Stat 3: Client Satisfaction */}
            <div className="flex flex-col items-center justify-center py-4 md:py-0 px-4 space-y-2 pt-6 md:pt-0">
              <CountUpNumber end={100} suffix="%" duration={2400} textColor="text-slate-900" />
              <span className="text-[11px] sm:text-xs text-slate-500 font-mono font-extrabold tracking-widest uppercase">
                CLIENT SATISFACTION
              </span>
            </div>

            {/* Stat 4: Years of Experience */}
            <div className="flex flex-col items-center justify-center py-4 md:py-0 px-4 space-y-2 pt-6 md:pt-0">
              <CountUpNumber end={8} suffix="+" duration={1800} textColor="text-slate-900" />
              <span className="text-[11px] sm:text-xs text-slate-500 font-mono font-extrabold tracking-widest uppercase">
                YEARS OF EXPERIENCE
              </span>
            </div>

          </div>
        </div>
      </section>

      {/* 3. CORE SERVICES PREVIEW */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-12">
        <div className="space-y-3 max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-cyan-500/10 border border-cyan-500/20 rounded-full text-xs font-mono font-bold text-cyan-500 uppercase tracking-wider">
            ✦ HIGH-IMPACT SPECIALTIES
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-brand-secondary tracking-tight">
            Our Specialties
          </h2>
          <p className="text-slate-500 font-sans text-sm sm:text-base">
            Built in from the ground up for sub-second load speeds, seamless mobile UX, and measurable conversion growth.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
          {/* Card 1: Website Development */}
          <div className="bg-white p-7 rounded-2xl shadow-xl border border-slate-200/80 flex flex-col justify-between hover:shadow-2xl hover:border-brand-primary/40 hover:scale-[1.02] transition-all duration-300 group">
            <div className="space-y-4">
              <span className="w-12 h-12 rounded-xl bg-cyan-500/10 flex items-center justify-center text-cyan-600 font-bold shadow-xs">
                <Laptop className="w-6 h-6" />
              </span>
              <div className="space-y-1">
                <span className="text-[11px] font-mono font-bold text-cyan-600 uppercase tracking-wider">Pillar 01</span>
                <h3 className="font-display font-bold text-xl text-brand-secondary group-hover:text-brand-primary transition-colors">
                  Website Development
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-sans">
                Custom Shopify 2.0 storefronts, bespoke WordPress architectures, redesigns, and hyper-targeted landing pages built for frictionless checkout and speed.
              </p>
            </div>

            <div className="pt-6 border-t border-slate-100 mt-6">
              <button
                onClick={() => navigate('/services/website-development')}
                className="text-xs text-cyan-600 hover:text-cyan-700 font-bold flex items-center gap-1.5 group/btn cursor-pointer"
              >
                <span>Explore 4 Web Dev Services</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

          {/* Card 2: Optimization */}
          <div className="bg-white p-7 rounded-2xl shadow-xl border border-slate-200/80 flex flex-col justify-between hover:shadow-2xl hover:border-emerald-500/40 hover:scale-[1.02] transition-all duration-300 group">
            <div className="space-y-4">
              <span className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-600 font-bold shadow-xs">
                <TrendingUp className="w-6 h-6" />
              </span>
              <div className="space-y-1">
                <span className="text-[11px] font-mono font-bold text-emerald-600 uppercase tracking-wider">Pillar 02</span>
                <h3 className="font-display font-bold text-xl text-brand-secondary group-hover:text-emerald-600 transition-colors">
                  Optimization
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-sans">
                Scientific Conversion Rate Optimization (CRO), 95+ Core Web Vitals speed tuning, technical SEO, and mobile touch ergonomics to extract maximum value from your traffic.
              </p>
            </div>

            <div className="pt-6 border-t border-slate-100 mt-6">
              <button
                onClick={() => navigate('/services/optimization')}
                className="text-xs text-emerald-600 hover:text-emerald-700 font-bold flex items-center gap-1.5 group/btn cursor-pointer"
              >
                <span>Explore 4 Optimization Services</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

          {/* Card 3: Automation */}
          <div className="bg-white p-7 rounded-2xl shadow-xl border border-slate-200/80 flex flex-col justify-between hover:shadow-2xl hover:border-indigo-500/40 hover:scale-[1.02] transition-all duration-300 group">
            <div className="space-y-4">
              <span className="w-12 h-12 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-600 font-bold shadow-xs">
                <Zap className="w-6 h-6" />
              </span>
              <div className="space-y-1">
                <span className="text-[11px] font-mono font-bold text-indigo-600 uppercase tracking-wider">Pillar 03</span>
                <h3 className="font-display font-bold text-xl text-brand-secondary group-hover:text-indigo-600 transition-colors">
                  Automation
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-sans">
                24/7 custom AI chatbots, automated lead qualification pipelines, post-purchase e-commerce sequences, and high-converting marketing email flows.
              </p>
            </div>

            <div className="pt-6 border-t border-slate-100 mt-6">
              <button
                onClick={() => navigate('/services/automation')}
                className="text-xs text-indigo-600 hover:text-indigo-700 font-bold flex items-center gap-1.5 group/btn cursor-pointer"
              >
                <span>Explore 3 Automation Services</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>

        <button
          onClick={() => navigate('/services')}
          className="px-6 py-3 bg-slate-900 text-white font-bold text-xs rounded-xl hover:bg-cyan-600 transition-all cursor-pointer shadow-lg inline-flex items-center gap-2"
        >
          <span>Explore All 11 Services</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </section>

      {/* 4. WHY CHOOSE US (BENTO GRID STYLE) */}
      <section className="bg-slate-50 py-20 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <h2 className="font-display font-extrabold text-3xl text-brand-secondary tracking-tight">
              Why Work With WhizwayDigit?
            </h2>
            <p className="text-sm text-slate-500">
              We build custom, ultra-fast websites that help your business stand out and win more customers.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {highlights.map((h, i) => (
              <div
                key={i}
                className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 space-y-4 text-left"
              >
                <span className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center">
                  {h.icon}
                </span>
                <h3 className="font-display font-bold text-lg text-brand-secondary">
                  {h.title}
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  {h.desc}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* VERIFIED STOREFRONT CREATIONS SLIDER */}
      <section className="py-20 bg-slate-900 border-y border-white/5 relative overflow-hidden text-white text-left">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,#1e293b,transparent_70%)] opacity-40" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-brand-primary/10 border border-brand-primary/20 rounded-full text-[10px] font-mono tracking-widest uppercase text-brand-primary font-bold">
                EXPLORE ALL 31+ LIVE DESIGN PROOFS
              </span>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight text-white">
                Verified Storefront Creations
              </h2>
              <p className="text-slate-400 font-sans text-xs sm:text-sm max-w-2xl leading-relaxed">
                Slide or swipe through real website storefronts, premium custom interfaces, and conversion-optimized architectures developed by WhizwayDigit. Click any image to inspect in full pixel-perfect high-resolution.
              </p>
            </div>
            
            {/* Slider controls */}
            <div className="flex items-center gap-2.5 shrink-0 self-start md:self-auto">
              <button
                onClick={() => {
                  setPortfolioIndex((prev) => (prev === 0 ? totalPortfolioItems - 1 : prev - 1));
                }}
                className="p-3 rounded-xl bg-white/5 border border-white/10 text-white hover:text-brand-primary hover:bg-white/10 hover:border-brand-primary transition-all duration-200 cursor-pointer"
                aria-label="Previous Slide"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={() => {
                  setPortfolioIndex((prev) => (prev + 1) % totalPortfolioItems);
                }}
                className="p-3 rounded-xl bg-white/5 border border-white/10 text-white hover:text-brand-primary hover:bg-white/10 hover:border-brand-primary transition-all duration-200 cursor-pointer"
                aria-label="Next Slide"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Sliding container */}
          <div 
            className="relative overflow-hidden py-4 rounded-2xl"
            onMouseEnter={() => setIsHoveringSlider(true)}
            onMouseLeave={() => setIsHoveringSlider(false)}
          >
            <div 
              className="flex transition-transform duration-500 ease-out gap-6"
              style={{ 
                transform: `translateX(-${portfolioIndex * 280}px)` 
              }}
            >
              {cloudinaryPortfolioData.map((item, idx) => (
                <div
                  key={item.id}
                  onClick={() => setLightboxImg(item.url)}
                  className="w-[280px] sm:w-[340px] shrink-0 bg-slate-950 rounded-xl overflow-hidden border border-white/5 shadow-2xl group cursor-pointer hover:border-brand-primary/40 hover:scale-[1.02] transition-all duration-300 flex flex-col"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-900">
                    <img
                      src={item.url}
                      alt={item.title}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
                    
                    {/* Hover magnifying control */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="p-3 rounded-full bg-brand-primary text-white shadow-lg scale-75 group-hover:scale-100 transition-transform duration-300">
                        <Maximize2 className="w-5 h-5" />
                      </div>
                    </div>

                    <span className="absolute top-3 left-3 text-[9px] font-mono font-bold tracking-widest uppercase text-brand-primary bg-slate-950/70 backdrop-blur-md px-2 py-0.5 rounded-md">
                      {item.category === 'e-commerce' ? 'Shopify Store' : item.category === 'cro' ? 'Sales Analysis Graph' : 'Web Design'}
                    </span>
                  </div>
                  
                  <div className="p-4 bg-slate-950 border-t border-white/5 space-y-1 mt-auto">
                    <h3 className="font-display font-bold text-sm text-white group-hover:text-brand-primary transition-colors truncate">
                      {item.title}
                    </h3>
                    <p className="text-[10px] text-slate-400 font-sans">
                      Verified Client Delivery • WhizwayDigit Built
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-1.5 pt-4">
            {Array.from({ length: Math.min(10, totalPortfolioItems) }).map((_, i) => (
              <button
                key={i}
                onClick={() => setPortfolioIndex(i * 3 % totalPortfolioItems)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  Math.floor(portfolioIndex / 3) === i 
                    ? 'w-6 bg-brand-primary' 
                    : 'w-1.5 bg-white/20 hover:bg-white/40'
                }`}
                aria-label={`Go to slide page ${i + 1}`}
              />
            ))}
          </div>

        </div>
      </section>

      {/* CLIENT REVIEWS & VIDEO TESTIMONIALS SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 text-center py-6">
        <div className="space-y-3 max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-brand-primary/10 border border-brand-primary/20 rounded-full text-xs font-mono font-bold tracking-widest uppercase text-brand-primary">
            VERIFIED CLIENT FEEDBACK
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-brand-secondary tracking-tight">
            Client Reviews & Video Testimonials
          </h2>
          <p className="text-slate-500 font-sans text-sm sm:text-base">
            See what real business owners, e-commerce CEOs, and founders say about working with Samson B & WhizwayDigit.
          </p>
        </div>

        {/* Video Testimonials Showcase Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
          {clientVideosData.slice(0, 3).map((video) => (
            <div
              key={video.id}
              onClick={() => {
                setActiveVideoUrl(video.url);
                setActiveVideoClient(`${video.clientName} - ${video.role}`);
              }}
              className="bg-slate-900 rounded-2xl overflow-hidden border border-white/10 shadow-xl group cursor-pointer hover:border-brand-primary/50 hover:scale-[1.02] transition-all duration-300 flex flex-col justify-between"
            >
              <div className="relative aspect-[9/12] w-full bg-slate-950 overflow-hidden flex items-center justify-center">
                <video
                  src={video.url}
                  preload="metadata"
                  muted
                  playsInline
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent" />
                
                {/* Glowing play button */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="p-4 rounded-full bg-brand-primary/90 text-white shadow-2xl group-hover:scale-110 group-hover:bg-brand-primary transition-all duration-300">
                    <Play className="w-7 h-7 fill-white translate-x-0.5" />
                  </div>
                </div>

                <div className="absolute top-3 left-3 px-2.5 py-1 bg-slate-950/80 backdrop-blur-md border border-white/10 rounded-lg text-[10px] font-mono font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  VERIFIED VIDEO TESTIMONIAL
                </div>
              </div>

              <div className="p-5 bg-slate-950 border-t border-white/10 space-y-2">
                <div className="flex items-center justify-between">
                  <h3 className="font-display font-extrabold text-base text-white">{video.clientName}</h3>
                  <div className="flex gap-0.5 text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                    ))}
                  </div>
                </div>
                <p className="text-xs text-brand-primary font-mono font-bold">{video.role}</p>
                <p className="text-xs text-slate-300 line-clamp-2">{video.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Written Review Cards Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left pt-2">
          <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-md space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex gap-1 text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400" />
                ))}
              </div>
              <span className="px-2.5 py-0.5 bg-blue-50 text-blue-700 text-[10px] font-bold font-mono rounded-md border border-blue-200">
                GOOGLE REVIEW
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-sans italic">
              "Samson completely transformed our Shopify storefront. The speed improvements alone increased our conversion rate by over 40% in the first month. Highly recommended!"
            </p>
            <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
              <div>
                <h4 className="font-display font-bold text-xs text-slate-900">Verified Client</h4>
                <p className="text-[10px] text-slate-500">Google My Business</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-md space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex gap-1 text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400" />
                ))}
              </div>
              <span className="px-2.5 py-0.5 bg-emerald-50 text-emerald-700 text-[10px] font-bold font-mono rounded-md border border-emerald-200">
                UPWORK 5-STAR
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-sans italic">
              "Working with Samson B was an absolute pleasure. His attention to detail, clear communication, and speed optimizations are world-class."
            </p>
            <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
              <div>
                <h4 className="font-display font-bold text-xs text-slate-900">E-Commerce Founder</h4>
                <p className="text-[10px] text-slate-500">Upwork Verified Client</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-md space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex gap-1 text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400" />
                ))}
              </div>
              <span className="px-2.5 py-0.5 bg-amber-50 text-amber-700 text-[10px] font-bold font-mono rounded-md border border-amber-200">
                CONTRA VERIFIED PRO
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-sans italic">
              "Pristine code execution and fast delivery. Samson understands human purchase psychology and designed our store for max sales."
            </p>
            <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
              <div>
                <h4 className="font-display font-bold text-xs text-slate-900">Brand CEO</h4>
                <p className="text-[10px] text-slate-500">Contra Verified Client</p>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Button to Reviews Page */}
        <div className="pt-2">
          <button
            onClick={() => navigate('/reviews')}
            className="px-8 py-4 bg-gradient-to-r from-brand-primary to-brand-accent hover:opacity-95 text-white font-extrabold text-sm rounded-xl shadow-xl hover:scale-105 active:scale-95 transition-all duration-300 inline-flex items-center gap-2.5 cursor-pointer"
          >
            <span>See More Reviews & Video Testimonials</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* 5. PORTFOLIO CAROUSEL / HIGHLIGHT GRID */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 text-center">
        <div className="space-y-3 max-w-2xl mx-auto">
          <h2 className="font-display font-extrabold text-3xl text-brand-secondary">
            Featured Case Studies
          </h2>
          <p className="text-slate-500 text-sm">
            Read exactly how we engineered speed transformations and conversion surges for real operations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
          {projectsData.slice(0, 4).map((project) => (
            <div
              key={project.slug}
              className="bg-slate-900 border border-white/10 rounded-3xl p-5 sm:p-6 flex flex-col justify-between hover:border-cyan-500/50 transition-all duration-300 shadow-2xl group relative overflow-hidden"
            >
              {/* Top Image Showcase Area */}
              <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden bg-slate-950 p-2 border border-white/10 group-hover:border-cyan-500/30 transition-all">
                {/* Floating Badges */}
                <div className="absolute top-4 left-4 right-4 z-20 flex items-center justify-between pointer-events-none">
                  <span className="px-3 py-1 bg-blue-600 text-white font-extrabold text-[11px] rounded-full shadow-lg border border-blue-400/30">
                    {project.platformBadge || 'WordPress & Elementor'}
                  </span>
                  <span className="px-3 py-1 bg-emerald-500 text-slate-950 font-extrabold text-[11px] rounded-full shadow-lg border border-emerald-300/40">
                    {project.metricBadge || project.metrics[0]?.value}
                  </span>
                </div>

                {/* Project Image Preview */}
                {project.imageUrl ? (
                  <img
                    src={project.imageUrl}
                    alt={project.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover rounded-xl group-hover:scale-[1.02] transition-transform duration-500"
                  />
                ) : (
                  <div className={`w-full h-full rounded-xl bg-gradient-to-tr ${project.imageColor}`} />
                )}
              </div>

              {/* Card Body */}
              <div className="pt-5 space-y-3 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-display font-extrabold text-xl sm:text-2xl text-white tracking-tight group-hover:text-cyan-300 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 font-sans leading-relaxed mt-2 line-clamp-2">
                    {project.tagline || project.description}
                  </p>
                </div>

                {/* Footer info row matching Image 1 */}
                <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-4 mt-2">
                  <div className="text-xs font-mono">
                    <span className="text-cyan-400 font-bold">Key Metric: </span>
                    <span className="text-white font-extrabold">{project.keyMetricText || (project.metrics[0]?.value + ' ' + project.metrics[0]?.label)}</span>
                  </div>

                  <button
                    onClick={() => navigate(`/case-studies/${project.slug}`)}
                    className="text-xs font-bold text-cyan-400 group-hover:text-cyan-300 hover:underline flex items-center gap-1 shrink-0 cursor-pointer"
                  >
                    <span>View Details</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <button
          onClick={() => navigate('/case-studies')}
          className="px-6 py-3 bg-slate-900 text-white font-bold text-xs rounded-xl hover:bg-slate-800 transition-colors cursor-pointer inline-flex items-center gap-2"
        >
          <span>Explore All Case Studies</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </section>

      {/* 6. OUR FOUR-STEP COOPERATIVE PROCESS */}
      <section className="bg-brand-dark py-20 text-white relative">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_right_bottom,#2563EB,transparent_40%)] opacity-20" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
          
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <h2 className="font-display font-extrabold text-3xl tracking-tight">
              Our Cooperative Process
            </h2>
            <p className="text-slate-400 text-sm">
              How Samson B coordinates your project from empty Canvas to live, sub-second conversion metrics.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { num: '01', title: 'Interactive Blueprinting', desc: 'We host a free consultation call to outline your catalogs, speed parameters, and specific layout demands.' },
              { num: '02', title: 'Figma Component Design', desc: 'We design modern bento-grid concepts, typography structures, and sliding modules completely from scratch.' },
              { num: '03', title: 'Sub-Second Code Assembly', desc: 'We engineer theme Liquid files or custom React components with zero redundant plugins, keeping things lightning fast.' },
              { num: '04', title: 'Core Validation & Launch', desc: 'We execute complete speed, SEO, cross-browser, and responsive tests to secure a 95+ mobile score before final launch.' }
            ].map((step, i) => (
              <div
                key={i}
                className="bg-white/5 border border-white/10 p-6 rounded-2xl space-y-4 text-left hover:border-brand-primary transition-all duration-300"
              >
                <span className="block font-display font-extrabold text-3xl text-brand-primary">
                  {step.num}
                </span>
                <h3 className="font-display font-bold text-base">
                  {step.title}
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 7. CLIENT FAQS */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 text-left">
        <div className="text-center space-y-3">
          <h2 className="font-display font-extrabold text-3xl text-brand-secondary">
            Homebase FAQs
          </h2>
          <p className="text-sm text-slate-500">
            Answers regarding our craft, timelines, and specialized layouts.
          </p>
        </div>

        <div className="space-y-4">
          {homeFaqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white border border-slate-100 rounded-xl overflow-hidden shadow-sm"
            >
              <button
                onClick={() => toggleFaq(index)}
                className="w-full flex items-center justify-between p-5 font-display font-bold text-sm text-brand-secondary text-left focus:outline-none"
              >
                {faq.q}
                <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform duration-300 ${activeFaq === index ? 'rotate-180' : ''}`} />
              </button>
              
              {activeFaq === index && (
                <div className="px-5 pb-5 pt-1 text-xs text-slate-500 leading-relaxed border-t border-slate-50 animate-fade-in">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* 8. CALL TO ACTION SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative bg-gradient-to-tr from-brand-secondary to-indigo-950 text-white rounded-3xl p-10 sm:p-16 overflow-hidden border border-white/10 shadow-2xl text-center space-y-6">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,#0D6EFD,transparent_50%)] opacity-35" />
          
          <div className="relative z-10 max-w-2xl mx-auto space-y-4">
            <span className="inline-flex items-center gap-1 px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[10px] font-mono tracking-widest uppercase text-brand-accent">
              SECURE YOUR COMPETITIVE MOAT
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl tracking-tight leading-tight">
              Ready to Formulate Your Custom Scope?
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              Skip slow, bloated builders. Let's review your speed parameters and craft a bespoke digital strategy that positions your business at the forefront of your industry.
            </p>
          </div>

          <div className="relative z-10 flex flex-wrap items-center justify-center gap-4 pt-4">
            <button
              onClick={() => navigate('/contact')}
              className="px-6 py-3.5 bg-gradient-to-r from-brand-primary to-brand-accent text-white font-bold rounded-xl shadow-[0_0_20px_rgba(13,110,253,0.3)] hover:scale-[1.02] active:scale-95 transition-all duration-300 flex items-center gap-2 cursor-pointer"
            >
              Get a Free Consultation
              <ArrowRight className="w-4 h-4" />
            </button>
            <a
              href="https://contra.com/bojesomosamson_7r8j3ji9/work?r=bojesomosamson_7r8j3ji9&redirectTo=%2Fbojesomosamson_7r8j3ji9%3FstartInquiry%3Dtrue"
              target="_blank"
              rel="noreferrer"
              className="px-6 py-3.5 bg-white/5 border border-white/10 hover:bg-white/10 hover:border-amber-400 text-white font-bold rounded-xl transition-all duration-300 cursor-pointer flex items-center justify-center gap-2"
            >
              <svg className="w-4 h-4 fill-current text-amber-400" viewBox="0 0 24 24">
                <path d="M12 0L14.59 8.41L23 11L14.59 13.59L12 22L9.41 13.59L1 11L9.41 8.41L12 0Z"/>
              </svg>
              <span>Hire me on Contra</span>
            </a>
          </div>
        </div>
      </section>

      {/* LIGHTBOX AND VIDEO TESTIMONIAL MODALS */}
      {lightboxImg && (
        <div className="fixed inset-0 bg-black/95 backdrop-blur-md z-50 flex items-center justify-center p-4 sm:p-8 animate-fade-in" style={{ textLeft: 'left' }}>
          <button
            onClick={() => setLightboxImg(null)}
            className="absolute top-6 right-6 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all duration-200 cursor-pointer z-50"
            aria-label="Close Lightbox"
          >
            <X className="w-6 h-6" />
          </button>
          <div className="max-w-5xl max-h-[85vh] overflow-y-auto rounded-xl border border-white/10 shadow-2xl relative">
            <img
              src={lightboxImg}
              alt="Fullscreen Screenshot Proof"
              referrerPolicy="no-referrer"
              className="w-full h-auto max-h-[85vh] object-contain mx-auto"
            />
          </div>
        </div>
      )}

      {activeVideoUrl && (
        <div className="fixed inset-0 bg-black/95 backdrop-blur-md z-50 flex items-center justify-center p-4 sm:p-6 animate-fade-in">
          <button
            onClick={() => {
              setActiveVideoUrl(null);
              setActiveVideoClient('');
            }}
            className="absolute top-6 right-6 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all duration-200 cursor-pointer z-50"
            aria-label="Close Video Testimonial"
          >
            <X className="w-6 h-6" />
          </button>
          <div className="w-full max-w-sm aspect-[9/16] max-h-[90vh] bg-slate-950 rounded-2xl border border-white/15 overflow-hidden shadow-2xl relative flex flex-col justify-center">
            <video
              src={activeVideoUrl}
              autoPlay
              controls
              playsInline
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-16 inset-x-0 p-5 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent text-left space-y-1 pointer-events-none">
              <span className="text-[10px] uppercase font-mono tracking-widest text-brand-primary font-bold">CLIENT TESTIMONIAL VIDEO</span>
              <h4 className="font-display font-extrabold text-sm text-white">{activeVideoClient}</h4>
              <p className="text-[10px] text-slate-300">Verified Client Success Video • WhizwayDigit Client</p>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
