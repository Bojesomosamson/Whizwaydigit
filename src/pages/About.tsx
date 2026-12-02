import React from 'react';
import { useRouter } from '../context/RouterContext';
import { founderImages } from '../data/cloudinary_assets';
import { OWNER_CONTACT, FREELANCE_PLATFORMS, SOCIAL_PROFILES } from '../data/creator_profiles';
import { PhoneCall, ExternalLink, MessageCircle, Globe } from 'lucide-react';

export default function About() {
  const { navigate } = useRouter();

  const stack = [
    'Shopify 2.0',
    'Liquid',
    'Replo',
    'GemPages',
    'PageFly',
    'Shogun',
    'Figma',
    'Framer',
    'Klaviyo',
    'Shopify Flow'
  ];

  const principles = [
    {
      num: '01',
      title: 'Direct 1-on-1 work',
      desc: 'When you hire WhizwayDigit, you work directly with me from the first store review to launch day—never passed to junior handoffs.'
    },
    {
      num: '02',
      title: 'Clear mobile buying first',
      desc: 'Most Shopify ad clicks land on phones. I make sure prices, photos, sizing, and the Buy button are easy to see and tap right away.'
    },
    {
      num: '03',
      title: 'Honest numbers only',
      desc: 'I label client work, concepts, and audits clearly and never publish made-up sales jumps or fake client quotes.'
    }
  ];

  return (
    <div className="bg-[var(--bg-page)] text-[var(--text-primary)] py-14 sm:py-20 text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Intro */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-5">
            <figure className="rounded-xl overflow-hidden border border-[var(--border-subtle)] bg-[#02113B] max-w-md relative">
              <div
                className="aspect-[4/5] bg-[#02113B] flex items-end justify-center overflow-hidden"
                style={{
                  backgroundImage:
                    'radial-gradient(circle at 50% 35%, rgba(212, 38, 44, 0.34), #02113B 74%)'
                }}
              >
                <img
                  src={founderImages.avatar2}
                  alt="Samson Bojesomo"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain object-bottom pt-4"
                />
              </div>
              <figcaption className="p-5 bg-[#041A54] text-white border-t border-white/15">
                <h2 className="font-display font-bold text-lg">{OWNER_CONTACT.name}</h2>
                <p className="text-xs text-[#CBD8F6] mt-0.5">
                  Shopify Store Designer, Marketer &amp; CRO Specialist
                </p>
              </figcaption>
            </figure>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <p className="text-xs font-semibold tracking-wider text-[#D4262C]">
              About Me
            </p>
            <h1 className="font-display font-bold text-3xl sm:text-5xl text-[var(--text-primary)] tracking-tight">
              Hi, I&apos;m Samson Bojesomo.
            </h1>
            <p className="text-base text-[var(--text-secondary)] leading-relaxed">
              I run WhizwayDigit, working with Shopify merchants around the world. Over the past 7+ years, I have delivered 390+ Shopify projects, landing pages, and conversion audits.
            </p>
            <p className="text-base text-[var(--text-secondary)] leading-relaxed">
              Most store owners don&apos;t have a traffic problem—they have a clarity and speed problem. My job is to strip out leftover app clutter, organize product details so buyers feel confident, and set up clean Shopify marketing and automation workflows that save time.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 pt-6 border-t border-[var(--border-subtle)]">
              <div>
                <span className="font-display font-bold text-2xl sm:text-3xl block tabular-nums">
                  390+
                </span>
                <span className="text-xs text-[var(--text-muted)]">
                  Shopify Projects Delivered
                </span>
              </div>
              <div>
                <span className="font-display font-bold text-2xl sm:text-3xl block tabular-nums">
                  7+
                </span>
                <span className="text-xs text-[var(--text-muted)]">
                  Years of Shopify Experience
                </span>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <span className="font-display font-bold text-xl sm:text-2xl flex items-center gap-1.5">
                  <Globe className="w-5 h-5 text-[#D4262C]" aria-hidden="true" />
                  <span>EN · DE · FR</span>
                </span>
                <span className="text-xs text-[var(--text-muted)]">English, German, French</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={() => navigate('/book')}
                className="min-h-[48px] px-6 py-3 bg-[#D4262C] hover:bg-[#B81E24] text-white font-display font-bold text-sm rounded-lg inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
              >
                <PhoneCall className="w-4 h-4" aria-hidden="true" />
                <span>Book a free call</span>
              </button>
              <a
                href={`${OWNER_CONTACT.whatsappUrl}?text=${encodeURIComponent(
                  'Hi Samson, I read your About page and want to chat about my Shopify store.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[48px] px-5 py-3 bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[#D4262C] text-[var(--text-primary)] font-display font-bold text-sm rounded-lg inline-flex items-center gap-2 whitespace-nowrap transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-emerald-500" aria-hidden="true" />
                <span>Message on WhatsApp</span>
              </a>
            </div>
          </div>
        </section>

        {/* Principles */}
        <section className="space-y-6 pt-8 border-t border-[var(--border-subtle)]">
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-[var(--text-primary)]">
            How I work with store owners
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {principles.map((p) => (
              <div
                key={p.title}
                className="rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-6 space-y-2.5"
              >
                <span className="font-mono text-xs font-semibold text-[#D4262C] tabular-nums block">
                  {p.num}
                </span>
                <h3 className="font-display font-bold text-xl">{p.title}</h3>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Tools */}
        <section className="rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-6 sm:p-8 space-y-4">
          <h2 className="font-display font-bold text-xl sm:text-2xl uppercase tracking-wide">
            Shopify tools I work with every day
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
            {stack.map((tool) => (
              <span
                key={tool}
                className="px-3 py-2.5 rounded border border-white/15 bg-[#02113B] text-xs font-mono uppercase tracking-wider text-[#D7E3FC] text-center"
              >
                {tool}
              </span>
            ))}
          </div>
        </section>

        {/* Profiles */}
        <section className="space-y-4">
          <h2 className="font-display font-bold text-xl sm:text-2xl">
            Where to verify my work
          </h2>
          <div className="flex flex-wrap gap-3">
            {[...FREELANCE_PLATFORMS, ...SOCIAL_PROFILES].map((profile) => (
              <a
                key={profile.id}
                href={profile.url}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] px-4 py-2.5 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[#D4262C] text-sm font-semibold inline-flex items-center gap-2 transition-colors"
              >
                <span>{profile.name}</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
