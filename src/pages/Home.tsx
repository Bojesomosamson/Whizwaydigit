import React, { useState, useEffect } from 'react';
import { useRouter } from '../context/RouterContext';
import { projectsData, ExtendedProjectItem } from '../data/projects';
import {
  founderImages,
  cloudinaryPortfolioData,
  croProofsData,
  clientVideosData
} from '../data/cloudinary_assets';
import { cloudinaryVideoPoster } from '../utils/media';
import { getAllBlogPosts } from '../services/blogStorage';
import { OWNER_CONTACT } from '../data/creator_profiles';
import {
  ArrowRight,
  PhoneCall,
  Play,
  Maximize2,
  X,
  ChevronDown,
  ChevronUp,
  MessageCircle,
  Globe,
  Mail,
  Search,
  Compass,
  Layout,
  Code2,
  Rocket
} from 'lucide-react';

export default function Home() {
  const { navigate } = useRouter();

  const [selectedProject, setSelectedProject] = useState<ExtendedProjectItem | null>(null);
  const [lightboxImg, setLightboxImg] = useState<{ url: string; title: string } | null>(null);
  const [activeVideo, setActiveVideo] = useState<{ url: string; name: string; role: string } | null>(null);
  const [proofTab, setProofTab] = useState<'before-after' | 'snapshots'>('before-after');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Close active modal on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
        setLightboxImg(null);
        setActiveVideo(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const homeFaqs = [
    {
      q: 'What kind of stores do you work on?',
      a: 'I focus strictly on Shopify and Shopify Plus stores, including Shopify 2.0 themes, Liquid sections, Replo, GemPages, PageFly, and Shogun.'
    },
    {
      q: 'Will my store go offline while you redesign it?',
      a: 'No. I work in a duplicate Shopify theme or draft Replo page and only publish after you inspect and approve every detail.'
    },
    {
      q: 'Who handles the design and development work?',
      a: 'I handle every project directly from audit to launch. You talk straight with me—Samson Bojesomo—never through account managers.'
    },
    {
      q: 'Do you show real client work vs portfolio concepts?',
      a: 'Yes. Every item in my portfolio is clearly labeled as Client work, Concept, or Audit, with unverified numbers kept out.'
    },
    {
      q: 'What does your Shopify conversion rate optimization (CRO) audit check?',
      a: 'Checking the website alone misses hidden funnel drop-offs. I combine mobile homepage, product page, and cart drawer UX checks with Shopify Analytics, Google Analytics 4 (GA4), and Microsoft Clarity—auditing visitor sessions, add-to-cart rates, and checkout leaks so we know exactly how to fix conversions.'
    },
    {
      q: 'How much do Shopify projects cost?',
      a: 'Pricing depends on whether you need a focused landing page, a CRO cleanup, or a full store build. Request a free audit or call for a clear quote.'
    },
    {
      q: 'How do I get started?',
      a: 'Book a free call or send your store URL through the audit form. I will inspect your mobile buying path and analytics funnel, then reply with plain-English next steps.'
    }
  ];

  useEffect(() => {
    const existing = document.getElementById('home-faq-schema');
    if (existing) existing.remove();
    const script = document.createElement('script');
    script.id = 'home-faq-schema';
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: homeFaqs.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.a
        }
      }))
    });
    document.head.appendChild(script);
    return () => {
      const el = document.getElementById('home-faq-schema');
      if (el) el.remove();
    };
  }, []);

  const publishedPosts = getAllBlogPosts(false).slice(0, 3);
  const featuredWork = projectsData.slice(0, 6);
  const proofSnapshots = cloudinaryPortfolioData.slice(0, 6);

  const coreServices = [
    { title: 'Shopify Store Design', stage: 'Stage 02 · Build' },
    { title: 'Replo Landing Pages', stage: 'Stage 02 · Build' },
    { title: 'CRO & Checkout Flow', stage: 'Stage 04 · Get customers' },
    { title: 'Speed & Technical SEO', stage: 'Stage 03 · Speed & SEO' },
    { title: 'Email & Retention Flows', stage: 'Stage 05 · Keep customers' },
    { title: 'Shopify Flow Automation', stage: 'Stage 06 · Automate' }
  ];

  const skillTools = [
    'SHOPIFY 2.0',
    'LIQUID',
    'REPLO',
    'GEMPAGES',
    'PAGEFLY',
    'SHOGUN',
    'FIGMA',
    'FRAMER',
    'KLAVIYO',
    'SHOPIFY FLOW',
    'GA4',
    'CLARITY'
  ];

  const workProcess = [
    {
      step: '01',
      title: 'AUDIT',
      desc: 'Combine storefront UX checks with Shopify Analytics, Google Analytics 4 (GA4), sessions, add-to-cart, and checkout data to uncover 100% of conversion leaks.',
      Icon: Search
    },
    {
      step: '02',
      title: 'PLAN',
      desc: 'Map prioritized fixes and clean page wireframes before modifying theme code.',
      Icon: Compass
    },
    {
      step: '03',
      title: 'DESIGN',
      desc: 'Craft clear above-the-fold layouts, variant selectors, and proof blocks.',
      Icon: Layout
    },
    {
      step: '04',
      title: 'BUILD',
      desc: 'Develop fast Shopify 2.0 sections or Replo pages in a duplicate staging theme.',
      Icon: Code2
    },
    {
      step: '05',
      title: 'LAUNCH',
      desc: 'Test mobile buying paths, publish cleanly, and verify GA4 & Clarity tracking.',
      Icon: Rocket
    }
  ];

  const heroStats = [
    { value: '390+', label: 'Shopify Projects Delivered' },
    { value: '7+', label: 'Years of Shopify Experience' },
    { value: '4.9/5', star: '★', label: 'Average Client Rating' },
    { value: '210+', label: 'Reviews' }
  ];

  return (
    <div className="bg-[#02113B] text-white text-left">
      {/* =====================================================================
          BAND 1: EDITORIAL POSTER HERO (NAVY + MOVING WHIZWAYDIGIT + CUTOUT PORTRAIT)
          ===================================================================== */}
      <section className="bg-[#02113B] border-b border-white/14 pt-6 sm:pt-8 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Top Editorial Micro-Header */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-white/12 text-[11px] sm:text-xs font-mono tracking-wider text-[#9EC0FF] uppercase">
            <span>Shopify Store Designer · CRO Specialist</span>
            <span>Open for Shopify Projects</span>
          </div>
        </div>

        {/* Layered Template Stage: Moving WHIZWAYDIGIT Backdrop (z-0) -> Founder Cutout (z-10) -> Left & Right Columns (z-20) */}
        <div className="relative pt-4 sm:pt-6 lg:min-h-[610px] xl:min-h-[650px] flex flex-col justify-end overflow-hidden">
          {/* Ambient Crimson Studio Glow behind Founder Cutout */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0"
            style={{
              backgroundImage:
                'radial-gradient(ellipse 46% 58% at 50% 42%, rgba(212, 38, 44, 0.28), transparent 72%)'
            }}
          />

          {/* Layer 0: Smooth Moving WHIZWAYDIGIT Crimson Backdrop */}
          <div
            aria-hidden="true"
            className="relative lg:absolute lg:inset-x-0 lg:top-4 z-0 pointer-events-none select-none overflow-hidden"
          >
            <div className="flex w-max animate-hero-marquee">
              {[0, 1].map((half) => (
                <div key={half} className="flex items-center shrink-0">
                  {[0, 1, 2].map((repeat) => (
                    <span
                      key={repeat}
                      className="font-display font-extrabold uppercase tracking-[-0.02em] leading-[0.84] whitespace-nowrap pr-10 sm:pr-16 bg-gradient-to-b from-[#D4262C] via-[#D4262C]/88 to-[#02113B]/10 bg-clip-text text-transparent"
                      style={{ fontSize: 'clamp(4.6rem, 15vw, 13.2rem)' }}
                    >
                      WHIZWAYDIGIT
                    </span>
                  ))}
                </div>
              ))}
            </div>
            {/* Soft bottom fade so foreground copy glides over cleanly */}
            <div className="hidden lg:block absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#02113B] via-[#02113B]/55 to-transparent" />
          </div>

          {/* Layer 1: Centered Transparent Founder Portrait (stands in front of moving WHIZWAYDIGIT) */}
          <div className="relative -mt-10 sm:-mt-16 lg:mt-0 lg:absolute lg:inset-x-0 lg:bottom-0 z-10 flex justify-center pointer-events-none">
            <div className="relative flex justify-center">
              <img
                src={founderImages.avatar2}
                alt="Samson Bojesomo — Shopify Store Designer and CRO Specialist"
                fetchPriority="high"
                decoding="async"
                referrerPolicy="no-referrer"
                className="h-[340px] sm:h-[430px] lg:h-[540px] xl:h-[585px] w-auto object-contain object-bottom drop-shadow-[0_14px_34px_rgba(2,17,59,0.85)]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-20 sm:h-24 bg-gradient-to-t from-[#02113B] via-[#02113B]/75 to-transparent"
              />
            </div>
          </div>

          {/* Layer 2: Foreground 12-Col Poster Split (Left Identity/CTAs | Center Portrait Space | Right Statement/KPIs) */}
          <div className="relative z-20 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-12 sm:pb-14 lg:pt-44 xl:pt-48">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-end">
              {/* Left Identity & Pitch */}
              <div className="lg:col-span-4 space-y-4">
                <div className="space-y-1 drop-shadow-[0_2px_12px_rgba(2,17,59,0.92)]">
                  <p className="text-base sm:text-lg italic text-[#D7E3FC]">Hello, I&apos;m</p>
                  <h1
                    className="font-display font-extrabold text-white uppercase leading-[0.92] tracking-tight"
                    style={{ fontSize: 'clamp(2.75rem, 4.4vw, 4.25rem)' }}
                  >
                    Samson Bojesomo
                  </h1>
                  <p className="font-display font-bold text-lg sm:text-xl text-[#D4262C] uppercase tracking-wide pt-1">
                    Shopify Designer &amp; CRO Specialist
                  </p>
                </div>

                <p className="text-sm sm:text-base text-[#D7E3FC] leading-relaxed drop-shadow-[0_1px_8px_rgba(2,17,59,0.9)]">
                  I design, market and automate Shopify stores so more visitors become buyers—combining fast Shopify 2.0 storefronts, Replo landing pages, and clean checkout flows.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => navigate('/book')}
                    className="min-h-[46px] px-6 py-2.5 bg-[#D4262C] hover:bg-[#B81E24] text-white font-display font-bold text-base uppercase tracking-wide rounded-lg inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <PhoneCall className="w-4 h-4" aria-hidden="true" />
                    <span>Book a free call</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate('/work')}
                    className="min-h-[46px] px-5 py-2.5 bg-[#041A54]/90 hover:bg-[#072060] border border-white/22 text-white font-display font-bold text-base uppercase tracking-wide rounded-lg inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>See work</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Center Spacer so Samson's Cutout Portrait Stands Unobstructed */}
              <div className="hidden lg:block lg:col-span-5" aria-hidden="true" />

              {/* Right Statement + Vertical Stacked KPIs */}
              <div className="lg:col-span-3 flex flex-col justify-end space-y-6">
                <p className="text-sm text-[#D7E3FC] leading-relaxed border-b border-white/12 pb-5 drop-shadow-[0_1px_8px_rgba(2,17,59,0.9)]">
                  Turning ad traffic into reliable Shopify sales through clearer product pages, speed, and automation.
                </p>

                <div className="divide-y divide-white/12">
                  {heroStats.map((stat) => (
                    <div key={stat.label} className="py-3.5 first:pt-0 last:pb-0 flex items-baseline justify-between gap-4">
                      <span className="font-display font-extrabold text-3xl sm:text-4xl text-[#D4262C] tabular-nums shrink-0">
                        {stat.value}
                        {stat.star && <span className="text-white ml-1">{stat.star}</span>}
                      </span>
                      <span className="text-xs font-medium text-[#CBD8F6] text-right uppercase tracking-wider leading-snug">
                        {stat.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          BAND 2: SELECTED PROJECTS & BEFORE/AFTER PROOF (NUMBERED TEMPLATE GRID)
          ===================================================================== */}
      <section className="bg-[#041A54] border-b border-white/14 py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Selected Projects Header */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-white/14">
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl uppercase tracking-wide text-white">
              Selected Projects
            </h2>
            <button
              type="button"
              onClick={() => navigate('/work')}
              className="min-h-[44px] inline-flex items-center gap-2 text-xs sm:text-sm font-mono uppercase tracking-wider text-[#D7E3FC] hover:text-white transition-colors cursor-pointer"
            >
              <span>View all 15 projects</span>
              <ArrowRight className="w-4 h-4 text-[#D4262C]" aria-hidden="true" />
            </button>
          </div>

          {/* 3-Column Numbered Project Showcase */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {featuredWork.map((project, index) => (
              <article
                key={project.id}
                onClick={() => setSelectedProject(project)}
                className="group cursor-pointer flex flex-col justify-between space-y-3"
              >
                <div className="aspect-video rounded-lg overflow-hidden bg-[#02113B] border border-white/15 group-hover:border-[#D4262C] transition-colors">
                  <img
                    src={project.imageUrl}
                    alt={project.title}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top group-hover:scale-[1.02] transition-transform duration-300"
                  />
                </div>

                <div className="pt-1 pb-3 border-b border-white/12 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="font-display font-extrabold text-2xl text-[#D4262C] tabular-nums shrink-0">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-display font-bold text-lg uppercase tracking-wide text-white truncate group-hover:text-[#9EC0FF] transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-[11px] font-mono uppercase tracking-wider text-[#9EC0FF] truncate">
                        {project.projectStatus} · {project.platformBadge}
                      </p>
                    </div>
                  </div>
                  <ArrowRight
                    className="w-4 h-4 text-[#D7E3FC] group-hover:text-[#D4262C] group-hover:translate-x-0.5 transition-all shrink-0"
                    aria-hidden="true"
                  />
                </div>
              </article>
            ))}
          </div>

          {/* Sub-Band: Before & After Cleanups & Storefront Snapshots */}
          <div className="pt-6 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/14">
              <div>
                <h2 className="font-display font-extrabold text-2xl sm:text-3xl uppercase tracking-wide text-white">
                  {proofTab === 'before-after'
                    ? 'Before & After Layout Cleanups'
                    : 'Recent Storefront Snapshots'}
                </h2>
                <p className="text-xs sm:text-sm text-[#CBD8F6] mt-1">
                  Click any layout card to inspect full screen.
                </p>
              </div>

              <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#02113B] border border-white/14 self-start sm:self-auto shrink-0">
                <button
                  type="button"
                  onClick={() => setProofTab('before-after')}
                  className={`min-h-[40px] px-4 py-1.5 rounded-md text-xs font-mono uppercase tracking-wider font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    proofTab === 'before-after'
                      ? 'bg-[#D4262C] text-white'
                      : 'text-[#CBD8F6] hover:text-white'
                  }`}
                >
                  Before &amp; After ({croProofsData.length})
                </button>
                <button
                  type="button"
                  onClick={() => setProofTab('snapshots')}
                  className={`min-h-[40px] px-4 py-1.5 rounded-md text-xs font-mono uppercase tracking-wider font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    proofTab === 'snapshots'
                      ? 'bg-[#D4262C] text-white'
                      : 'text-[#CBD8F6] hover:text-white'
                  }`}
                >
                  Snapshots ({proofSnapshots.length})
                </button>
              </div>
            </div>

            {proofTab === 'before-after' ? (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
                {croProofsData.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setLightboxImg({ url: item.url, title: item.title })}
                    className="group text-left cursor-pointer space-y-3 flex flex-col justify-between"
                  >
                    <div className="relative aspect-[16/10] w-full rounded-lg overflow-hidden bg-white border border-white/15 group-hover:border-[#D4262C] transition-colors">
                      <img
                        src={item.url}
                        alt={item.title}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-contain p-1 group-hover:scale-[1.02] transition-transform duration-300"
                      />
                      <span className="absolute bottom-2.5 right-2.5 p-2 rounded-md bg-[#041A54]/90 text-white">
                        <Maximize2 className="w-4 h-4" aria-hidden="true" />
                      </span>
                    </div>
                    <div className="pb-3 border-b border-white/12 flex items-start gap-3 w-full">
                      <span className="font-display font-extrabold text-2xl text-[#D4262C] tabular-nums shrink-0 leading-none pt-0.5">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <div className="space-y-1 min-w-0">
                        <h3 className="font-display font-bold text-base uppercase tracking-wide text-white">
                          {item.title}
                        </h3>
                        <p className="text-xs text-[#CBD8F6] leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
                {proofSnapshots.map((snap, idx) => (
                  <button
                    key={snap.id}
                    type="button"
                    onClick={() => setLightboxImg({ url: snap.url, title: snap.title })}
                    className="group text-left cursor-pointer space-y-3"
                  >
                    <div className="relative aspect-[4/3] w-full rounded-lg overflow-hidden bg-[#02113B] border border-white/15 group-hover:border-[#D4262C] transition-colors">
                      <img
                        src={snap.url}
                        alt={snap.title}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                      />
                      <span className="absolute bottom-2.5 right-2.5 p-2 rounded-md bg-[#041A54]/90 text-white">
                        <Maximize2 className="w-4 h-4" aria-hidden="true" />
                      </span>
                    </div>
                    <div className="pb-3 border-b border-white/12 flex items-center gap-3 w-full">
                      <span className="font-display font-extrabold text-2xl text-[#D4262C] tabular-nums shrink-0">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <div className="min-w-0">
                        <h3 className="font-display font-bold text-base uppercase tracking-wide text-white truncate">
                          {snap.title}
                        </h3>
                        <p className="text-[11px] font-mono uppercase text-[#9EC0FF]">
                          {snap.statusLabel}
                        </p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* =====================================================================
          BAND 3: 3-COLUMN BENTO (SERVICES & SKILLS | WORK PROCESS | QUOTE CARD)
          ===================================================================== */}
      <section className="bg-[#02113B] border-b border-white/14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 border-x border-white/12">
            {/* Column 1: Services & Skills */}
            <div className="lg:col-span-4 p-7 sm:p-10 border-b lg:border-b-0 lg:border-r border-white/12 space-y-8">
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-display font-extrabold text-2xl uppercase tracking-wide text-white">
                    Services &amp; Skills
                  </h2>
                  <button
                    type="button"
                    onClick={() => navigate('/services')}
                    className="compact-control text-xs font-mono uppercase tracking-wider text-[#D4262C] hover:underline cursor-pointer"
                  >
                    7 Stages →
                  </button>
                </div>

                <p className="text-xs font-mono font-semibold uppercase tracking-wider text-[#D4262C]">
                  Core Shopify Services
                </p>

                <ul className="divide-y divide-white/10">
                  {coreServices.map((srv) => (
                    <li key={srv.title}>
                      <button
                        type="button"
                        onClick={() => navigate('/services')}
                        className="w-full py-2.5 flex items-center justify-between gap-3 text-left group cursor-pointer"
                      >
                        <span className="text-sm font-semibold text-white group-hover:text-[#D4262C] transition-colors">
                          {srv.title}
                        </span>
                        <span className="text-[11px] font-mono text-[#9EC0FF] shrink-0">
                          {srv.stage}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-3 pt-2 border-t border-white/12">
                <p className="text-xs font-mono font-semibold uppercase tracking-wider text-[#D4262C]">
                  Platforms &amp; Stack
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {skillTools.map((tool) => (
                    <span
                      key={tool}
                      className="px-2 py-2 rounded border border-white/15 bg-[#041A54]/70 text-[11px] font-mono text-[#D7E3FC] text-center truncate"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Column 2: 5-Step Vertical Work Process */}
            <div className="lg:col-span-5 p-7 sm:p-10 border-b lg:border-b-0 lg:border-r border-white/12 space-y-6">
              <h2 className="font-display font-extrabold text-2xl uppercase tracking-wide text-white">
                Work Process
              </h2>

              <ol className="space-y-5">
                {workProcess.map(({ step, title, desc, Icon }) => (
                  <li key={step} className="flex items-start gap-4">
                    <span className="font-display font-bold text-base text-[#D4262C] tabular-nums w-6 pt-2 shrink-0">
                      {step}
                    </span>
                    <div className="w-10 h-10 rounded-full border border-[#D4262C]/60 bg-[#041A54] flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4 text-white" aria-hidden="true" />
                    </div>
                    <div className="space-y-0.5 pt-0.5">
                      <h3 className="font-display font-bold text-base uppercase tracking-wider text-white">
                        {title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#CBD8F6] leading-relaxed">
                        {desc}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            {/* Column 3: Crimson Brand Statement Card */}
            <div className="lg:col-span-3 p-7 sm:p-10 bg-gradient-to-br from-[#D4262C] via-[#9E1920] to-[#041A54] text-white flex flex-col justify-between gap-8">
              <div className="space-y-4">
                <span
                  aria-hidden="true"
                  className="font-display font-extrabold text-6xl leading-none text-white/35 block"
                >
                  “
                </span>
                <blockquote className="text-base sm:text-lg font-medium leading-relaxed text-white">
                  Most store owners don&apos;t have a traffic problem—they have a clarity and speed problem. Good Shopify design fixes what stops buyers.
                </blockquote>
                <p className="text-base italic text-[#FFE0E2] pt-2">
                  Samson Bojesomo
                </p>
              </div>

              <div className="pt-4 border-t border-white/20 space-y-3">
                <p className="font-display font-bold text-sm uppercase tracking-wider text-white/95">
                  Let&apos;s build a cleaner, faster Shopify store together.
                </p>
                <button
                  type="button"
                  onClick={() => navigate('/book')}
                  className="min-h-[44px] w-full px-4 py-2.5 bg-[#02113B] hover:bg-[#041A54] text-white font-display font-bold text-sm uppercase tracking-wider rounded-lg inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <span>Start a project</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          BAND 4: VIDEO TESTIMONIALS
          ===================================================================== */}
      <section className="bg-[#041A54] border-b border-white/14 py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-white/14">
            <div>
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl uppercase tracking-wide text-white">
                Real Feedback From Store Owners
              </h2>
              <p className="text-xs sm:text-sm text-[#CBD8F6] mt-1">
                Click any card to watch video feedback from Shopify store owners.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/reviews')}
              className="min-h-[44px] inline-flex items-center gap-2 text-xs sm:text-sm font-mono uppercase tracking-wider text-[#D7E3FC] hover:text-white transition-colors cursor-pointer"
            >
              <span>See all 210+ reviews</span>
              <ArrowRight className="w-4 h-4 text-[#D4262C]" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {clientVideosData.map((vid) => (
              <button
                key={vid.id}
                type="button"
                onClick={() =>
                  setActiveVideo({ url: vid.url, name: vid.clientName, role: vid.role })
                }
                className="rounded-lg overflow-hidden bg-[#02113B] border border-white/15 hover:border-[#D4262C] text-left flex flex-col justify-between aspect-[3/4] relative group cursor-pointer transition-colors"
              >
                <img
                  src={cloudinaryVideoPoster(vid.url)}
                  alt={`${vid.clientName} — ${vid.role} video review`}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity pointer-events-none"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#02113B] via-[#041A54]/30 to-[#041A54]/35 pointer-events-none" />

                <div className="relative z-10 p-3.5">
                  <span className="text-[11px] font-mono uppercase tracking-wider font-semibold text-white bg-[#D4262C] px-2.5 py-1 rounded">
                    Video review
                  </span>
                </div>

                <div className="relative z-10 my-auto flex flex-col items-center gap-2">
                  <div className="w-12 h-12 rounded-full bg-[#D4262C] text-white flex items-center justify-center shadow-lg border-2 border-white/80 group-hover:scale-105 transition-transform">
                    <Play className="w-5 h-5 fill-current ml-0.5" aria-hidden="true" />
                  </div>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-white/95">
                    Click to watch
                  </span>
                </div>

                <div className="relative z-10 p-4 bg-[#02113B]/90 border-t border-white/12 text-white space-y-0.5">
                  <h3 className="font-display font-bold text-base uppercase tracking-wide text-white">
                    {vid.clientName}
                  </h3>
                  <p className="text-xs text-[#9EC0FF] truncate">{vid.role}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          BAND 5: SHOPIFY NOTES & QUICK FAQ
          ===================================================================== */}
      <section className="bg-[#02113B] border-b border-white/14 py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Blog Notes */}
          <div className="space-y-8">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-white/14">
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl uppercase tracking-wide text-white">
                Plain-English Shopify Notes
              </h2>
              <button
                type="button"
                onClick={() => navigate('/blog')}
                className="min-h-[44px] inline-flex items-center gap-2 text-xs sm:text-sm font-mono uppercase tracking-wider text-[#D7E3FC] hover:text-white transition-colors cursor-pointer"
              >
                <span>Read all posts</span>
                <ArrowRight className="w-4 h-4 text-[#D4262C]" aria-hidden="true" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {publishedPosts.map((post) => (
                <article
                  key={post.id}
                  onClick={() => navigate(`/blog/${post.slug}`)}
                  className="rounded-lg bg-[#041A54] border border-white/14 hover:border-[#D4262C] overflow-hidden flex flex-col justify-between cursor-pointer transition-colors"
                >
                  <div className="aspect-video bg-[#02113B] overflow-hidden border-b border-white/12">
                    <img
                      src={post.coverImageUrl || OWNER_CONTACT.logoUrl}
                      alt={post.title}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        e.currentTarget.src = OWNER_CONTACT.logoUrl;
                      }}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-xs font-mono text-[#9EC0FF]">
                        <span className="text-[#D4262C] font-semibold uppercase">
                          {post.categoryLabel}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{post.date}</span>
                      </div>
                      <h3 className="font-display font-bold text-xl text-white leading-snug">
                        {post.title}
                      </h3>
                      <p className="text-sm text-[#D7E3FC] line-clamp-2 leading-relaxed">
                        {post.excerpt}
                      </p>
                    </div>
                    <span className="pt-2 text-xs font-mono uppercase tracking-wider font-bold text-white inline-flex items-center gap-1.5">
                      <span>Read article</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#D4262C]" aria-hidden="true" />
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Hairline FAQ Split */}
          <div className="pt-10 border-t border-white/14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-4 space-y-3">
              <p className="text-xs font-mono font-semibold uppercase tracking-wider text-[#D4262C]">
                Quick Answers
              </p>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl uppercase tracking-wide text-white">
                Questions Store Owners Ask
              </h2>
              <p className="text-sm text-[#D7E3FC] leading-relaxed">
                Straight answers about how we work together, timelines, and pricing.
              </p>
            </div>

            <div className="lg:col-span-8 divide-y divide-white/12 border-y border-white/12">
              {homeFaqs.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full min-h-[54px] py-4 text-left font-display font-bold text-lg text-white flex items-center justify-between gap-4 cursor-pointer"
                    >
                      <span>{item.q}</span>
                      {isOpen ? (
                        <ChevronUp className="w-5 h-5 shrink-0 text-[#D4262C]" aria-hidden="true" />
                      ) : (
                        <ChevronDown className="w-5 h-5 shrink-0 text-[#9EC0FF]" aria-hidden="true" />
                      )}
                    </button>
                    {isOpen && (
                      <div className="pb-5 text-sm sm:text-base text-[#D7E3FC] leading-relaxed">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          BAND 6: LET'S WORK TOGETHER (TEMPLATE CLOSING CONTACT BAND)
          ===================================================================== */}
      <section className="bg-[#041A54] py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Heading + CTA */}
            <div className="lg:col-span-4 space-y-5">
              <h2 className="font-display font-extrabold text-4xl sm:text-5xl uppercase leading-[0.95] text-white">
                Let&apos;s Work Together
              </h2>
              <p className="text-sm sm:text-base text-[#D7E3FC] leading-relaxed">
                I&apos;m currently open for new Shopify builds, Replo landing pages, and conversion audits. Send your store URL for a free review.
              </p>
              <button
                type="button"
                onClick={() => navigate('/book')}
                className="min-h-[48px] px-6 py-3 bg-[#D4262C] hover:bg-[#B81E24] text-white font-display font-bold text-base uppercase tracking-wide rounded-lg inline-flex items-center gap-2 transition-colors cursor-pointer"
              >
                <PhoneCall className="w-4 h-4" aria-hidden="true" />
                <span>Book a free call</span>
              </button>
            </div>

            {/* Center Contact Lines with Outlined Crimson Icons */}
            <div className="lg:col-span-4 space-y-3 border-y lg:border-y-0 lg:border-x border-white/12 py-6 lg:py-0 lg:px-8">
              <a
                href={`mailto:${OWNER_CONTACT.email}`}
                className="flex items-center gap-3.5 text-sm text-white hover:text-[#9EC0FF] transition-colors min-h-[44px]"
              >
                <span className="w-9 h-9 rounded-full border border-[#D4262C] bg-[#02113B] flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4 text-[#D4262C]" aria-hidden="true" />
                </span>
                <span>{OWNER_CONTACT.email}</span>
              </a>

              <button
                type="button"
                onClick={() => navigate('/work')}
                className="flex items-center gap-3.5 text-sm text-white hover:text-[#9EC0FF] transition-colors min-h-[44px] w-full text-left cursor-pointer"
              >
                <span className="w-9 h-9 rounded-full border border-[#D4262C] bg-[#02113B] flex items-center justify-center shrink-0">
                  <Globe className="w-4 h-4 text-[#D4262C]" aria-hidden="true" />
                </span>
                <span>whizwaydigit.com</span>
              </button>

              <a
                href={`${OWNER_CONTACT.whatsappUrl}?text=${encodeURIComponent(
                  'Hi Samson, I want to talk about improving my Shopify store.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3.5 text-sm text-white hover:text-[#9EC0FF] transition-colors min-h-[44px]"
              >
                <span className="w-9 h-9 rounded-full border border-[#D4262C] bg-[#02113B] flex items-center justify-center shrink-0">
                  <MessageCircle className="w-4 h-4 text-[#D4262C]" aria-hidden="true" />
                </span>
                <span>WhatsApp · +234 811 528 8446</span>
              </a>
            </div>

            {/* Right Framed Showcase Mockup */}
            <div className="lg:col-span-4">
              <button
                type="button"
                onClick={() => navigate('/book')}
                className="w-full rounded-xl overflow-hidden bg-[#02113B] border border-white/15 hover:border-[#D4262C] p-4 text-left space-y-3 transition-colors group cursor-pointer"
              >
                <div className="aspect-[16/10] rounded-lg overflow-hidden bg-[#041A54] border border-white/10">
                  <img
                    src={featuredWork[2]?.imageUrl || featuredWork[0].imageUrl}
                    alt="Shopify Storefront Redesign Showcase"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top group-hover:scale-[1.02] transition-transform duration-300"
                  />
                </div>
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-mono uppercase tracking-wider text-[#9EC0FF]">
                    Free Store Audit &amp; Call
                  </span>
                  <span className="font-display font-bold uppercase text-sm text-[#D4262C] inline-flex items-center gap-1">
                    <span>Request Review</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </div>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* PROJECT MODAL */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedProject.title}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="bg-[#041A54] text-white border border-white/15 rounded-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 space-y-6 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label="Close project details"
              className="min-h-[44px] min-w-[44px] p-2 rounded-lg bg-[#02113B] text-white absolute top-4 right-4 flex items-center justify-center cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-2 pr-12">
              <div className="flex items-center gap-2 text-xs font-mono text-[#9EC0FF]">
                <span className="font-semibold text-[#D4262C] uppercase">
                  {selectedProject.projectStatus}
                </span>
                <span aria-hidden="true">·</span>
                <span>{selectedProject.platformBadge}</span>
              </div>
              <h3 className="font-display font-bold text-2xl sm:text-3xl uppercase">
                {selectedProject.title}
              </h3>
              {selectedProject.disclaimer && (
                <p className="text-xs text-[#D7E3FC] bg-[#02113B] border border-white/15 rounded-lg p-2.5">
                  {selectedProject.disclaimer}
                </p>
              )}
            </div>

            {selectedProject.imageUrl && (
              <div className="aspect-video rounded-lg overflow-hidden bg-[#02113B] border border-white/15">
                <img
                  src={selectedProject.imageUrl}
                  alt={selectedProject.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-lg bg-[#02113B] border border-white/12 space-y-1.5">
                <span className="text-xs font-mono uppercase font-semibold text-[#D4262C]">
                  Problem
                </span>
                <p className="text-sm text-[#D7E3FC]">{selectedProject.problem}</p>
              </div>
              <div className="p-4 rounded-lg bg-[#02113B] border border-white/12 space-y-1.5">
                <span className="text-xs font-mono uppercase font-semibold text-emerald-400">
                  What I did
                </span>
                <p className="text-sm text-[#D7E3FC]">{selectedProject.whatIDid}</p>
              </div>
              <div className="p-4 rounded-lg bg-[#02113B] border border-white/12 space-y-1.5">
                <span className="text-xs font-mono uppercase font-semibold text-[#9EC0FF]">
                  How I did it
                </span>
                <p className="text-sm text-[#D7E3FC]">{selectedProject.howIDidIt}</p>
              </div>
              <div className="p-4 rounded-lg bg-[#02113B] border border-white/12 space-y-1.5">
                <span className="text-xs font-mono uppercase font-semibold text-[#CBD8F6]">
                  Result
                </span>
                <p className="text-sm text-[#D7E3FC]">
                  {selectedProject.results?.[0] || 'Results not measured yet'}
                </p>
              </div>
            </div>

            {selectedProject.technologies && (
              <p className="text-xs font-mono text-[#9EC0FF]">
                <strong className="text-white">Tools:</strong>{' '}
                {selectedProject.technologies.join(' · ')}
              </p>
            )}

            <div className="pt-4 border-t border-white/15 flex justify-end">
              <button
                type="button"
                onClick={() => {
                  setSelectedProject(null);
                  navigate('/book');
                }}
                className="min-h-[44px] px-5 py-2.5 bg-[#D4262C] hover:bg-[#B81E24] text-white font-display font-bold text-sm uppercase tracking-wider rounded-lg cursor-pointer"
              >
                Book a free call
              </button>
            </div>
          </div>
        </div>
      )}

      {/* LIGHTBOX */}
      {lightboxImg && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxImg.title}
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setLightboxImg(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxImg(null)}
            aria-label="Close image"
            className="min-h-[44px] min-w-[44px] p-2.5 rounded-full bg-white/15 text-white absolute top-5 right-5 flex items-center justify-center cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>
          <img
            src={lightboxImg.url}
            alt={lightboxImg.title}
            referrerPolicy="no-referrer"
            className="max-w-5xl max-h-[85vh] w-auto object-contain rounded-lg"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}

      {/* VIDEO MODAL */}
      {activeVideo && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${activeVideo.name} video testimonial`}
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setActiveVideo(null)}
        >
          <button
            type="button"
            onClick={() => setActiveVideo(null)}
            aria-label="Close video"
            className="min-h-[44px] min-w-[44px] p-2.5 rounded-full bg-white/15 text-white absolute top-5 right-5 flex items-center justify-center cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>
          <div
            className="w-full max-w-sm aspect-[9/16] max-h-[85vh] bg-black rounded-xl overflow-hidden border border-white/20"
            onClick={(e) => e.stopPropagation()}
          >
            <video src={activeVideo.url} controls autoPlay playsInline className="w-full h-full object-cover" />
          </div>
        </div>
      )}
    </div>
  );
}
