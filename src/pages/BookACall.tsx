import React, { useEffect, useRef, useState } from 'react';
import { OWNER_CONTACT } from '../data/creator_profiles';
import {
  Calendar,
  Mail,
  MessageCircle,
  ExternalLink,
  AlertCircle,
  CheckCircle2,
  ArrowRight
} from 'lucide-react';

declare global {
  interface Window {
    Calendly?: {
      initInlineWidget?: (opts: { url: string; parentElement: HTMLElement }) => void;
    };
  }
}

const CALENDLY_WIDGET_SCRIPT = 'https://assets.calendly.com/assets/external/widget.js';

export default function BookACall() {
  const calendlyContainerRef = useRef<HTMLDivElement | null>(null);
  const calendlyMountRef = useRef<HTMLDivElement | null>(null);
  const [calendlyActivated, setCalendlyActivated] = useState(false);
  const [calendlyReady, setCalendlyReady] = useState(false);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [storeUrl, setStoreUrl] = useState('');
  const [biggestProblem, setBiggestProblem] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedDetails, setSubmittedDetails] = useState<{
    name: string;
    storeUrl: string;
    mailtoUrl: string;
    gmailWebUrl: string;
    whatsappPrefill: string;
  } | null>(null);

  // Lazy-load the official Calendly inline widget script when visible
  useEffect(() => {
    const el = calendlyContainerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setCalendlyActivated(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setCalendlyActivated(true);
          observer.disconnect();
        }
      },
      { rootMargin: '200px' }
    );
    observer.observe(el);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!calendlyActivated || !calendlyMountRef.current) return;

    const mountEl = calendlyMountRef.current;
    const initWidget = () => {
      if (window.Calendly?.initInlineWidget && mountEl) {
        mountEl.innerHTML = '';
        window.Calendly.initInlineWidget({
          url: `${OWNER_CONTACT.calendlyUrl}?hide_gdpr_banner=1`,
          parentElement: mountEl
        });
        setCalendlyReady(true);
      }
    };

    if (window.Calendly?.initInlineWidget) {
      initWidget();
      return;
    }

    const existingScript = document.querySelector<HTMLScriptElement>(
      `script[src="${CALENDLY_WIDGET_SCRIPT}"]`
    );
    if (existingScript) {
      const onLoad = () => initWidget();
      existingScript.addEventListener('load', onLoad);
      return () => existingScript.removeEventListener('load', onLoad);
    }

    const script = document.createElement('script');
    script.src = CALENDLY_WIDGET_SCRIPT;
    script.async = true;
    script.onload = () => initWidget();
    document.body.appendChild(script);
  }, [calendlyActivated]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (honeypot.trim() !== '') {
      setSubmittedDetails({
        name: name.trim() || 'there',
        storeUrl: storeUrl.trim(),
        mailtoUrl: `mailto:${OWNER_CONTACT.email}`,
        gmailWebUrl: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(OWNER_CONTACT.email)}`,
        whatsappPrefill: OWNER_CONTACT.whatsappUrl
      });
      return;
    }
    if (!name.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!biggestProblem.trim()) {
      setError('Please tell me what problem you want to fix on your Shopify store.');
      return;
    }

    setSubmitting(true);

    const payload = {
      name: name.trim(),
      email: email.trim(),
      whatsapp: whatsapp.trim(),
      storeUrl: storeUrl.trim(),
      biggestProblem: biggestProblem.trim()
    };

    try {
      let submitted = false;

      // Primary submission target: Netlify Forms URL-encoded POST
      const formBody = new URLSearchParams({
        'form-name': 'audit-request',
        website_fax: honeypot,
        ...payload
      }).toString();

      try {
        const netlifyRes = await fetch('/', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: formBody
        });
        if (netlifyRes.ok) {
          submitted = true;
        }
      } catch {
        // Ignore network error here and fall back to Express API below
      }

      // Secondary / local Express API fallback when not handled by Netlify edge
      if (!submitted) {
        const apiRes = await fetch('/api/audit-request', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            ...payload,
            honeypot
          })
        });

        if (!apiRes.ok) {
          const errBody = await apiRes.json().catch(() => ({}));
          throw new Error(
            errBody.error || 'Could not send request. Please try again or use WhatsApp.'
          );
        }
        submitted = true;
      }

      if (!submitted) {
        throw new Error('Could not send request. Please try again or message me on WhatsApp.');
      }

      const subject = `Free Shopify Store Audit Request — ${payload.name}`;
      const bodyText = `Name: ${payload.name}\nEmail: ${payload.email}\nWhatsApp: ${
        payload.whatsapp || 'Not provided'
      }\nShopify Store URL: ${payload.storeUrl || 'Not provided'}\nBiggest Problem: ${payload.biggestProblem}`;

      const mailtoUrl = `mailto:${OWNER_CONTACT.email}?subject=${encodeURIComponent(
        subject
      )}&body=${encodeURIComponent(bodyText)}`;
      const gmailWebUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
        OWNER_CONTACT.email
      )}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyText)}`;
      const whatsappPrefill = `${OWNER_CONTACT.whatsappUrl}?text=${encodeURIComponent(
        `Hi Samson, I just sent an audit request for ${payload.storeUrl || 'my Shopify store'}. Problem: ${payload.biggestProblem}`
      )}`;

      try {
        localStorage.setItem(
          'latest_inquiry_mail_data',
          JSON.stringify({
            name: payload.name,
            email: payload.email,
            storeUrl: payload.storeUrl,
            biggestProblem: payload.biggestProblem,
            mailtoUrl,
            gmailWebUrl,
            whatsappPrefill
          })
        );
      } catch {
        // Ignore storage restrictions
      }

      setSubmittedDetails({
        name: payload.name,
        storeUrl: payload.storeUrl,
        mailtoUrl,
        gmailWebUrl,
        whatsappPrefill
      });
      setName('');
      setEmail('');
      setWhatsapp('');
      setStoreUrl('');
      setBiggestProblem('');
    } catch (err: any) {
      setError(err.message || 'Something went wrong. You can also message me directly on WhatsApp.');
    } finally {
      setSubmitting(false);
    }
  };

  const quickWhatsappUrl = `${OWNER_CONTACT.whatsappUrl}?text=${encodeURIComponent(
    'Hi Samson, I would like to book a free call or get an audit for my Shopify store.'
  )}`;

  return (
    <div className="bg-[var(--bg-page)] text-[var(--text-primary)] py-14 sm:py-20 text-left">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <section className="max-w-3xl space-y-3">
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#D4262C]">
            Free Shopify CRO Call &amp; Store Audit
          </span>
          <h1 className="font-display font-bold text-3xl sm:text-5xl text-[var(--text-primary)] tracking-tight">
            Book a free 30-minute call or send your store
          </h1>
          <p className="text-base text-[var(--text-secondary)] leading-relaxed">
            Pick a time directly on my calendar below, or send your store URL first and I will audit your mobile pages alongside Shopify Analytics &amp; GA4 before we speak.
          </p>
        </section>

        {/* PRIMARY BOOKING OPTION: Inline Calendly Embed */}
        <section
          ref={calendlyContainerRef}
          aria-labelledby="calendly-booking-heading"
          className="rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] overflow-hidden"
        >
          <div className="p-6 sm:p-8 border-b border-white/12 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#9EC0FF]">
                Option 01 · Instant Booking
              </span>
              <h2
                id="calendly-booking-heading"
                className="font-display font-bold text-2xl sm:text-3xl text-white"
              >
                Pick a time on Calendly
              </h2>
              <p className="text-sm text-[#D7E3FC]">
                30-minute live review of your Shopify store, product pages, speed, and conversion leaks.
              </p>
            </div>
            <a
              href={OWNER_CONTACT.calendlyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-white font-display font-bold text-xs sm:text-sm inline-flex items-center gap-2 shrink-0 whitespace-nowrap"
            >
              <Calendar className="w-4 h-4" aria-hidden="true" />
              <span>Open in new tab</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="bg-white relative min-h-[680px]">
            {!calendlyReady && (
              <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center bg-[#02113B] text-white space-y-4">
                <div
                  className="w-8 h-8 rounded-full border-2 border-[#D4262C] border-t-transparent animate-spin"
                  aria-hidden="true"
                />
                <p className="text-sm text-[#D7E3FC]">Loading booking calendar…</p>
                <a
                  href={OWNER_CONTACT.calendlyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#D4262C] hover:bg-[#B81E24] text-white font-display font-bold text-sm inline-flex items-center gap-2"
                >
                  <span>Open Calendly directly</span>
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            )}
            <div
              ref={calendlyMountRef}
              data-url={`${OWNER_CONTACT.calendlyUrl}?hide_gdpr_banner=1`}
              className="w-full min-w-[320px] h-[680px]"
            />
          </div>
        </section>

        {/* SECONDARY OPTION: Prefer to send your store first? */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <form
            name="audit-request"
            method="POST"
            data-netlify="true"
            netlify-honeypot="website_fax"
            onSubmit={handleSubmit}
            className="lg:col-span-7 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-6 sm:p-8 space-y-5 relative"
          >
            <input type="hidden" name="form-name" value="audit-request" />

            <div className="space-y-1">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#9EC0FF]">
                Option 02 · Async Review
              </span>
              <h2 className="font-display font-bold text-2xl sm:text-3xl">
                Prefer to send your store first?
              </h2>
              <p className="text-sm text-[var(--text-secondary)]">
                Send your store URL below for a free conversion audit—I review every request personally and reply directly to your email or WhatsApp.
              </p>
            </div>

            {submittedDetails && (
              <div
                role="status"
                className="p-5 rounded-xl bg-emerald-950/60 border border-emerald-500/40 text-emerald-100 space-y-3"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="space-y-1">
                    <p className="font-display font-bold text-base text-white">
                      Audit request received — thanks, {submittedDetails.name}!
                    </p>
                    <p className="text-sm text-emerald-100/90 leading-relaxed">
                      I have received your store details{submittedDetails.storeUrl ? ` (${submittedDetails.storeUrl})` : ''} and will reply directly with prioritized storefront, speed, and analytics fixes.
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2.5 pt-1">
                  <a
                    href={submittedDetails.whatsappPrefill}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[40px] px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold inline-flex items-center gap-1.5"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Follow up on WhatsApp</span>
                  </a>
                  <a
                    href={submittedDetails.gmailWebUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[40px] px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-bold inline-flex items-center gap-1.5"
                  >
                    <Mail className="w-4 h-4" aria-hidden="true" />
                    <span>Open Gmail</span>
                  </a>
                </div>
              </div>
            )}

            {error && (
              <div
                role="alert"
                className="p-4 rounded-xl bg-rose-950/60 border border-rose-500/40 text-rose-200 text-sm flex items-center gap-2.5"
              >
                <AlertCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>{error}</span>
              </div>
            )}

            {/* Off-screen honeypot field for spam bots */}
            <div className="absolute -left-[9999px] top-auto w-px h-px overflow-hidden" aria-hidden="true">
              <label htmlFor="website_fax">Leave this field empty</label>
              <input
                id="website_fax"
                name="website_fax"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="audit-name" className="block text-xs font-bold text-[var(--text-secondary)]">
                  Your name *
                </label>
                <input
                  id="audit-name"
                  name="name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                  className="w-full px-4 py-3 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="audit-email" className="block text-xs font-bold text-[var(--text-secondary)]">
                  Your email *
                </label>
                <input
                  id="audit-email"
                  name="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@yourstore.com"
                  className="w-full px-4 py-3 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="audit-whatsapp" className="block text-xs font-bold text-[var(--text-secondary)]">
                  WhatsApp number (optional)
                </label>
                <input
                  id="audit-whatsapp"
                  name="whatsapp"
                  type="tel"
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value)}
                  placeholder="+1 555 000 0000"
                  className="w-full px-4 py-3 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="audit-store" className="block text-xs font-bold text-[var(--text-secondary)]">
                  Shopify store URL
                </label>
                <input
                  id="audit-store"
                  name="storeUrl"
                  type="text"
                  value={storeUrl}
                  onChange={(e) => setStoreUrl(e.target.value)}
                  placeholder="yourstore.com"
                  className="w-full px-4 py-3 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="audit-problem" className="block text-xs font-bold text-[var(--text-secondary)]">
                What is your biggest problem right now? *
              </label>
              <textarea
                id="audit-problem"
                name="biggestProblem"
                rows={4}
                required
                value={biggestProblem}
                onChange={(e) => setBiggestProblem(e.target.value)}
                placeholder="Example: Visitors click my Meta ads and view products on mobile, but very few reach checkout."
                className="w-full p-4 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="min-h-[48px] w-full sm:w-auto px-7 py-3 bg-[#D4262C] hover:bg-[#B81E24] disabled:opacity-60 text-white font-display font-bold text-sm rounded-xl flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>{submitting ? 'Sending request...' : 'Request a free store review'}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </form>

          {/* Direct Channels & Audit Process Sidebar */}
          <aside className="lg:col-span-5 space-y-5">
            <div className="rounded-2xl bg-[#041A54] text-white border border-white/15 p-6 space-y-4">
              <span className="font-mono text-xs font-bold uppercase text-[#9EC0FF]">
                Prefer a direct chat?
              </span>
              <h2 className="font-display font-bold text-xl">
                Talk directly with Samson
              </h2>
              <p className="text-sm text-[#D7E3FC] leading-relaxed">
                Send a message straight to WhatsApp or email if you have a quick store question before booking.
              </p>

              <div className="space-y-3 pt-1">
                <a
                  href={quickWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[48px] w-full px-4 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-display font-bold text-sm flex items-center justify-between"
                >
                  <span className="flex items-center gap-2">
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Message on WhatsApp</span>
                  </span>
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>

                <a
                  href={`mailto:${OWNER_CONTACT.email}?subject=${encodeURIComponent(
                    'Shopify Store Inquiry — WhizwayDigit'
                  )}`}
                  className="min-h-[48px] w-full px-4 py-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-white font-display font-bold text-sm flex items-center justify-between"
                >
                  <span className="flex items-center gap-2">
                    <Mail className="w-4 h-4" aria-hidden="true" />
                    <span>{OWNER_CONTACT.email}</span>
                  </span>
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-6 space-y-4">
              <div className="space-y-1">
                <h3 className="font-display font-bold text-base text-white">
                  What happens next — Full Conversion Audit Process
                </h3>
                <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                  Checking your storefront alone only shows surface issues. A complete CRO audit pairs visual UX checks with real store analytics so we pinpoint the biggest conversion leaks and fix them accurately.
                </p>
              </div>

              <ol className="space-y-3 text-sm text-[var(--text-secondary)]">
                <li className="flex items-start gap-2.5">
                  <span className="font-mono text-xs font-bold text-[#D4262C] shrink-0 mt-0.5 tabular-nums">
                    01
                  </span>
                  <span>
                    <strong className="text-white">Analytics &amp; Funnel Investigation:</strong> I review Shopify Analytics, Google Analytics 4 (GA4), and Microsoft Clarity to track visitors, sessions, add-to-cart rates, and checkout drop-offs.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="font-mono text-xs font-bold text-[#D4262C] shrink-0 mt-0.5 tabular-nums">
                    02
                  </span>
                  <span>
                    <strong className="text-white">Storefront &amp; Buying Path Audit:</strong> I test your mobile homepage, product pages, cart drawer, and page speed side by side with the data to catch key bottlenecks.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="font-mono text-xs font-bold text-[#D4262C] shrink-0 mt-0.5 tabular-nums">
                    03
                  </span>
                  <span>
                    <strong className="text-white">Prioritized CRO Fix Roadmap:</strong> You receive clear, data-backed fixes you can run right away or have me build directly on staging.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Zero pressure and no automated spam follow-ups.</span>
                </li>
              </ol>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
