import React, { useEffect, useState } from 'react';
import { useRouter } from '../context/RouterContext';
import {
  Cpu,
  Bot,
  Zap,
  ShoppingBag,
  Mail,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  UserCheck,
  PhoneCall,
  Sparkles,
  Layers,
  Network,
  Workflow,
  ShieldCheck,
  ChevronRight,
  Check,
  Code,
  MessageSquare,
  Repeat,
  Share2,
  Database,
  Send,
  Boxes
} from 'lucide-react';

export default function Automation() {
  const { state, navigate } = useRouter();
  const [activeWorkflow, setActiveWorkflow] = useState<'ai' | 'ecommerce' | 'marketing'>('ai');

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

  const automationServices = [
    {
      id: 'a1',
      number: '01',
      slug: 'ai-business-automation',
      title: 'AI & Business Automation',
      badge: 'Custom AI Chatbots & CRM Routing',
      tagline: 'Custom 24/7 AI chatbots, autonomous lead qualification, and zero-manual-entry CRM workflows.',
      description: 'Eliminate repetitive manual tasks. We engineer custom AI agents trained strictly on your company documentation and product catalogs to provide 24/7 instant client support, alongside automated lead qualification pipelines that instantly route high-value prospects to your CRM, WhatsApp, and calendar.',
      turnaround: '1 to 2 Weeks',
      idealFor: 'Busy business owners, agencies, and consultancies wanting 24/7 instant client capture and zero manual administrative data entry.',
      workflowPill: 'Trigger: New Lead ➔ AI Qualification ➔ WhatsApp Ping + CRM Sync',
      deliverables: [
        'Custom 24/7 AI chatbot trained exclusively on your business FAQs & offerings',
        'Instant WhatsApp & email lead notification webhooks with conversation summaries',
        'Automated CRM sync (HubSpot, Google Sheets, Notion, Airtable)',
        'Multi-step qualification logic routing high-value prospects immediately',
        'Full system documentation and staff walkthrough training',
        'Live testing and conversational safety guardrail verification'
      ]
    },
    {
      id: 'a2',
      number: '02',
      slug: 'ecommerce-automation',
      title: 'E-commerce Automation',
      badge: 'Inventory, Reviews & Retention',
      tagline: 'Automate post-purchase fulfillment updates, photo review requests, stock threshold alerts, and customer retention triggers.',
      description: 'Scale your online store on autopilot. We implement automated post-purchase tracking updates, back-in-stock alerts, multi-channel inventory synchronization, automated verified photo review requests, and personalized repeat-purchase replenishment sequences.',
      turnaround: '1 to 2 Weeks',
      idealFor: 'Shopify and WooCommerce merchants wanting hands-off operations and higher customer lifetime value (LTV).',
      workflowPill: 'Trigger: Order Delivered ➔ Review Sequence ➔ VIP Segment + Retention Offer',
      deliverables: [
        'Automated order tracking updates and shipment notification flows',
        'Automated post-purchase review collection sequences (Judge.me, Yotpo, Loox)',
        'Inventory low-stock alerts and back-in-stock subscriber notifications',
        'VIP customer segmentation and automated repeat-purchase triggers',
        'Multi-channel inventory and order fulfillment synchronization',
        'Abandoned checkout SMS and WhatsApp dynamic discount recovery'
      ]
    },
    {
      id: 'a3',
      number: '03',
      slug: 'marketing-automation',
      title: 'Marketing Automation',
      badge: 'Klaviyo & SMS Revenue Funnels',
      tagline: 'High-converting email sequences, welcome nurturing funnels, and browse-abandonment flows generating revenue 24/7.',
      description: 'Turn cold subscribers into loyal, repeat customers automatically. We design, write, and configure high-converting Klaviyo and Mailchimp automated flows—including multi-step abandoned cart recovery, 4-part welcome nurturing series, and VIP win-back campaigns.',
      turnaround: '1 to 2 Weeks',
      idealFor: 'Brands and service providers looking to generate predictable revenue from automated email and SMS funnels.',
      workflowPill: 'Trigger: Cart Abandoned ➔ 3-Step Email Recovery ➔ +18-25% Revenue Recovered',
      deliverables: [
        '3-part abandoned cart recovery flow reclaiming 15-25% of lost revenue',
        'Strategic 4-part welcome nurturing sequence for new newsletter subscribers',
        'Custom-designed mobile-responsive email templates in Figma',
        'Klaviyo or Mailchimp conditional split logic, tags, and audience segmentation',
        'SPF/DKIM/DMARC deliverability authentication for 99%+ primary inbox rates',
        'Customer win-back & post-purchase cross-sell automated campaigns'
      ]
    }
  ];

  return (
    <div className="space-y-16 py-8 animate-fade-in text-slate-800">
      
      {/* 1. TOP SERVICE CATEGORY SWITCHER BAR */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        <div className="bg-slate-900 border border-white/10 rounded-2xl p-2 sm:p-3 flex flex-col sm:flex-row items-center justify-between gap-3 shadow-xl">
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-slate-400 pl-2">
            <Layers className="w-4 h-4 text-indigo-400" />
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
              className="flex-1 sm:flex-initial px-4 py-2 bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white font-bold text-xs rounded-xl border border-white/10 transition-all cursor-pointer flex items-center justify-center gap-1.5 shrink-0"
            >
              <Zap className="w-3.5 h-3.5 text-emerald-400" />
              <span>02. Optimization</span>
            </button>
            <button
              onClick={() => navigate('/services/automation')}
              className="flex-1 sm:flex-initial px-4 py-2 bg-indigo-500 text-white font-extrabold text-xs rounded-xl shadow-md cursor-pointer flex items-center justify-center gap-1.5 shrink-0"
            >
              <Cpu className="w-3.5 h-3.5" />
              <span>03. Automation</span>
            </button>
          </div>
        </div>
      </div>

      {/* 2. HERO SECTION - CYBERNETIC WORKFLOW & AI THEME */}
      <section className="relative overflow-hidden pt-4 pb-8 max-w-5xl mx-auto px-4 text-center">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-indigo-500/10 border border-indigo-500/20 rounded-full text-xs font-mono font-extrabold text-indigo-500 tracking-wider uppercase mb-4">
          <Workflow className="w-3.5 h-3.5 text-indigo-400" />
          <span>03 // AUTONOMOUS AI & OPERATIONS</span>
        </div>
        
        <h1 className="font-display font-extrabold text-4xl sm:text-6xl text-brand-secondary tracking-tight leading-tight">
          AI & Business Automation.
        </h1>
        
        <p className="text-slate-500 font-sans max-w-3xl mx-auto text-sm sm:text-base leading-relaxed mt-4">
          Free your business from manual repetition. We engineer 24/7 custom AI customer support agents, instant multi-channel CRM lead routing, and high-converting marketing funnels that run on autopilot.
        </p>

        {/* Integration Ecosystem Badges */}
        <div className="flex flex-wrap items-center justify-center gap-2 mt-6 max-w-4xl mx-auto">
          {['OpenAI & Custom AI Agents', 'Make / Integromat', 'Zapier', 'Klaviyo & Mailchimp', 'WhatsApp Business API', 'Shopify Flow', 'HubSpot & Airtable'].map((tool, idx) => (
            <span
              key={idx}
              className="px-3 py-1 bg-slate-100 border border-slate-200/80 rounded-lg text-xs font-mono font-bold text-slate-700 flex items-center gap-1.5 shadow-2xs"
            >
              <Check className="w-3 h-3 text-indigo-500" />
              {tool}
            </span>
          ))}
        </div>

        {/* Quick Service Anchor Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-2 mt-6 pt-4 border-t border-slate-200/60 max-w-3xl mx-auto">
          {automationServices.map((svc) => (
            <button
              key={svc.id}
              onClick={() => scrollToService(svc.slug)}
              className="text-xs font-mono font-bold px-3.5 py-1.5 rounded-xl bg-slate-900 text-white hover:bg-indigo-600 transition-colors cursor-pointer flex items-center gap-1.5 shadow-sm"
            >
              <span>#{svc.number} {svc.title}</span>
              <ChevronRight className="w-3 h-3 text-indigo-300" />
            </button>
          ))}
        </div>
      </section>

      {/* 3. AUTOMATION DETAILED SERVICE CARDS WITH INTERACTIVE NODE PIPELINES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {automationServices.map((svc) => (
          <div
            key={svc.id}
            id={`service-${svc.slug}`}
            className="bg-slate-900 border border-white/10 rounded-3xl p-6 sm:p-8 md:p-10 shadow-2xl relative overflow-hidden transition-all duration-300 hover:border-indigo-500/40 text-left"
          >
            {/* Cyber Purple Watermark Glow */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-[radial-gradient(#6366f1,transparent_70%)] opacity-10 pointer-events-none" />

            {/* Top Bar Badges */}
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6 relative z-10">
              <div className="flex items-center gap-2">
                <span className="font-mono font-extrabold text-xs text-indigo-400 tracking-wider bg-indigo-500/10 px-3.5 py-1 rounded-full border border-indigo-500/20">
                  {svc.number} // AUTOMATION ENGINE
                </span>
                <span className="font-mono font-bold text-xs text-slate-300 bg-white/5 px-3 py-1 rounded-full border border-white/10">
                  {svc.badge}
                </span>
              </div>

              <div className="flex items-center gap-1.5 text-xs text-slate-400 font-mono">
                <Clock className="w-3.5 h-3.5 text-indigo-400" />
                <span>Turnaround: <strong className="text-white">{svc.turnaround}</strong></span>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative z-10">
              
              {/* LEFT COLUMN: DESCRIPTION & PIPELINE */}
              <div className="lg:col-span-6 space-y-5">
                <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-white tracking-tight leading-snug">
                  {svc.title}
                </h2>
                
                <p className="text-xs sm:text-sm text-indigo-200 font-medium font-sans">
                  {svc.tagline}
                </p>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans">
                  {svc.description}
                </p>

                {/* Workflow Architecture Pill */}
                <div className="p-3 bg-indigo-950/70 border border-indigo-500/30 rounded-xl text-xs font-mono text-indigo-300 flex items-center gap-2">
                  <Repeat className="w-4 h-4 text-indigo-400 shrink-0" />
                  <span className="leading-tight">{svc.workflowPill}</span>
                </div>

                {/* Ideal For Box */}
                <div className="p-4 bg-slate-950/80 border border-white/10 rounded-2xl text-xs text-slate-300 font-sans space-y-1.5">
                  <div className="flex items-center gap-1.5 font-bold text-indigo-400">
                    <UserCheck className="w-4 h-4" />
                    <span>Who This Automation Helps Most:</span>
                  </div>
                  <p className="text-slate-400 leading-relaxed">
                    {svc.idealFor}
                  </p>
                </div>

                {/* CTA Buttons */}
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    onClick={() => navigate('/contact')}
                    className="px-5 py-3 bg-indigo-500 hover:bg-indigo-400 text-white font-extrabold text-xs rounded-xl shadow-lg transition-all cursor-pointer flex items-center gap-1.5"
                  >
                    <span>Deploy This Automation</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => navigate('/book-a-call')}
                    className="px-5 py-3 bg-white/10 hover:bg-white/15 text-white font-bold text-xs rounded-xl border border-white/15 transition-all cursor-pointer flex items-center gap-1.5"
                  >
                    <span>Book Strategy Call</span>
                    <PhoneCall className="w-3.5 h-3.5 text-indigo-300" />
                  </button>
                </div>
              </div>

              {/* RIGHT COLUMN: DELIVERABLES PIPELINE BOX */}
              <div className="lg:col-span-6 bg-slate-950 border border-white/10 rounded-2xl p-6 space-y-5">
                
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <span className="font-mono font-bold text-xs text-indigo-300 flex items-center gap-1.5 uppercase tracking-wider">
                    <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
                    AUTOMATION DELIVERABLES
                  </span>
                  <span className="text-[10px] font-mono bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 px-2.5 py-0.5 rounded-full font-bold">
                    24/7 Autopilot
                  </span>
                </div>

                <div className="space-y-3 pt-1">
                  {svc.deliverables.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-3 text-xs text-slate-300 leading-relaxed bg-white/5 p-3 rounded-xl border border-white/5 hover:border-indigo-500/30 transition-colors">
                      <CheckCircle2 className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-slate-400">
                  <span>✓ 100% Autonomous</span>
                  <span>✓ Error Handling & Alerts</span>
                  <span>✓ Staff Training Included</span>
                </div>

              </div>

            </div>
          </div>
        ))}
      </section>

      {/* 4. WORKFLOW / OUR COOPERATIVE PROCESS SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        <div className="bg-brand-dark border border-white/10 rounded-3xl p-8 sm:p-12 text-center space-y-10 shadow-2xl relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_right_bottom,#6366f1,transparent_40%)] opacity-20 pointer-events-none" />
          
          <div className="max-w-2xl mx-auto space-y-3 relative z-10">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-indigo-500/10 border border-indigo-500/20 rounded-full text-xs font-mono font-bold text-indigo-400 tracking-wider uppercase">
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
                className="bg-white/5 border border-white/10 p-6 rounded-2xl space-y-4 text-left hover:border-indigo-400 transition-all duration-300"
              >
                <span className="block font-display font-extrabold text-3xl text-indigo-400">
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
                Explore Website Development or Optimization
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 font-sans leading-relaxed">
                Ready to engineer a new high-speed website or fine-tune your Core Web Vitals? Browse our other service pages or explore transparent packages.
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
                onClick={() => navigate('/services/optimization')}
                className="px-5 py-3 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs rounded-xl shadow-lg transition-all cursor-pointer flex items-center gap-1"
              >
                <span>02. Optimization Page</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => navigate('/pricing')}
                className="px-5 py-3 bg-white/10 hover:bg-white/20 text-white font-bold text-xs rounded-xl border border-white/15 transition-all cursor-pointer flex items-center gap-1.5"
              >
                <span>See Pricing</span>
                <ArrowRight className="w-4 h-4 text-indigo-300" />
              </button>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
