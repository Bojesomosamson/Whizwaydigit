import React, { useEffect, useState } from 'react';
import { useRouter } from '../context/RouterContext';
import {
  Code,
  Laptop,
  ShoppingBag,
  FileCode,
  RefreshCw,
  Layout,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  UserCheck,
  Zap,
  PhoneCall,
  Sparkles,
  Layers,
  Terminal,
  ShieldCheck,
  ChevronRight,
  Check,
  Cpu,
  Monitor,
  Smartphone,
  ExternalLink
} from 'lucide-react';

export default function WebsiteDevelopment() {
  const { state, navigate } = useRouter();
  const [activeTab, setActiveTab] = useState<'all' | 'ecommerce' | 'custom' | 'redesign' | 'landing'>('all');
  const [devicePreview, setDevicePreview] = useState<'desktop' | 'mobile'>('desktop');

  useEffect(() => {
    if (state.serviceSlug) {
      const element = document.getElementById(`service-${state.serviceSlug}`);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'center' });
      } else {
        window.scrollTo(0, 0);
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [state.serviceSlug]);

  const scrollToService = (slug: string) => {
    const element = document.getElementById(`service-${slug}`);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const devServices = [
    {
      id: 's1',
      number: '01',
      slug: 'ecommerce-website-development',
      title: 'E-commerce Website Development',
      badge: 'Shopify 2.0 & WooCommerce',
      tagline: 'High-converting custom digital storefronts engineered for sub-second speeds and maximum average order value.',
      description: 'We engineer bespoke e-commerce storefronts tailored specifically to your product line. From custom Shopify 2.0 Liquid themes to high-performance WooCommerce architectures, we eliminate checkout friction, configure fast slide-out cart drawers with one-click upsells, and integrate multi-currency global payment gateways.',
      turnaround: '2 to 4 Weeks',
      idealFor: 'Direct-to-consumer brands, retail founders, and multi-product merchants wanting frictionless checkout and high repeat sales.',
      techStack: ['Shopify Liquid 2.0', 'WooCommerce', 'Stripe / Apple Pay', 'Tailwind CSS', 'Klaviyo Sync'],
      deliverables: [
        'Custom Shopify 2.0 Liquid theme or WooCommerce native build',
        'Frictionless slide-out cart drawer with dynamic upsell triggers',
        'Sub-second collection and product page speed optimization',
        'Multi-currency payment gateway (Stripe, PayPal, Apple Pay, Klarna)',
        'Product reviews, inventory tracking & tax system configuration',
        'Mobile-first one-page express checkout flow'
      ]
    },
    {
      id: 's2',
      number: '02',
      slug: 'custom-website-development',
      title: 'Custom Website Development',
      badge: 'WordPress Pro & Modern Code',
      tagline: 'Bespoke, pixel-perfect web platforms built for speed, brand authority, and effortless content management.',
      description: 'Avoid generic, cookie-cutter templates that drag down your business. We engineer tailored web platforms from the ground up across modern WordPress (Elementor Pro / ACF) and custom code with crisp typography, balanced negative space, and intuitive client administrative controls.',
      turnaround: '2 to 3 Weeks',
      idealFor: 'Service businesses, clinics, consultancies, coaches, and corporate firms requiring a distinctive, institutional web presence.',
      techStack: ['WordPress Pro', 'Elementor / ACF', 'Custom React & CSS', 'Semantic HTML5', 'Schema JSON-LD'],
      deliverables: [
        '100% custom-crafted design system tailored strictly to your brand',
        'Mobile-first responsive architecture tested across all device widths',
        'Clean semantic markup targeting sub-1-second load times & 95+ PageSpeed',
        'Intuitive content editor setup for effortless text and media updates',
        'Full video walkthrough training and handover documentation',
        'Complete on-page technical SEO & structured data integration'
      ]
    },
    {
      id: 's3',
      number: '03',
      slug: 'website-redesign-development',
      title: 'Website Redesign & Development',
      badge: 'Visual Overhaul & 301 SEO Safeguards',
      tagline: 'Modernize your outdated web presence to recapture lost traffic, eliminate technical debt, and boost conversions.',
      description: 'If your current website feels dated, loads sluggishly, or fails to convert visitors into inquiries, our full redesign service is the solution. We audit user friction points and rebuild your website with a sleek modern aesthetic and improved UX while rigorously safeguarding all your existing search ranking authority.',
      turnaround: '2 to 3 Weeks',
      idealFor: 'Established businesses with slow, clunky, or outdated websites losing high-value clients to modern competitors.',
      techStack: ['Staging Environment', '301 URL Mapping', 'Modern UI Kit', 'Core Web Vitals Pass', 'Analytics Verification'],
      deliverables: [
        'Full legacy UX & heatmap audit to eliminate customer drop-off points',
        'Preserved SEO rankings with meticulous 301 URL redirect mapping',
        'Sleek modern visual redesign with high-contrast typography and fluid layout',
        'Zero-downtime staging deployment and seamless domain transfer',
        'Modernized Core Web Vitals and lightning-fast asset loading',
        'Sticky mobile conversion bars and optimized lead capture forms'
      ]
    },
    {
      id: 's4',
      number: '04',
      slug: 'landing-page-development',
      title: 'Landing Page Development',
      badge: 'Paid Ads & Lead Funnels',
      tagline: 'Hyper-focused campaign pages engineered specifically for maximum Google Ads, Meta Ads, and lead conversion.',
      description: 'Sending paid advertising traffic to a generic homepage burns ad budget. We build high-converting, single-purpose landing pages engineered around your primary call-to-action with persuasive copywriting, sticky mobile CTAs, interactive proof elements, and sub-500ms load speeds.',
      turnaround: '3 to 7 Days',
      idealFor: 'Businesses running Google Ads, Meta Ads, TikTok Ads, or direct lead generation campaigns.',
      techStack: ['Lightweight HTML/Tailwind', 'Google Tag Manager', 'Meta Pixel', 'CRM Webhooks', 'A/B Testing Ready'],
      deliverables: [
        'High-persuasion conversion layout structured for immediate user action',
        'Sub-500ms mobile page load speed to eliminate bounce rates',
        'Sticky mobile call-to-action bars and friction-free lead capture forms',
        'Conversion tracking setup (Meta Pixel, Google Tag Manager, GA4)',
        'CRM & email marketing integration (HubSpot, Mailchimp, Klaviyo, WhatsApp)',
        'Interactive social proof widgets and testimonial trust badges'
      ]
    }
  ];

  return (
    <div className="space-y-16 py-8 animate-fade-in text-slate-800">
      
      {/* 1. TOP SERVICE CATEGORY SWITCHER BAR */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        <div className="bg-slate-900 border border-white/10 rounded-2xl p-2 sm:p-3 flex flex-col sm:flex-row items-center justify-between gap-3 shadow-xl">
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-slate-400 pl-2">
            <Layers className="w-4 h-4 text-cyan-400" />
            <span className="hidden md:inline">SERVICE CATEGORIES:</span>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0">
            <button
              onClick={() => navigate('/services/website-development')}
              className="flex-1 sm:flex-initial px-4 py-2 bg-cyan-500 text-slate-950 font-extrabold text-xs rounded-xl shadow-md cursor-pointer flex items-center justify-center gap-1.5 shrink-0"
            >
              <Code className="w-3.5 h-3.5" />
              <span>01. Website Development</span>
            </button>
            <button
              onClick={() => navigate('/services/optimization')}
              className="flex-1 sm:flex-initial px-4 py-2 bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white font-bold text-xs rounded-xl border border-white/10 transition-all cursor-pointer flex items-center justify-center gap-1.5 shrink-0"
            >
              <Zap className="w-3.5 h-3.5 text-emerald-400" />
              <span>02. Optimization</span>
            </button>
            <button
              onClick={() => navigate('/services/automation')}
              className="flex-1 sm:flex-initial px-4 py-2 bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white font-bold text-xs rounded-xl border border-white/10 transition-all cursor-pointer flex items-center justify-center gap-1.5 shrink-0"
            >
              <Cpu className="w-3.5 h-3.5 text-indigo-400" />
              <span>03. Automation</span>
            </button>
          </div>
        </div>
      </div>

      {/* 2. HERO SECTION - BLUEPRINT & CODE ENGINEERING THEME */}
      <section className="relative overflow-hidden pt-4 pb-8 max-w-5xl mx-auto px-4 text-center">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-cyan-500/10 border border-cyan-500/20 rounded-full text-xs font-mono font-extrabold text-cyan-500 tracking-wider uppercase mb-4">
          <Terminal className="w-3.5 h-3.5 text-cyan-400" />
          <span>01 // ARCHITECTURAL WEB ENGINEERING</span>
        </div>
        
        <h1 className="font-display font-extrabold text-4xl sm:text-6xl text-brand-secondary tracking-tight leading-tight">
          Website Development Services.
        </h1>
        
        <p className="text-slate-500 font-sans max-w-3xl mx-auto text-sm sm:text-base leading-relaxed mt-4">
          Bespoke digital storefronts, custom WordPress architectures, redesigns, and high-converting landing pages engineered from scratch with clean code, sub-second load speeds, and intuitive content management.
        </p>

        {/* Tech Stack Pills Bar */}
        <div className="flex flex-wrap items-center justify-center gap-2 mt-6 max-w-4xl mx-auto">
          {['Shopify 2.0 Liquid', 'WordPress Pro (Elementor/ACF)', 'React & Tailwind CSS', 'WooCommerce', 'Sub-Second PageSpeed', 'Stripe & Apple Pay', '301 SEO Safeguards'].map((tech, idx) => (
            <span
              key={idx}
              className="px-3 py-1 bg-slate-100 border border-slate-200/80 rounded-lg text-xs font-mono font-bold text-slate-700 flex items-center gap-1.5 shadow-2xs"
            >
              <Check className="w-3 h-3 text-cyan-500" />
              {tech}
            </span>
          ))}
        </div>

        {/* Quick Service Anchor Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-2 mt-6 pt-4 border-t border-slate-200/60 max-w-3xl mx-auto">
          {devServices.map((svc) => (
            <button
              key={svc.id}
              onClick={() => scrollToService(svc.slug)}
              className="text-xs font-mono font-bold px-3.5 py-1.5 rounded-xl bg-slate-900 text-white hover:bg-cyan-600 transition-colors cursor-pointer flex items-center gap-1.5 shadow-sm"
            >
              <span>#{svc.number} {svc.title}</span>
              <ChevronRight className="w-3 h-3 text-cyan-300" />
            </button>
          ))}
        </div>
      </section>

      {/* 3. STACKED WEB DEVELOPMENT SERVICE CARDS WITH BLUEPRINT CARDS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {devServices.map((svc) => (
          <div
            key={svc.id}
            id={`service-${svc.slug}`}
            className="bg-slate-900 border border-white/10 rounded-3xl p-6 sm:p-8 md:p-10 shadow-2xl relative overflow-hidden transition-all duration-300 hover:border-cyan-500/40 text-left"
          >
            {/* Blueprint Grid Watermark Background */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-[radial-gradient(#06b6d4,transparent_70%)] opacity-10 pointer-events-none" />

            {/* Top Bar Badges */}
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6 relative z-10">
              <div className="flex items-center gap-2">
                <span className="font-mono font-extrabold text-xs text-cyan-400 tracking-wider bg-cyan-500/10 px-3.5 py-1 rounded-full border border-cyan-500/20">
                  {svc.number} // WEB ENGINEERING
                </span>
                <span className="font-mono font-bold text-xs text-slate-300 bg-white/5 px-3 py-1 rounded-full border border-white/10">
                  {svc.badge}
                </span>
              </div>

              <div className="flex items-center gap-1.5 text-xs text-slate-400 font-mono">
                <Clock className="w-3.5 h-3.5 text-cyan-400" />
                <span>Turnaround: <strong className="text-white">{svc.turnaround}</strong></span>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative z-10">
              
              {/* LEFT COLUMN: OVERVIEW & SPECS */}
              <div className="lg:col-span-6 space-y-5">
                <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-white tracking-tight leading-snug">
                  {svc.title}
                </h2>
                
                <p className="text-xs sm:text-sm text-cyan-200 font-medium font-sans">
                  {svc.tagline}
                </p>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans">
                  {svc.description}
                </p>

                {/* Tech Stack Badges */}
                <div className="space-y-1.5 pt-1">
                  <span className="text-[11px] font-mono font-bold text-slate-400 uppercase tracking-wider block">
                    Core Technologies & Frameworks:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {svc.techStack.map((tech, tIdx) => (
                      <span key={tIdx} className="px-2.5 py-1 bg-slate-950 border border-white/10 rounded-lg text-xs font-mono text-cyan-300 font-semibold">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Ideal For Box */}
                <div className="p-4 bg-slate-950/80 border border-white/10 rounded-2xl text-xs text-slate-300 font-sans space-y-1.5">
                  <div className="flex items-center gap-1.5 font-bold text-cyan-400">
                    <UserCheck className="w-4 h-4" />
                    <span>Who This Build Is Designed For:</span>
                  </div>
                  <p className="text-slate-400 leading-relaxed">
                    {svc.idealFor}
                  </p>
                </div>

                {/* CTA Buttons */}
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    onClick={() => navigate('/contact')}
                    className="px-5 py-3 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-extrabold text-xs rounded-xl shadow-lg transition-all cursor-pointer flex items-center gap-1.5"
                  >
                    <span>Start This Build</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => navigate('/book-a-call')}
                    className="px-5 py-3 bg-white/10 hover:bg-white/15 text-white font-bold text-xs rounded-xl border border-white/15 transition-all cursor-pointer flex items-center gap-1.5"
                  >
                    <span>Book Discovery Call</span>
                    <PhoneCall className="w-3.5 h-3.5 text-cyan-300" />
                  </button>
                </div>
              </div>

              {/* RIGHT COLUMN: WHAT'S INCLUDED DELIVERABLES BLUEPRINT */}
              <div className="lg:col-span-6 bg-slate-950 border border-white/10 rounded-2xl p-6 space-y-5">
                
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <span className="font-mono font-bold text-xs text-cyan-300 flex items-center gap-1.5 uppercase tracking-wider">
                    <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                    WHAT'S INCLUDED IN THIS BUILD
                  </span>
                  <span className="text-[10px] font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2.5 py-0.5 rounded-full font-bold">
                    Clean Code Standard
                  </span>
                </div>

                <div className="space-y-3 pt-1">
                  {svc.deliverables.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-3 text-xs text-slate-300 leading-relaxed bg-white/5 p-3 rounded-xl border border-white/5 hover:border-cyan-500/30 transition-colors">
                      <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-slate-400">
                  <span>✓ 100% Mobile Responsive</span>
                  <span>✓ Zero Redundant Plugins</span>
                  <span>✓ 95+ PageSpeed Target</span>
                </div>

              </div>

            </div>
          </div>
        ))}
      </section>

      {/* 4. WORKFLOW / OUR COOPERATIVE PROCESS SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        <div className="bg-brand-dark border border-white/10 rounded-3xl p-8 sm:p-12 text-center space-y-10 shadow-2xl relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_right_bottom,#06b6d4,transparent_40%)] opacity-20 pointer-events-none" />
          
          <div className="max-w-2xl mx-auto space-y-3 relative z-10">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-cyan-500/10 border border-cyan-500/20 rounded-full text-xs font-mono font-bold text-cyan-400 tracking-wider uppercase">
              ✦ THE WHIZWAYDIGIT WORKFLOW
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white tracking-tight">
              Our Cooperative Process
            </h2>
            <p className="text-slate-400 text-xs sm:text-sm font-sans leading-relaxed">
              How Samson B coordinates your project from empty Canvas to live, sub-second conversion metrics.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-left relative z-10">
            {[
              {
                num: '01',
                title: 'Interactive Blueprinting',
                desc: 'We host a free consultation call to outline your catalogs, speed parameters, and specific layout demands.'
              },
              {
                num: '02',
                title: 'Figma Component Design',
                desc: 'We design modern bento-grid concepts, typography structures, and sliding modules completely from scratch.'
              },
              {
                num: '03',
                title: 'Sub-Second Code Assembly',
                desc: 'We engineer theme Liquid files or custom React components with zero redundant plugins, keeping things lightning fast.'
              },
              {
                num: '04',
                title: 'Core Validation & Launch',
                desc: 'We execute complete speed, SEO, cross-browser, and responsive tests to secure a 95+ mobile score before final launch.'
              }
            ].map((step, i) => (
              <div
                key={i}
                className="bg-white/5 border border-white/10 p-6 rounded-2xl space-y-4 text-left hover:border-cyan-400 transition-all duration-300"
              >
                <span className="block font-display font-extrabold text-3xl text-cyan-400">
                  {step.num}
                </span>
                <h3 className="font-display font-bold text-base text-white">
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

      {/* 5. EXPLORE OTHER SERVICES & PRICING CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-900 text-white rounded-3xl p-8 sm:p-12 border border-white/10 shadow-2xl relative overflow-hidden">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 text-left max-w-xl">
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-white tracking-tight">
                Explore Optimization & Automation or See Pricing
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 font-sans leading-relaxed">
                Need to fine-tune your speed, boost conversion rates, or automate your workflows? Browse our other service pages or explore transparent packages.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                onClick={() => navigate('/services/optimization')}
                className="px-5 py-3 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs rounded-xl shadow-lg transition-all cursor-pointer flex items-center gap-1"
              >
                <span>02. Optimization Page</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => navigate('/pricing')}
                className="px-5 py-3 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-extrabold text-xs rounded-xl shadow-lg transition-all cursor-pointer flex items-center gap-1"
              >
                <span>View Pricing</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => navigate('/book-a-call')}
                className="px-5 py-3 bg-white/10 hover:bg-white/20 text-white font-bold text-xs rounded-xl border border-white/15 transition-all cursor-pointer flex items-center gap-1.5"
              >
                <span>Book Call</span>
                <PhoneCall className="w-3.5 h-3.5 text-cyan-300" />
              </button>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
