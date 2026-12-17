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
    { name: 'Facebook', url: 'https://www.facebook.com/whizwaydigit' },
    { name: 'Instagram', url: OWNER_CONTACT.instagramUrl },
    { name: 'TikTok', url: 'https://www.tiktok.com/@whizwaydigit' },
    { name: 'X', url: 'https://x.com/bojesomo_samson' },
    { name: 'Pinterest', url: 'https://www.pinterest.com/whizwaydigit/' },
    { name: 'Behance', url: 'https://www.behance.net/samsonboj' }
  ];

  const renderPlatformIcon = (name: string) => {
    switch (name) {
      case 'Facebook':
        return (
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current text-[#7DD3FC]" aria-hidden="true">
            <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12" />
          </svg>
        );
      case 'Instagram':
        return (
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current text-pink-300" aria-hidden="true">
            <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4zm9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3" />
          </svg>
        );
      case 'TikTok':
        return (
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current text-white" aria-hidden="true">
            <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.76a8.18 8.18 0 0 0 4.76 1.52V6.84a4.84 4.84 0 0 1-1-.15" />
          </svg>
        );
      case 'X':
        return (
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current text-white" aria-hidden="true">
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
          </svg>
        );
      case 'Pinterest':
        return (
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current text-rose-300" aria-hidden="true">
            <path d="M12 2C6.477 2 2 6.477 2 12c0 4.237 2.636 7.855 6.356 9.312-.088-.791-.167-2.005.035-2.868.181-.78 1.172-4.97 1.172-4.97s-.299-.6-.299-1.486c0-1.39.806-2.428 1.81-2.428.852 0 1.264.64 1.264 1.408 0 .858-.546 2.14-.828 3.33-.236.995.5 1.807 1.48 1.807 1.778 0 3.144-1.874 3.144-4.58 0-2.393-1.72-4.068-4.176-4.068-2.845 0-4.516 2.135-4.516 4.34 0 .859.331 1.781.745 2.281a.3.3 0 0 1 .069.288l-.278 1.133c-.044.183-.145.223-.335.134-1.249-.581-2.03-2.407-2.03-3.874 0-3.154 2.292-6.052 6.608-6.052 3.469 0 6.165 2.473 6.165 5.776 0 3.447-2.173 6.22-5.19 6.22-1.013 0-1.965-.525-2.291-1.148l-.623 2.378c-.226.869-.835 1.958-1.244 2.621.937.29 1.931.446 2.962.446 5.523 0 10-4.477 10-10S17.523 2 12 2" />
          </svg>
        );
      case 'Behance':
      default:
        return (
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current text-[#9EC0FF]" aria-hidden="true">
            <path d="M9.7 11.4c.9-.4 1.4-1.2 1.4-2.2 0-1.9-1.4-2.9-3.7-2.9H2v11.4h5.6c2.5 0 4.1-1.2 4.1-3.3 0-1.4-.7-2.5-2-3m-5.1-3h2.4c1 0 1.6.4 1.6 1.2s-.6 1.2-1.6 1.2H4.6zm2.6 7.2H4.6v-2.8h2.7c1.1 0 1.8.5 1.8 1.4 0 1-.7 1.4-1.9 1.4M19.8 7.5h-4.7v1.4h4.7zm-2.3 2.1c-2.6 0-4.4 1.9-4.4 4.5s1.8 4.4 4.5 4.4c1.9 0 3.4-.9 4-2.4h-2.1c-.4.5-.9.8-1.8.8-1.3 0-2.1-.7-2.2-2h6.3c.1-.3.1-.6.1-.9 0-2.6-1.7-4.4-4.4-4.4m-2 3.5c.2-1.1 1-1.8 2.1-1.8s1.9.7 2.1 1.8z" />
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
      className="bg-[#02113B] text-[#D7E3FC] border-t border-white/14 pt-8 sm:pt-9 pb-16 sm:pb-6 text-left"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-6 lg:gap-8 pb-6 border-b border-white/12 items-start">
          {/* Column 1: Brand Identity & All 6 Verified Social Profiles */}
          <div className="sm:col-span-2 lg:col-span-4 space-y-3">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                navigate('/');
              }}
              className="inline-flex items-center gap-2.5 w-fit min-h-[44px]"
            >
              <img
                src={OWNER_CONTACT.logoUrl}
                alt="WhizwayDigit logo"
                className="h-7 w-7 object-cover rounded bg-white p-0.5 shrink-0"
              />
              <span className="font-display font-extrabold text-xl text-white uppercase tracking-wide">
                WhizwayDigit
              </span>
            </a>

            <p className="text-sm text-[#CBD8F6] leading-relaxed max-w-sm">
              Shopify store design, conversion rate optimization, and retention automation led 1-on-1 by Samson Bojesomo.
            </p>

            <div className="flex flex-wrap gap-2 pt-0.5">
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

          {/* Column 2: Explore Navigation */}
          <div className="lg:col-span-2 space-y-2">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#9EC0FF]">
              Explore
            </h3>
            <ul className="space-y-0">
              {navLinks.map((link) => (
                <li key={link.path}>
                  <a
                    href={link.path}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(link.path);
                    }}
                    className="compact-control py-1.5 inline-flex items-center text-sm font-medium text-[#D7E3FC] hover:text-white transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Core Services */}
          <div className="lg:col-span-2 space-y-2">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#9EC0FF]">
              Services
            </h3>
            <ul className="space-y-0">
              {coreCapabilities.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.path}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(item.path);
                    }}
                    className="compact-control py-1.5 inline-flex items-center text-sm font-medium text-[#D7E3FC] hover:text-white transition-colors"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Compact Direct Contact Card */}
          <div className="sm:col-span-2 lg:col-span-4">
            <div className="rounded-xl bg-[#041A54] border border-white/14 p-4 sm:p-5 space-y-3">
              <div className="space-y-1">
                <h3 className="font-display font-bold text-lg uppercase tracking-wide text-white">
                  Ready to lift store conversions?
                </h3>
                <p className="text-xs sm:text-sm text-[#CBD8F6] leading-relaxed">
                  Send your store URL for a free CRO review or book a quick call.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 pt-0.5">
                <a
                  href="/book"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/book');
                  }}
                  className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2 bg-[#D4262C] hover:bg-[#B81E24] text-white font-display font-bold text-sm uppercase tracking-wider rounded-lg transition-colors whitespace-nowrap"
                >
                  <span>Book a free call</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>

                <a
                  href={`mailto:${OWNER_CONTACT.email}`}
                  className="min-h-[44px] inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#02113B] border border-white/12 hover:border-white/25 text-xs sm:text-sm text-[#D7E3FC] hover:text-white transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#D4262C] shrink-0" aria-hidden="true" />
                  <span>{OWNER_CONTACT.email}</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Legal Row (with clearance for floating sticky buttons) */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-2 text-xs text-[#9CB4E4] sm:pr-44">
          <p>Copyright © {new Date().getFullYear()} WhizwayDigit. All rights reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1">
            {legalLinks.map((link) => (
              <a
                key={link.path}
                href={link.path}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(link.path);
                }}
                className="compact-control py-1 inline-flex items-center hover:text-white transition-colors"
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
