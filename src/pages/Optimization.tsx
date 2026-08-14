import React, { useEffect, useState } from 'react';
import { useRouter } from '../context/RouterContext';
import {
  TrendingUp,
  Zap,
  Search,
  Eye,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  UserCheck,
  PhoneCall,
  Sparkles,
  Layers,
  Activity,
  BarChart3,
  Gauge,
  ShieldCheck,
  ChevronRight,
  Check,
  Cpu,
  Code,
  Sliders,
  MousePointerClick,
  Percent,
  Timer
} from 'lucide-react';

export default function Optimization() {
  const { state, navigate } = useRouter();
  const [selectedMetric, setSelectedMetric] = useState<'speed' | 'cro' | 'seo' | 'ux'>('speed');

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

  const optimizationServices = [
    {
      id: 'o1',
      number: '01',
      slug: 'conversion-rate-optimization',
      title: 'Conversion Rate Optimization (CRO)',
      badge: 'Heatmaps & Friction Removal',
      tagline: 'Scientific user journey analysis, checkout friction removal, and strategic call-to-action engineering to multiply sales from existing traffic.',
      description: 'Acquiring traffic is expensive; wasting it on leaky funnels is fatal. We deploy session recording audits, heatmap diagnostics, form abandonment analysis, and strategic A/B test setups to turn passive visitors into paying customers and booked inquiries without increasing your ad budget.',
      turnaround: '1 to 2 Weeks',
      idealFor: 'E-commerce storefronts and lead generation businesses with existing traffic that want to double or triple their inquiry rates.',
      metricsHighlight: '+35% to +140% Conversion Lift',
      deliverables: [
        'Comprehensive user behavior recording and heatmap diagnostic audit',
        'Identification and elimination of checkout and form abandonment bottlenecks',
        'Strategic call-to-action repositioning and high-impact trust badge placement',
        'A/B testing architecture setup to scientifically validate conversion lift',
        'Detailed conversion strategy roadmap and analytics tracking dashboard',
        'Sticky mobile conversion bar implementation with express checkout'
      ]
    },
    {
      id: 'o2',
      number: '02',
      slug: 'seo-search-optimization',
      title: 'SEO & Search Optimization',
      badge: 'Technical & On-Page Dominance',
      tagline: 'Technical on-page SEO engineering, structured schema data, and crawl optimizations to dominate high-intent organic Google search.',
      description: 'A beautiful website is useless if your prospective clients cannot find it. We implement comprehensive technical on-page SEO, rich JSON-LD schema markup, canonicalization, heading hierarchies, XML sitemaps, and indexing optimizations so search engines rank your business at the top.',
      turnaround: '1 to 2 Weeks',
      idealFor: 'Local businesses, e-commerce stores, and high-ticket service providers seeking consistent, high-intent organic Google leads.',
      metricsHighlight: 'Top 3 Organic Search Target',
      deliverables: [
        'Comprehensive technical SEO audit and crawl error remediation',
        'Structured JSON-LD schema markup (LocalBusiness, Product, FAQ, Organization)',
        'On-page title tag, meta description, image alt text, and heading optimization',
        'Google Search Console verification, XML sitemap generation & indexation',
        'Internal linking architecture and keyword-targeted page structure',
        'Core Web Vitals SEO compliance and mobile-first indexing verification'
      ]
    },
    {
      id: 'o3',
      number: '03',
      slug: 'speed-performance-optimization',
      title: 'Speed & Performance Optimization',
      badge: '95+ Google PageSpeed Guarantee',
      tagline: 'Sub-second page speeds and green 95+ Core Web Vitals to slash bounce rates and supercharge checkout completion.',
      description: 'Every 1-second delay in page load costs up to 20% in lost conversions. We diagnose and eliminate slow render-blocking scripts, uncompressed media, heavy database queries, and redundant code bloat to achieve sub-second speeds and green 90-100 Google Lighthouse scores across desktop and mobile.',
      turnaround: '3 to 5 Days',
      idealFor: 'Slow Shopify, WordPress, or custom sites experiencing high mobile bounce rates or failing Google Core Web Vitals.',
      metricsHighlight: '< 500ms TTFB & 95+ PageSpeed',
      deliverables: [
        'Full page speed overhaul targeting sub-1-second initial rendering',
        'Image and video compression with modern WebP/AVIF format conversions',
        'JavaScript and CSS minification, deferral, and unused code elimination',
        'Server caching configuration, database optimization & CDN route setup',
        '95+ Core Web Vitals pass guarantee across mobile and desktop',
        'Before & After speed benchmark audit report with verified GTmetrix scores'
      ]
    },
    {
      id: 'o4',
      number: '04',
      slug: 'ux-ui-optimization',
      title: 'UX/UI Optimization',
      badge: 'Ergonomics & Visual Polish',
      tagline: 'Intuitive user interface refinement, mobile thumb-zone ergonomics, and cognitive friction reduction.',
      description: 'Exceptional UX is invisible—it guides visitors straight to booking or buying without confusion. We audit and refine visual hierarchy, contrast ratios, mobile touch ergonomics (44px+ touch targets), and menu architectures to make navigating your website effortless.',
      turnaround: '1 to 2 Weeks',
      idealFor: 'Websites with confusing navigation, high exit rates, or cluttered layouts needing professional design elevation.',
      metricsHighlight: 'Sub-2-Click Navigation Flow',
      deliverables: [
        'Nielsen Norman usability heuristics audit and layout refinement',
        'Mobile touch ergonomics overhaul (minimum 44px touch targets)',
        'Typographic scale and high-contrast color scheme harmonization',
        'Streamlined 2-click navigation menu architecture',
        'Interactive form and modal redesign for effortless user completion',
        'Accessibility compliance check (WCAG AA color contrast standards)'
      ]
    }
  ];

  return (
    <div className="space-y-16 py-8 animate-fade-in text-slate-800">
      
      {/* 1. TOP SERVICE CATEGORY SWITCHER BAR */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        <div className="bg-slate-900 border border-white/10 rounded-2xl p-2 sm:p-3 flex flex-col sm:flex-row items-center justify-between gap-3 shadow-xl">
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-slate-400 pl-2">
            <Layers className="w-4 h-4 text-emerald-400" />
            <span className="hidden md:inline">SERVICE CATEGORIES:</span>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0">
            <button
              onClick={() => navigate('/services/website-development')}
              className="flex-1 sm:flex-initial px-4 py-2 bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white font-bold text-xs rounded-xl border border-white/10 transition-all cursor-pointer flex items-center justify-center gap-1.5 shrink-0"
            >
              <Code className="w-3.5 h-3.5 text-cyan-400" />
              <span>01. Website Development</span>
            </button>
            <button
              onClick={() => navigate('/services/optimization')}
              className="flex-1 sm:flex-initial px-4 py-2 bg-emerald-500 text-slate-950 font-extrabold text-xs rounded-xl shadow-md cursor-pointer flex items-center justify-center gap-1.5 shrink-0"
            >
              <Zap className="w-3.5 h-3.5" />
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

      {/* 2. HERO SECTION - PERFORMANCE LAB & DATA AUDIT THEME */}
      <section className="relative overflow-hidden pt-4 pb-8 max-w-5xl mx-auto px-4 text-center">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-emerald-500/10 border border-emerald-500/20 rounded-full text-xs font-mono font-extrabold text-emerald-600 tracking-wider uppercase mb-4">
          <Activity className="w-3.5 h-3.5 text-emerald-500" />
          <span>02 // PERFORMANCE LAB & DATA AUDITS</span>
        </div>
        
        <h1 className="font-display font-extrabold text-4xl sm:text-6xl text-brand-secondary tracking-tight leading-tight">
          Optimization & Speed Lab.
        </h1>
        
        <p className="text-slate-500 font-sans max-w-3xl mx-auto text-sm sm:text-base leading-relaxed mt-4">
          Eliminate high mobile bounce rates, sluggish load times, and checkout abandonment. We scientifically tune your site for sub-second speeds, top organic search visibility, and maximum conversions.
        </p>

        {/* Live Performance Diagnostic Metrics Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-8 max-w-4xl mx-auto text-left">
          <div className="bg-slate-900 border border-emerald-500/30 p-4 rounded-2xl shadow-lg">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono text-slate-400 uppercase">Core Web Vitals</span>
              <Gauge className="w-4 h-4 text-emerald-400" />
            </div>
            <div className="font-display font-extrabold text-2xl sm:text-3xl text-emerald-400 mt-1">98-100</div>
            <span className="text-[11px] text-slate-400 font-sans">Mobile PageSpeed Target</span>
          </div>

          <div className="bg-slate-900 border border-emerald-500/30 p-4 rounded-2xl shadow-lg">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono text-slate-400 uppercase">Conversion Lift</span>
              <Percent className="w-4 h-4 text-emerald-400" />
            </div>
            <div className="font-display font-extrabold text-2xl sm:text-3xl text-emerald-400 mt-1">+140%</div>
            <span className="text-[11px] text-slate-400 font-sans">Average Inquiry Increase</span>
          </div>

          <div className="bg-slate-900 border border-emerald-500/30 p-4 rounded-2xl shadow-lg">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono text-slate-400 uppercase">Server Response</span>
              <Timer className="w-4 h-4 text-emerald-400" />
            </div>
            <div className="font-display font-extrabold text-2xl sm:text-3xl text-emerald-400 mt-1">&lt; 450ms</div>
            <span className="text-[11px] text-slate-400 font-sans">Global TTFB Latency</span>
          </div>

          <div className="bg-slate-900 border border-emerald-500/30 p-4 rounded-2xl shadow-lg">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono text-slate-400 uppercase">SEO Integrity</span>
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
            </div>
            <div className="font-display font-extrabold text-2xl sm:text-3xl text-emerald-400 mt-1">100%</div>
            <span className="text-[11px] text-slate-400 font-sans">Ranking Authority Preserved</span>
          </div>
        </div>

        {/* Quick Service Anchor Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-2 mt-6 pt-4 border-t border-slate-200/60 max-w-3xl mx-auto">
          {optimizationServices.map((svc) => (
            <button
              key={svc.id}
              onClick={() => scrollToService(svc.slug)}
              className="text-xs font-mono font-bold px-3.5 py-1.5 rounded-xl bg-slate-900 text-white hover:bg-emerald-600 transition-colors cursor-pointer flex items-center gap-1.5 shadow-sm"
            >
              <span>#{svc.number} {svc.title}</span>
              <ChevronRight className="w-3 h-3 text-emerald-300" />
            </button>
          ))}
        </div>
      </section>

      {/* 3. OPTIMIZATION DETAILED SERVICE CARDS WITH DATA DIAGNOSTIC GAUGES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {optimizationServices.map((svc) => (
          <div
            key={svc.id}
            id={`service-${svc.slug}`}
            className="bg-slate-900 border border-white/10 rounded-3xl p-6 sm:p-8 md:p-10 shadow-2xl relative overflow-hidden transition-all duration-300 hover:border-emerald-500/40 text-left"
          >
            {/* Emerald Diagnostic Glow Background */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-[radial-gradient(#10b981,transparent_70%)] opacity-10 pointer-events-none" />

            {/* Top Bar Badges */}
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6 relative z-10">
              <div className="flex items-center gap-2">
                <span className="font-mono font-extrabold text-xs text-emerald-400 tracking-wider bg-emerald-500/10 px-3.5 py-1 rounded-full border border-emerald-500/20">
                  {svc.number} // OPTIMIZATION LAB
                </span>
                <span className="font-mono font-bold text-xs text-slate-300 bg-white/5 px-3 py-1 rounded-full border border-white/10">
                  {svc.badge}
                </span>
              </div>

              <div className="flex items-center gap-3">
                <div className="font-mono text-xs text-emerald-300 bg-emerald-950/80 border border-emerald-500/30 px-3 py-1 rounded-xl font-bold">
                  {svc.metricsHighlight}
                </div>
                <div className="hidden sm:flex items-center gap-1.5 text-xs text-slate-400 font-mono">
                  <Clock className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Turnaround: <strong className="text-white">{svc.turnaround}</strong></span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative z-10">
              
              {/* LEFT COLUMN: SPECS & DIAGNOSTICS */}
              <div className="lg:col-span-6 space-y-5">
                <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-white tracking-tight leading-snug">
                  {svc.title}
                </h2>
                
                <p className="text-xs sm:text-sm text-emerald-200 font-medium font-sans">
                  {svc.tagline}
                </p>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans">
                  {svc.description}
                </p>

                {/* Ideal For Box */}
                <div className="p-4 bg-slate-950/80 border border-white/10 rounded-2xl text-xs text-slate-300 font-sans space-y-1.5">
                  <div className="flex items-center gap-1.5 font-bold text-emerald-400">
                    <UserCheck className="w-4 h-4" />
                    <span>Who Needs This Optimization:</span>
                  </div>
                  <p className="text-slate-400 leading-relaxed">
                    {svc.idealFor}
                  </p>
                </div>

                {/* CTA Buttons */}
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    onClick={() => navigate('/contact')}
                    className="px-5 py-3 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-xs rounded-xl shadow-lg transition-all cursor-pointer flex items-center gap-1.5"
                  >
                    <span>Request Optimization Audit</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => navigate('/book-a-call')}
                    className="px-5 py-3 bg-white/10 hover:bg-white/15 text-white font-bold text-xs rounded-xl border border-white/15 transition-all cursor-pointer flex items-center gap-1.5"
                  >
                    <span>Book Diagnostic Call</span>
                    <PhoneCall className="w-3.5 h-3.5 text-emerald-300" />
                  </button>
                </div>
              </div>

              {/* RIGHT COLUMN: DELIVERABLES & METRICS CHECKLIST */}
              <div className="lg:col-span-6 bg-slate-950 border border-white/10 rounded-2xl p-6 space-y-5">
                
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <span className="font-mono font-bold text-xs text-emerald-300 flex items-center gap-1.5 uppercase tracking-wider">
                    <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                    DELIVERABLES & GUARANTEES
                  </span>
                  <span className="text-[10px] font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2.5 py-0.5 rounded-full font-bold">
                    Measurable ROI
                  </span>
                </div>

                <div className="space-y-3 pt-1">
                  {svc.deliverables.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-3 text-xs text-slate-300 leading-relaxed bg-white/5 p-3 rounded-xl border border-white/5 hover:border-emerald-500/30 transition-colors">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-slate-400">
                  <span>✓ 100% Data-Driven</span>
                  <span>✓ Full Analytics Verification</span>
                  <span>✓ Zero Downtime</span>
                </div>

              </div>

            </div>
          </div>
        ))}
      </section>

      {/* 4. WORKFLOW / OUR COOPERATIVE PROCESS SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        <div className="bg-brand-dark border border-white/10 rounded-3xl p-8 sm:p-12 text-center space-y-10 shadow-2xl relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_right_bottom,#10b981,transparent_40%)] opacity-20 pointer-events-none" />
          
          <div className="max-w-2xl mx-auto space-y-3 relative z-10">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded-full text-xs font-mono font-bold text-emerald-400 tracking-wider uppercase">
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
                className="bg-white/5 border border-white/10 p-6 rounded-2xl space-y-4 text-left hover:border-emerald-400 transition-all duration-300"
              >
                <span className="block font-display font-extrabold text-3xl text-emerald-400">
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
                Explore Website Development or Automation
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 font-sans leading-relaxed">
                Building a new storefront or automating your 24/7 client operations? Switch between our specialized service hubs or explore pricing.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                onClick={() => navigate('/services/website-development')}
                className="px-5 py-3 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs rounded-xl shadow-lg transition-all cursor-pointer flex items-center gap-1"
              >
                <span>01. Web Development</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => navigate('/services/automation')}
                className="px-5 py-3 bg-indigo-500 hover:bg-indigo-400 text-white font-bold text-xs rounded-xl shadow-lg transition-all cursor-pointer flex items-center gap-1"
              >
                <span>03. Automation Page</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => navigate('/pricing')}
                className="px-5 py-3 bg-white/10 hover:bg-white/20 text-white font-bold text-xs rounded-xl border border-white/15 transition-all cursor-pointer flex items-center gap-1.5"
              >
                <span>See Pricing</span>
                <ArrowRight className="w-4 h-4 text-emerald-300" />
              </button>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
