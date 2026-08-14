import React, { useState } from 'react';
import { useRouter } from '../context/RouterContext';
import { 
  Sparkles, 
  ArrowRight, 
  CheckCircle2, 
  HelpCircle, 
  ChevronDown, 
  Calculator, 
  Calendar, 
  Check, 
  ShieldCheck,
  Zap,
  Globe,
  Layers,
  PhoneCall
} from 'lucide-react';

export default function Pricing() {
  const { navigate } = useRouter();

  // Selected tier for interactive project estimator
  const [selectedBaseTier, setSelectedBaseTier] = useState<'starter' | 'growth' | 'custom'>('growth');
  
  // Selected add-ons for interactive project estimator
  const [selectedAddons, setSelectedAddons] = useState<string[]>(['speed']);

  // FAQ open accordion state
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const baseTierPrices = {
    starter: 699,
    growth: 1999,
    custom: 0 // Indicates custom quotation
  };

  const addonsList = [
    { id: 'maintenance', name: 'Monthly Care & Maintenance Plan', price: 149, unit: '/mo', desc: 'Plugin updates, daily backups, uptime checks & priority support.' },
    { id: 'copywriting', name: 'Conversion Copywriting', price: 450, unit: 'one-time', desc: 'Persuasive headlines, product copy & call-to-actions.' },
    { id: 'branding', name: 'Logo & Brand Visual Refresh', price: 350, unit: 'one-time', desc: 'Color palettes, font pairings, logo vector files & style guide.' },
    { id: 'revision', name: 'Extra Design Revision Round', price: 200, unit: 'one-time', desc: 'Additional structured feedback round for design refinement.' },
    { id: 'speed', name: 'Speed & Core Web Vitals Guarantee', price: 290, unit: 'one-time', desc: 'Sub-400ms loading speed and 95+ Mobile Lighthouse score.' },
  ];

  const toggleAddon = (id: string) => {
    if (selectedAddons.includes(id)) {
      setSelectedAddons(selectedAddons.filter((item) => item !== id));
    } else {
      setSelectedAddons([...selectedAddons, id]);
    }
  };

  // Calculate estimated total
  const baseCost = baseTierPrices[selectedBaseTier];
  const addonsCost = selectedAddons.reduce((sum, addonId) => {
    const item = addonsList.find((a) => a.id === addonId);
    return sum + (item ? item.price : 0);
  }, 0);

  const totalEstimate = baseCost + addonsCost;

  const faqs = [
    {
      q: 'Do you charge any hidden fees or extra monthly charges?',
      a: 'Zero hidden fees. All quotes provided by Samson B (WhizwayDigit) are fixed and upfront. The amount agreed upon during consultation is the exact total you pay.'
    },
    {
      q: 'How does payment work?',
      a: 'We typically split projects into 2 milestones: a 50% deposit to initiate design and architectural strategy, and the final 50% balance upon successful review and live launch walkthrough.'
    },
    {
      q: 'What platform will my website be built on?',
      a: 'We build on WordPress/Elementor, Shopify Liquid, Squarespace, or custom React/Next.js code depending on your business goals and technical requirements.'
    },
    {
      q: 'How long does a website build take?',
      a: 'Starter Sites take 5–7 business days, Growth Sites take 10–14 business days, and Custom Enterprise projects take 2–4 weeks.'
    },
    {
      q: 'Do you provide training after launch?',
      a: 'Yes! Every project includes a personalized video walkthrough recording showing you and your team how to update content, products, and manage inquiries easily.'
    }
  ];

  return (
    <div className="space-y-20 py-12 animate-fade-in text-slate-800 text-left relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* 1. HEADER SECTION */}
      <section className="text-center max-w-3xl mx-auto space-y-4 pt-4">
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1 bg-brand-primary/10 border border-brand-primary/20 rounded-full text-xs font-mono font-extrabold text-brand-primary tracking-widest uppercase">
          INVESTMENT & PACKAGES
        </span>
        <h1 className="font-display font-extrabold text-4xl sm:text-5xl text-brand-secondary tracking-tight">
          Transparent Pricing.
        </h1>
        <p className="text-slate-500 font-sans text-sm sm:text-base leading-relaxed">
          Every project with Samson B (WhizwayDigit) begins with a free consultation call to confirm scope and goals. Zero hidden fees, no unexpected upsells — just clear deliverables and fixed investment options.
        </p>
      </section>

      {/* 2. THREE MAIN PRICING CARDS */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
        
        {/* Tier 1: Starter Site */}
        <div className="bg-white rounded-3xl border border-slate-200 p-8 flex flex-col justify-between shadow-sm hover:shadow-xl transition-all duration-300 relative">
          <div className="space-y-6">
            <div>
              <span className="text-xs font-bold text-slate-400 uppercase font-mono tracking-wider">ENTRY TIER</span>
              <h3 className="font-display font-extrabold text-2xl text-brand-secondary mt-1">Starter Site</h3>
              <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                Perfect for single-page sites or small brochure websites on Squarespace or WordPress.
              </p>
            </div>

            <div className="py-4 border-y border-slate-100 flex items-baseline gap-2">
              <span className="font-display font-extrabold text-4xl text-brand-secondary">$699</span>
              <span className="text-xs font-mono font-bold text-slate-400">/ FIXED TOTAL</span>
            </div>

            <div className="space-y-3">
              <span className="text-[11px] font-bold text-slate-900 uppercase tracking-wider block font-mono">WHAT'S INCLUDED:</span>
              <ul className="space-y-2.5 text-xs text-slate-600">
                {[
                  'Up to 5 custom pages',
                  'Mobile-responsive design system',
                  'Basic on-page SEO & meta tags',
                  'Contact form & booking link integration',
                  '1 round of design revisions',
                  'Launch support & platform walkthrough'
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="pt-8 mt-6 border-t border-slate-100">
            <button
              onClick={() => navigate('/contact')}
              className="w-full py-3.5 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md"
            >
              <span>Get Started</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Tier 2: Growth Site (POPULAR CHOICE) */}
        <div className="bg-slate-900 text-white rounded-3xl border-2 border-brand-primary p-8 flex flex-col justify-between shadow-2xl relative scale-[1.02] z-10">
          
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-brand-primary to-brand-accent text-white text-[10px] font-mono font-extrabold uppercase tracking-widest rounded-full shadow-lg flex items-center gap-1.5">
            <Sparkles className="w-3 h-3 text-amber-300 fill-amber-300" />
            <span>MOST POPULAR CHOICE</span>
          </div>

          <div className="space-y-6 pt-2">
            <div>
              <span className="text-xs font-bold text-cyan-400 uppercase font-mono tracking-wider">FULL STORE / BUSINESS</span>
              <h3 className="font-display font-extrabold text-2xl text-white mt-1">Growth Site</h3>
              <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                Full custom WordPress/Elementor or Shopify build for established brands seeking maximum conversions.
              </p>
            </div>

            <div className="py-4 border-y border-white/10 flex items-baseline gap-2">
              <span className="font-display font-extrabold text-4xl text-white">$1,999</span>
              <span className="text-xs font-mono font-bold text-cyan-300">/ FIXED TOTAL</span>
            </div>

            <div className="space-y-3">
              <span className="text-[11px] font-bold text-cyan-400 uppercase tracking-wider block font-mono">WHAT'S INCLUDED:</span>
              <ul className="space-y-2.5 text-xs text-slate-200">
                {[
                  'Up to 10 bespoke custom pages',
                  '100% custom design (zero template feel)',
                  'Advanced PageSpeed & Core Web Vitals tuning',
                  'Lead capture forms & CRM integrations',
                  '2 rounds of design revisions',
                  '30-day post-launch care & guarantee',
                  'Video training library for your team'
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="pt-8 mt-6 border-t border-white/10">
            <button
              onClick={() => navigate('/contact')}
              className="w-full py-3.5 bg-gradient-to-r from-brand-primary to-brand-accent hover:opacity-95 text-white font-extrabold text-xs rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer shadow-[0_0_25px_rgba(13,110,253,0.4)]"
            >
              <span>Get Started</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Tier 3: Custom / Enterprise */}
        <div className="bg-white rounded-3xl border border-slate-200 p-8 flex flex-col justify-between shadow-sm hover:shadow-xl transition-all duration-300 relative">
          <div className="space-y-6">
            <div>
              <span className="text-xs font-bold text-slate-400 uppercase font-mono tracking-wider">ENTERPRISE SCOPE</span>
              <h3 className="font-display font-extrabold text-2xl text-brand-secondary mt-1">Custom / Enterprise</h3>
              <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                For larger websites, e-commerce, multi-location clinics, or AI-to-live conversion projects.
              </p>
            </div>

            <div className="py-4 border-y border-slate-100 flex items-baseline gap-2">
              <span className="font-display font-extrabold text-3xl sm:text-4xl text-brand-secondary">Let's Talk</span>
              <span className="text-xs font-mono font-bold text-slate-400">/ CUSTOM QUOTE</span>
            </div>

            <div className="space-y-3">
              <span className="text-[11px] font-bold text-slate-900 uppercase tracking-wider block font-mono">WHAT'S INCLUDED:</span>
              <ul className="space-y-2.5 text-xs text-slate-600">
                {[
                  'Unlimited pages & complex directory structures',
                  'Pixel-perfect Figma / AI design conversion',
                  'Custom e-commerce & API integrations',
                  'Priority turnaround & dedicated manager',
                  'Ongoing care plan & SLA options',
                  'Unlimited revision rounds during build phase'
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="pt-8 mt-6 border-t border-slate-100">
            <button
              onClick={() => navigate('/book-a-call')}
              className="w-full py-3.5 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md"
            >
              <span>Book a Call</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

      </section>

      {/* 3. INTERACTIVE PROJECT ESTIMATOR */}
      <section className="bg-slate-900 text-white rounded-3xl p-8 sm:p-12 border border-white/10 shadow-2xl space-y-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-primary/10 rounded-full filter blur-[100px] pointer-events-none" />

        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-2 text-cyan-400 text-xs font-mono font-bold uppercase tracking-widest">
            <Calculator className="w-4 h-4" />
            <span>INTERACTIVE ESTIMATOR</span>
          </div>
          <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-white">
            Calculate Your Custom Project Investment
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans">
            Select your base platform requirement and toggle optional add-ons to see a clear, instant price estimate before booking a call.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Controls: Select Tier & Add-ons */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Step 1: Base Tier */}
            <div className="space-y-3">
              <label className="text-xs font-bold text-slate-300 font-mono uppercase tracking-wider block">
                STEP 1: SELECT YOUR BASE PACKAGE
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  { id: 'starter', name: 'Starter Site', price: '$699' },
                  { id: 'growth', name: 'Growth Site', price: '$1,999' },
                  { id: 'custom', name: 'Custom Enterprise', price: 'Let\'s Talk' }
                ].map((tier) => (
                  <button
                    key={tier.id}
                    onClick={() => setSelectedBaseTier(tier.id as any)}
                    className={`p-4 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between gap-2 ${
                      selectedBaseTier === tier.id
                        ? 'bg-brand-primary/20 border-brand-primary text-white ring-2 ring-brand-primary/40'
                        : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
                    }`}
                  >
                    <span className="text-xs font-bold font-display">{tier.name}</span>
                    <span className="text-lg font-black font-display text-cyan-300">{tier.price}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Add-ons */}
            <div className="space-y-3 pt-2">
              <label className="text-xs font-bold text-slate-300 font-mono uppercase tracking-wider block">
                STEP 2: CHOOSE OPTIONAL ADD-ONS & EXTRAS
              </label>
              <div className="space-y-2.5">
                {addonsList.map((addon) => {
                  const isChecked = selectedAddons.includes(addon.id);
                  return (
                    <div
                      key={addon.id}
                      onClick={() => toggleAddon(addon.id)}
                      className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-4 ${
                        isChecked
                          ? 'bg-white/10 border-cyan-400/50 text-white'
                          : 'bg-white/5 border-white/10 text-slate-400 hover:bg-white/8'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                          isChecked ? 'bg-cyan-500 border-cyan-500 text-slate-950' : 'border-white/20 bg-transparent'
                        }`}>
                          {isChecked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                        </div>
                        <div>
                          <div className="text-xs font-bold text-white">{addon.name}</div>
                          <div className="text-[10px] text-slate-400 font-sans mt-0.5">{addon.desc}</div>
                        </div>
                      </div>
                      <div className="text-xs font-mono font-bold text-cyan-300 shrink-0">
                        +${addon.price} <span className="text-[10px] text-slate-400">{addon.unit}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>

          {/* Right Live Estimate Summary Box */}
          <div className="lg:col-span-5 bg-slate-950 border border-white/15 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl relative">
            <div className="space-y-1">
              <span className="text-[10px] font-mono text-cyan-400 font-bold uppercase tracking-widest">SUMMARY BREAKDOWN</span>
              <h3 className="font-display font-bold text-lg text-white">Estimated Investment</h3>
            </div>

            <div className="space-y-3 py-4 border-y border-white/10 text-xs">
              <div className="flex items-center justify-between text-slate-300">
                <span>Base Tier: <strong className="text-white capitalize">{selectedBaseTier} Site</strong></span>
                <span className="font-mono font-bold text-white">
                  {selectedBaseTier === 'custom' ? 'Custom Quote' : `$${baseCost}`}
                </span>
              </div>

              {selectedAddons.length > 0 && (
                <div className="space-y-1.5 pt-2 border-t border-white/5">
                  <span className="text-[10px] text-slate-400 font-mono uppercase block">Selected Extras ({selectedAddons.length}):</span>
                  {selectedAddons.map((id) => {
                    const item = addonsList.find((a) => a.id === id);
                    if (!item) return null;
                    return (
                      <div key={id} className="flex items-center justify-between text-[11px] text-slate-400">
                        <span>• {item.name}</span>
                        <span className="font-mono font-semibold text-slate-300">+${item.price}</span>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="space-y-2">
              <div className="flex items-baseline justify-between">
                <span className="text-xs font-mono font-bold text-slate-400 uppercase">ESTIMATED TOTAL</span>
                <span className="font-display font-extrabold text-3xl text-cyan-300">
                  {selectedBaseTier === 'custom' ? 'Custom Quote' : `$${totalEstimate}`}
                </span>
              </div>
              <p className="text-[10px] text-slate-400 leading-relaxed italic">
                *Final scope confirmed after a quick 15-minute consultation call with Samson B.
              </p>
            </div>

            <button
              onClick={() => navigate('/contact')}
              className="w-full py-4 bg-gradient-to-r from-brand-primary to-brand-accent hover:opacity-95 text-white font-extrabold text-xs rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer shadow-lg"
            >
              <span>Book Call For This Estimate</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>
      </section>

      {/* 4. FREQUENTLY ASKED QUESTIONS */}
      <section className="space-y-8 max-w-4xl mx-auto">
        <div className="text-center space-y-2">
          <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-brand-secondary">
            Pricing FAQs
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 font-sans">
            Have questions about pricing, payment milestones, or timelines? Here are clear answers.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = openFaq === index;
            return (
              <div
                key={index}
                className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs transition-all"
              >
                <button
                  onClick={() => setOpenFaq(isOpen ? null : index)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-slate-50 transition-colors"
                >
                  <span className="font-display font-bold text-sm text-brand-secondary">{faq.q}</span>
                  <ChevronDown className={`w-4 h-4 text-slate-400 shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 text-xs text-slate-500 leading-relaxed border-t border-slate-100 pt-3 animate-fade-in">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 5. BOTTOM CTA BANNER (Matching video layout) */}
      <section className="bg-brand-secondary text-white rounded-3xl p-8 sm:p-12 text-center space-y-6 relative overflow-hidden shadow-2xl border border-white/10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,#0D6EFD,transparent_50%)] opacity-30" />
        
        <div className="relative z-10 max-w-xl mx-auto space-y-3">
          <span className="px-3 py-1 bg-white/10 text-cyan-300 text-[10px] font-mono font-bold tracking-widest uppercase rounded-full">
            FREE CONSULTATION
          </span>
          <h3 className="font-display font-bold text-2xl sm:text-3xl text-white">
            Not sure which plan fits? Let's figure it out together.
          </h3>
          <p className="text-xs sm:text-sm text-slate-300 font-sans leading-relaxed">
            Schedule a free 15-minute strategy call with Samson B. We will review your goals, clarify your scope, and give you an exact price quote with no obligation.
          </p>
        </div>

        <div className="relative z-10 flex flex-wrap items-center justify-center gap-4 pt-2">
          <button
            onClick={() => navigate('/book-a-call')}
            className="px-6 py-3.5 bg-gradient-to-r from-brand-primary to-brand-accent text-white font-bold text-xs rounded-xl hover:scale-105 transition-transform duration-200 cursor-pointer flex items-center gap-2 shadow-lg"
          >
            <Calendar className="w-4 h-4" />
            <span>Schedule Call on Calendly</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          
          <button
            onClick={() => navigate('/contact')}
            className="px-6 py-3.5 bg-white/10 hover:bg-white/20 text-white font-bold text-xs rounded-xl transition-all cursor-pointer flex items-center gap-2 border border-white/15"
          >
            <PhoneCall className="w-4 h-4" />
            <span>Fill Contact Form</span>
          </button>
        </div>
      </section>

    </div>
  );
}
