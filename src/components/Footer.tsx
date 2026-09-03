import React, { useState } from 'react';
import { useRouter } from '../context/RouterContext';
import { 
  ChevronRight, 
  Mail, 
  CheckCircle2, 
  AlertCircle 
} from 'lucide-react';

export default function Footer() {
  const { navigate } = useRouter();
  const [email, setEmail] = useState('');
  const [subStatus, setSubStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      setSubStatus('error');
      return;
    }
    setSubStatus('success');

    // WhatsApp Direct Message Integration on subscribe
    const message = encodeURIComponent(`Hello Samson B, I joined your private newsletter with my email: ${email}`);
    const whatsappUrl = `https://wa.me/2348115288446?text=${message}`;
    window.open(whatsappUrl, '_blank');

    setEmail('');
    setTimeout(() => setSubStatus('idle'), 5000);
  };

  const quickLinks = [
    { name: 'About Samson B', path: '/about' },
    { name: 'Services Overview', path: '/services' },
    { name: 'Portfolio Grid', path: '/portfolio' },
    { name: 'Case Studies', path: '/case-studies' },
    { name: 'Client Reviews', path: '/reviews' },
    { name: 'Pricing & Packages', path: '/pricing' },
    { name: 'FAQ & Contact', path: '/contact' },
  ];

  const legalLinks = [
    { name: 'Privacy Policy', path: '/privacy-policy' },
    { name: 'Terms & Conditions', path: '/terms-conditions' },
    { name: 'Refund Policy', path: '/refund-policy' },
    { name: 'Cookies Policy', path: '/cookies-policy' }
  ];

  const socialLinks = [
    {
      name: 'X (Twitter)',
      url: 'https://x.com/bojesomo_samson',
      icon: (
        <svg className="w-4 h-4 fill-current text-slate-200 group-hover:text-white transition-colors" viewBox="0 0 24 24">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
        </svg>
      )
    },
    {
      name: 'LinkedIn',
      url: 'https://www.linkedin.com/in/samson-b-shopify-cro-specialist-a82937295/',
      icon: (
        <svg className="w-4 h-4 fill-current text-sky-400 group-hover:text-white transition-colors" viewBox="0 0 24 24">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.25V10.9H6.46M7.86 6.72a1.47 1.47 0 1 0 0 2.94 1.47 1.47 0 0 0 0-2.94z"/>
        </svg>
      )
    },
    {
      name: 'Instagram',
      url: 'https://www.instagram.com/whizwaydigit01/',
      icon: (
        <svg className="w-4 h-4 fill-none stroke-pink-400 group-hover:stroke-white stroke-2 transition-colors" viewBox="0 0 24 24">
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
        </svg>
      )
    },
    {
      name: 'Facebook',
      url: 'https://web.facebook.com/profile.php?id=61585088550588',
      icon: (
        <svg className="w-4 h-4 fill-current text-blue-500 group-hover:text-white transition-colors" viewBox="0 0 24 24">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
        </svg>
      )
    },
    {
      name: 'TikTok',
      url: 'https://www.tiktok.com/@whizwaydigit',
      icon: (
        <svg className="w-4 h-4 fill-current text-cyan-300 group-hover:text-white transition-colors" viewBox="0 0 24 24">
          <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.27 1.76-.23 1.05.12 2.19.88 2.91.73.74 1.84 1.08 2.87.87 1.13-.19 2.1-.98 2.52-2.03.22-.53.33-1.11.33-1.68V.02z"/>
        </svg>
      )
    },
    {
      name: 'Behance',
      url: 'https://www.behance.net/samsonboj',
      icon: (
        <svg className="w-4 h-4 fill-current text-indigo-400 group-hover:text-white transition-colors" viewBox="0 0 24 24">
          <path d="M22 7h-7V5h7v2zm1.726 10c-.442 1.297-2.029 3-4.813 3-3.035 0-5.213-2.039-5.213-5.32 0-3.219 2.053-5.38 4.981-5.38 2.937 0 4.706 2.062 4.706 5.125 0 .398-.027.836-.076 1.175H16.48c.118 1.282.973 2.04 2.227 2.04 1.01 0 1.76-.39 2.094-1.04h2.925zM16.51 13.2h4.532c-.11-.937-.803-1.558-1.99-1.558-1.177 0-2.221.603-2.542 1.558zM8.91 13.52c.983-.39 1.59-1.18 1.59-2.31 0-1.87-1.49-2.71-3.86-2.71H0V20h6.81c2.47 0 4.19-.99 4.19-3.05 0-1.44-.81-2.43-2.09-2.83zM3.23 10.3h3.04c.89 0 1.45.36 1.45 1.08 0 .74-.56 1.13-1.45 1.13H3.23V10.3zm3.28 7.82H3.23v-2.56h3.28c.98 0 1.58.39 1.58 1.25 0 .89-.6 1.31-1.58 1.31z"/>
        </svg>
      )
    },
    {
      name: 'Upwork',
      url: 'https://www.upwork.com/freelancers/~014763bef730442a8f?mp_source=share',
      icon: (
        <svg className="w-4 h-4 fill-current text-emerald-400 group-hover:text-white transition-colors" viewBox="0 0 24 24">
          <path d="M18.561 13.158c-1.102 0-2.135-.467-3.074-1.227l.228-1.076.008-.042c.396-2.026 1.3-3.067 2.838-3.067 1.117 0 1.942.871 1.942 2.068 0 1.848-1.01 3.344-1.942 3.344zm0-7.391c-2.909 0-4.782 1.889-5.466 4.673-1.037-.922-1.782-2.222-2.198-3.791H8.503v5.626c0 1.637-.622 2.502-1.847 2.502-1.225 0-1.847-.865-1.847-2.502V6.649H2.339v5.626c0 3.328 1.902 4.908 4.317 4.908 2.415 0 4.195-1.58 4.195-4.908V10.87c.451 1.258 1.205 2.378 2.194 3.238l-1.391 6.551h2.518l1.018-4.793c1.078.694 2.274 1.05 3.371 1.05 2.768 0 4.453-2.213 4.453-5.32 0-3.328-1.921-5.83-4.453-5.83z"/>
        </svg>
      )
    },
    {
      name: 'Contra',
      url: 'https://contra.com/bojesomosamson_7r8j3ji9/work?r=bojesomosamson_7r8j3ji9&redirectTo=%2Fbojesomosamson_7r8j3ji9%3FstartInquiry%3Dtrue',
      icon: (
        <svg className="w-4 h-4 fill-current text-amber-400 group-hover:text-white transition-colors" viewBox="0 0 24 24">
          <path d="M12 0L14.59 8.41L23 11L14.59 13.59L12 22L9.41 13.59L1 11L9.41 8.41L12 0Z"/>
        </svg>
      )
    }
  ];

  return (
    <footer id="app-footer" className="bg-brand-dark border-t border-white/5 pt-16 pb-8 text-slate-300 text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Main Grid: 3 Balanced Columns (Brand/Socials, Navigation, Newsletter) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/5">
          
          {/* Column 1: Brand & Social Icons (5 cols) */}
          <div className="lg:col-span-5 space-y-5">
            <div
              onClick={() => navigate('/')}
              className="flex flex-col cursor-pointer group select-none w-fit"
            >
              <span className="font-display font-black text-2xl sm:text-3xl text-white tracking-tight leading-none group-hover:text-cyan-400 transition-colors duration-200">
                WhizwayDigit
              </span>
              <span className="font-mono text-[9px] sm:text-[10px] text-cyan-400 font-extrabold tracking-[0.24em] uppercase leading-none mt-1">
                BY SAMSON B
              </span>
            </div>
            
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-md">
              Helping businesses grow globally with high-converting websites, Shopify architectures, custom React systems, and search optimizations.
            </p>

            {/* Social Icons Row with official URLs */}
            <div className="flex flex-wrap items-center gap-2 pt-2">
              {socialLinks.map((item) => (
                <a
                  key={item.name}
                  href={item.url}
                  target="_blank"
                  rel="noreferrer"
                  title={item.name}
                  className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 hover:bg-brand-primary hover:border-brand-primary transition-all duration-200 flex items-center justify-center group cursor-pointer shadow-sm"
                >
                  {item.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Navigation Links (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-display font-semibold text-xs text-slate-200 uppercase tracking-wider">
              Navigation
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <div
                    onClick={() => navigate(link.path)}
                    className="text-xs sm:text-sm text-slate-400 hover:text-cyan-300 cursor-pointer flex items-center gap-1 group transition-colors duration-150"
                  >
                    <ChevronRight className="w-3.5 h-3.5 text-slate-500 opacity-0 -ml-3 group-hover:opacity-100 group-hover:translate-x-3 transition-all duration-200" />
                    <span className="group-hover:translate-x-1.5 transition-transform duration-200">{link.name}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Weekly Strategies Newsletter (4 cols) */}
          <div className="lg:col-span-4 space-y-3">
            <h3 className="font-mono text-xs font-extrabold text-white uppercase tracking-wider">
              WEEKLY STRATEGIES
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed font-sans">
              Subscribe to the private newsletter by Samson B and get cutting-edge speed and CRO audits directly in your inbox.
            </p>

            <form onSubmit={handleSubscribe} className="pt-1 space-y-2">
              <div className="flex items-center bg-slate-900 border border-white/10 rounded-xl p-1 focus-within:border-brand-primary transition-all">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your work email"
                  className="w-full bg-transparent border-none px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none"
                  required
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs rounded-lg flex items-center gap-1.5 shrink-0 transition-colors cursor-pointer shadow-md"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Join</span>
                </button>
              </div>

              {subStatus === 'success' && (
                <div className="text-xs text-emerald-400 flex items-center gap-1.5 animate-fade-in">
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                  <span>Subscribed! Opening WhatsApp...</span>
                </div>
              )}
              {subStatus === 'error' && (
                <div className="text-xs text-rose-400 flex items-center gap-1.5 animate-fade-in">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>Please enter a valid work email.</span>
                </div>
              )}
            </form>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-2 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          
          <div className="text-center md:text-left space-y-1">
            <p>© 2026 WhizwayDigit. All rights reserved.</p>
            <p className="text-[10px]">
              Founder: <span className="text-slate-400 font-medium">Samson Bojesomo</span> | WhizwayDigit
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            {legalLinks.map((link) => (
              <div
                key={link.name}
                onClick={() => navigate(link.path)}
                className="hover:text-slate-300 cursor-pointer transition-colors"
              >
                {link.name}
              </div>
            ))}
          </div>

        </div>

      </div>
    </footer>
  );
}
