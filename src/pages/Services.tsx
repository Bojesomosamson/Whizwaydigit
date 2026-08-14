import React from 'react';
import { useRouter } from '../context/RouterContext';
import {
  Code,
  Zap,
  Cpu,
  ArrowRight,
  Sparkles,
  Layers,
  Laptop,
  ShoppingBag,
  TrendingUp,
  Search,
  Bot,
  Mail,
  CheckCircle2,
  PhoneCall,
  Clock,
  ExternalLink
} from 'lucide-react';

export default function Services() {
  const { navigate } = useRouter();

  const serviceCategories = [
    {
      id: 'website-development',
      number: '01',
      title: 'Website Development',
      badge: 'Shopify 2.0, WordPress & React',
      path: '/services/website-development',
      themeColor: 'cyan',
      icon: <Code className="w-7 h-7 text-cyan-400" />,
      accentBg: 'bg-cyan-500/10 border-cyan-500/30 text-cyan-400',
      buttonBg: 'bg-cyan-500 hover:bg-cyan-400 text-slate-950',
      tagline: 'Custom digital storefronts, WordPress platforms, and high-converting landing pages.',
      description: 'Bespoke web architectures engineered from scratch with clean code, sub-second load speeds, frictionless checkout, and effortless client content management.',
      servicesCount: '4 Specialized Services',
      turnaround: '3 Days to 4 Weeks',
      services: [
        'E-commerce Website Development (Shopify 2.0 & WooCommerce)',
        'Custom Website Development (WordPress & Modern Code)',
        'Website Redesign & Development (With 301 SEO Safeguards)',
        'Landing Page Development (High-Converting Ad Funnels)'
      ]
    },
    {
      id: 'optimization',
      number: '02',
      title: 'Optimization & Speed Lab',
      badge: '95+ PageSpeed & Scientific CRO',
      path: '/services/optimization',
      themeColor: 'emerald',
      icon: <Zap className="w-7 h-7 text-emerald-400" />,
      accentBg: 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400',
      buttonBg: 'bg-emerald-500 hover:bg-emerald-400 text-slate-950',
      tagline: 'Data-driven audits, speed overhauls, and user experience enhancements.',
      description: 'Scientific user journey analysis, checkout friction removal, sub-second speed tuning, and on-page technical SEO to extract maximum revenue from your existing traffic.',
      servicesCount: '4 Specialized Services',
      turnaround: '3 Days to 2 Weeks',
      services: [
        'Conversion Rate Optimization (CRO & Heatmap Diagnostics)',
        'SEO & Search Optimization (Schema Markup & Crawl Fixes)',
        'Speed & Performance Optimization (95+ Core Web Vitals Pass)',
        'UX/UI Optimization (Mobile Touch Ergonomics & Heuristics)'
      ]
    },
    {
      id: 'automation',
      number: '03',
      title: 'AI & Business Automation',
      badge: '24/7 AI Bots & Workflow Pipelines',
      path: '/services/automation',
      themeColor: 'indigo',
      icon: <Cpu className="w-7 h-7 text-indigo-400" />,
      accentBg: 'bg-indigo-500/10 border-indigo-500/30 text-indigo-400',
      buttonBg: 'bg-indigo-500 hover:bg-indigo-400 text-white',
      tagline: 'Autonomous AI agents, multi-channel CRM routing, and marketing funnels.',
      description: 'Eliminate repetitive manual tasks. We deploy custom AI customer support agents, automated CRM lead routing, and high-converting marketing funnels that run on autopilot.',
      servicesCount: '3 Specialized Services',
      turnaround: '1 to 2 Weeks',
      services: [
        'AI & Business Automation (Custom 24/7 AI Chatbots & CRM)',
        'E-commerce Automation (Order Tracking, Reviews & Retention)',
        'Marketing Automation (Klaviyo Flows & Revenue Funnels)'
      ]
    }
  ];

  return (
    <div className="space-y-16 py-10 animate-fade-in text-slate-800">
      
      {/* 1. HERO HEADER */}
      <section className="relative overflow-hidden pt-4 pb-4 max-w-5xl mx-auto px-4 text-center">
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1 bg-cyan-500/10 border border-cyan-500/20 rounded-full text-xs font-mono font-extrabold text-cyan-500 tracking-widest uppercase">
          ✦ SPECIALIZED DIGITAL HUBS
        </span>
        
        <h1 className="font-display font-extrabold text-4xl sm:text-6xl text-brand-secondary tracking-tight mt-4 leading-tight">
          Select Your Service Category.
        </h1>
        
        <p className="text-slate-500 font-sans max-w-3xl mx-auto text-sm sm:text-base leading-relaxed mt-4">
          To provide the clearest experience, our 11 core digital services are organized into 3 dedicated, tailored hubs: Website Development, Optimization, and Automation.
        </p>
      </section>

      {/* 2. THE 3 INTERACTIVE CATEGORY CARDS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {serviceCategories.map((cat) => (
            <div
              key={cat.id}
              className="bg-slate-900 border border-white/10 rounded-3xl p-7 sm:p-8 flex flex-col justify-between shadow-2xl relative overflow-hidden transition-all duration-300 hover:scale-[1.02] hover:border-white/20 text-left group"
            >
              {/* Top Bar */}
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className={`w-14 h-14 rounded-2xl ${cat.accentBg} flex items-center justify-center shadow-lg border`}>
                    {cat.icon}
                  </div>
                  <span className="font-mono font-extrabold text-xs text-slate-400 bg-white/5 border border-white/10 px-3 py-1 rounded-full">
                    DIV // {cat.number}
                  </span>
                </div>

                <div className="space-y-2">
                  <span className={`inline-block font-mono text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${cat.accentBg}`}>
                    {cat.badge}
                  </span>
                  <h2 className="font-display font-extrabold text-2xl text-white tracking-tight group-hover:text-white">
                    {cat.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-300 font-sans leading-relaxed">
                    {cat.description}
                  </p>
                </div>

                {/* Sub-services List */}
                <div className="bg-slate-950/80 border border-white/10 rounded-2xl p-4 space-y-2.5">
                  <div className="flex items-center justify-between text-[11px] font-mono font-bold text-slate-400 border-b border-white/10 pb-2">
                    <span>INCLUDED SERVICES:</span>
                    <span className="text-slate-300">{cat.servicesCount}</span>
                  </div>
                  <div className="space-y-2 pt-1">
                    {cat.services.map((item, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs text-slate-300 leading-snug">
                        <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Turnaround Pill */}
                <div className="flex items-center gap-2 text-xs text-slate-400 font-mono">
                  <Clock className="w-3.5 h-3.5 text-slate-400" />
                  <span>Turnaround: <strong className="text-slate-200">{cat.turnaround}</strong></span>
                </div>
              </div>

              {/* Bottom Action Button */}
              <div className="pt-6 mt-6 border-t border-white/10">
                <button
                  onClick={() => navigate(cat.path)}
                  className={`w-full py-3.5 px-5 ${cat.buttonBg} font-extrabold text-xs rounded-xl shadow-lg transition-all cursor-pointer flex items-center justify-center gap-2`}
                >
                  <span>Open {cat.title} Page</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

            </div>
          ))}
        </div>
      </section>

      {/* 3. WORKFLOW / OUR COOPERATIVE PROCESS SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        <div className="bg-brand-dark border border-white/10 rounded-3xl p-8 sm:p-12 text-center space-y-10 shadow-2xl relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_right_bottom,#2563EB,transparent_40%)] opacity-20 pointer-events-none" />
          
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
                className="bg-white/5 border border-white/10 p-6 rounded-2xl space-y-4 text-left hover:border-brand-primary transition-all duration-300"
              >
                <span className="block font-display font-extrabold text-3xl text-brand-primary">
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

      {/* 4. READY TO DISCUSS PRICING OPTIONS CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-900 text-white rounded-3xl p-8 sm:p-12 border border-white/10 shadow-2xl relative overflow-hidden">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 text-left max-w-xl">
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-white tracking-tight">
                Ready to discuss pricing options?
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 font-sans leading-relaxed">
                Explore transparent packages or book a direct discovery consultation on Calendly.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                onClick={() => navigate('/pricing')}
                className="px-6 py-3.5 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-extrabold text-xs rounded-xl shadow-lg transition-all cursor-pointer flex items-center gap-1"
              >
                <span>See Transparent Pricing</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => navigate('/book-a-call')}
                className="px-6 py-3.5 bg-white/10 hover:bg-white/20 text-white font-bold text-xs rounded-xl border border-white/15 transition-all cursor-pointer flex items-center gap-1.5"
              >
                <span>Book Call on Calendly</span>
                <PhoneCall className="w-3.5 h-3.5 text-cyan-300" />
              </button>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
