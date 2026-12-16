import React from 'react';
import { useRouter } from '../context/RouterContext';
import { OWNER_CONTACT } from '../data/creator_profiles';
import { ArrowRight, Mail } from 'lucide-react';

export default function Footer() {
  const { navigate } = useRouter();

  const navLinks = [
    { name: 'Work', path: '/work' },
    { name: 'Services', path: '/services' },
    { name: 'Reviews', path: '/reviews' },
    { name: 'Blog', path: '/blog' },
    { name: 'About', path: '/about' }
  ];

  const legalLinks = [
    { name: 'Privacy Policy', path: '/privacy-policy' },
    { name: 'Terms & Conditions', path: '/terms-conditions' },
    { name: 'Refund Policy', path: '/refund-policy' },
    { name: 'Cookies Policy', path: '/cookies-policy' }
  ];

  const verifiedProfiles = [
    {
      name: 'Contra',
      url: 'https://contra.com/bojesomosamson_7r8j3ji9/work?r=bojesomosamson_7r8j3ji9&redirectTo=%2Fbojesomosamson_7r8j3ji9%3FstartInquiry%3Dtrue'
    },
    { name: 'Behance', url: 'https://www.behance.net/samsonboj' },
    { name: 'LinkedIn', url: 'https://www.linkedin.com/in/samsonwhizwaydigitshopifycroexpert' },
    { name: 'Upwork', url: 'https://www.upwork.com/freelancers/~014763bef730442a8f?mp_source=share' },
    { name: 'Instagram', url: OWNER_CONTACT.instagramUrl },
    { name: 'X', url: 'https://x.com/bojesomo_samson' }
  ];

  const renderPlatformIcon = (name: string) => {
    switch (name) {
      case 'X':
        return (
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current text-white" aria-hidden="true">
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
          </svg>
        );
      case 'Instagram':
        return (
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current text-pink-300" aria-hidden="true">
            <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4zm9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3" />
          </svg>
        );
      case 'LinkedIn':
        return (
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current text-[#7DD3FC]" aria-hidden="true">
            <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93zM6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37z" />
          </svg>
        );
      case 'Behance':
        return (
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current text-[#9EC0FF]" aria-hidden="true">
            <path d="M9.7 11.4c.9-.4 1.4-1.2 1.4-2.2 0-1.9-1.4-2.9-3.7-2.9H2v11.4h5.6c2.5 0 4.1-1.2 4.1-3.3 0-1.4-.7-2.5-2-3m-5.1-3h2.4c1 0 1.6.4 1.6 1.2s-.6 1.2-1.6 1.2H4.6zm2.6 7.2H4.6v-2.8h2.7c1.1 0 1.8.5 1.8 1.4 0 1-.7 1.4-1.9 1.4M19.8 7.5h-4.7v1.4h4.7zm-2.3 2.1c-2.6 0-4.4 1.9-4.4 4.5s1.8 4.4 4.5 4.4c1.9 0 3.4-.9 4-2.4h-2.1c-.4.5-.9.8-1.8.8-1.3 0-2.1-.7-2.2-2h6.3c.1-.3.1-.6.1-.9 0-2.6-1.7-4.4-4.4-4.4m-2 3.5c.2-1.1 1-1.8 2.1-1.8s1.9.7 2.1 1.8z" />
          </svg>
        );
      case 'Upwork':
        return (
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current text-emerald-300" aria-hidden="true">
            <path d="M17.47 6.07a4.54 4.54 0 0 0-4.38 3.69 19.9 19.9 0 0 1-2.28-4.9H8.55v6.48a2.14 2.14 0 1 1-4.28 0V4.86H2v6.48a4.41 4.41 0 1 0 8.82 0V10.2a19.6 19.6 0 0 0 1.54 2.81l-1.3 6.13h2.32l.94-4.43a4.54 4.54 0 1 0 3.15-8.64m0 6.82a2.28 2.28 0 0 1-1.77-.84l.13-.6c.3-1.41 1.07-3.11 1.64-3.11a2.28 2.28 0 1 1 0 4.55" />
          </svg>
        );
      case 'Contra':
      default:
        return (
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current text-amber-300" aria-hidden="true">
            <path d="M12 2.5 14.7 9.3 21.5 12l-6.8 2.7L12 21.5l-2.7-6.8L2.5 12l6.8-2.7z" />
          </svg>
        );
    }
  };

  const coreCapabilities = [
    { name: 'Shopify 2.0 Redesign', path: '/services' },
    { name: 'Replo Landing Pages', path: '/services' },
    { name: 'CRO & GA4 Audits', path: '/services' },
    { name: 'Speed & Technical SEO', path: '/services' },
    { name: 'Klaviyo & Flow', path: '/services' }
  ];

  return (
    <footer
      id="app-footer"
      className="bg-[#02113B] text-[#D7E3FC] border-t border-white/14 pt-12 sm:pt-14 pb-24 text-left"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-10 border-b border-white/12 items-start">
          {/* Column 1: Brand Identity & All 6 Verified Social Profiles */}
          <div className="sm:col-span-2 lg:col-span-4 space-y-5">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                navigate('/');
              }}
              className="inline-flex items-center gap-3 w-fit min-h-[44px]"
            >
              <img
                src={OWNER_CONTACT.logoUrl}
                alt="WhizwayDigit logo"
                className="h-8 w-8 object-cover rounded bg-white p-0.5 shrink-0"
              />
              <span className="font-display font-extrabold text-xl text-white uppercase tracking-wide">
                WhizwayDigit
              </span>
            </a>

            <p className="text-sm text-[#CBD8F6] leading-relaxed max-w-sm">
              Shopify store design, conversion rate optimization, and retention automation led 1-on-1 by Samson Bojesomo for DTC brands.
            </p>

            <div className="space-y-2.5 pt-1">
              <p className="font-mono text-xs uppercase tracking-wider text-[#9EC0FF]">
                Verified Profiles
              </p>
              <div className="flex flex-wrap gap-2.5">
                {verifiedProfiles.map((profile) => (
                  <a
                    key={profile.name}
                    href={profile.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={profile.name}
                    title={profile.name}
                    className="w-11 h-11 min-h-[44px] min-w-[44px] rounded-lg bg-[#041A54] hover:bg-[#D4262C] border border-white/14 hover:border-[#D4262C] text-white transition-colors inline-flex items-center justify-center"
                  >
                    {renderPlatformIcon(profile.name)}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Column 2: Explore Navigation */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#9EC0FF]">
              Explore
            </h3>
            <ul className="space-y-0.5">
              {navLinks.map((link) => (
                <li key={link.path}>
                  <a
                    href={link.path}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(link.path);
                    }}
                    className="min-h-[44px] py-1.5 inline-flex items-center text-sm font-medium text-[#D7E3FC] hover:text-white transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Core Services */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#9EC0FF]">
              Services
            </h3>
            <ul className="space-y-0.5">
              {coreCapabilities.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.path}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(item.path);
                    }}
                    className="min-h-[44px] py-1.5 inline-flex items-center text-sm font-medium text-[#D7E3FC] hover:text-white transition-colors"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Direct Contact Card */}
          <div className="sm:col-span-2 lg:col-span-4">
            <div className="rounded-xl bg-[#041A54] border border-white/14 p-6 space-y-4">
              <div className="space-y-1.5">
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#D4262C]">
                  Direct Contact
                </p>
                <h3 className="font-display font-bold text-xl uppercase tracking-wide text-white">
                  Ready to lift store conversions?
                </h3>
                <p className="text-sm text-[#CBD8F6] leading-relaxed">
                  Send your store URL for a free CRO review, or book a call to prioritize high-impact fixes.
                </p>
              </div>

              <div className="space-y-2.5 pt-1">
                <a
                  href="/book"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/book');
                  }}
                  className="min-h-[44px] w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#D4262C] hover:bg-[#B81E24] text-white font-display font-bold text-sm uppercase tracking-wider rounded-lg transition-colors whitespace-nowrap"
                >
                  <span>Book a free call</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>

                <a
                  href={`mailto:${OWNER_CONTACT.email}`}
                  className="min-h-[44px] w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-[#02113B] border border-white/12 hover:border-white/25 text-sm text-[#D7E3FC] hover:text-white transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#D4262C] shrink-0" aria-hidden="true" />
                  <span>{OWNER_CONTACT.email}</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Legal Row (with clearance for floating sticky buttons) */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[#9CB4E4] sm:pr-44">
          <p>Copyright © {new Date().getFullYear()} WhizwayDigit. All rights reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {legalLinks.map((link) => (
              <a
                key={link.path}
                href={link.path}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(link.path);
                }}
                className="min-h-[44px] inline-flex items-center hover:text-white transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
