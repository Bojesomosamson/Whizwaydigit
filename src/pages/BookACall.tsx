import React, { useState } from 'react';
import { useRouter } from '../context/RouterContext';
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

export default function BookACall() {
  const { navigate } = useRouter();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [storeUrl, setStoreUrl] = useState('');
  const [biggestProblem, setBiggestProblem] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (honeypot.trim() !== '') {
      navigate('/thank-you');
      return;
    }
    if (!name.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!biggestProblem.trim()) {
      setError('Please tell me what problem you want to fix on your Shopify store.');
      return;
    }

    setSubmitting(true);

    try {
      const response = await fetch('/api/audit-request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          whatsapp: whatsapp.trim(),
          storeUrl: storeUrl.trim(),
          biggestProblem: biggestProblem.trim(),
          honeypot
        })
      });

      if (!response.ok) {
        const errBody = await response.json().catch(() => ({}));
        throw new Error(errBody.error || 'Could not send request. Please try again or use WhatsApp.');
      }

      const subject = `Free Shopify Store Audit Request — ${name.trim()}`;
      const bodyText = `Name: ${name.trim()}\nEmail: ${email.trim()}\nWhatsApp: ${
        whatsapp.trim() || 'Not provided'
      }\nShopify Store URL: ${storeUrl.trim() || 'Not provided'}\nBiggest Problem: ${biggestProblem.trim()}`;

      const mailtoUrl = `mailto:${OWNER_CONTACT.email}?subject=${encodeURIComponent(
        subject
      )}&body=${encodeURIComponent(bodyText)}`;
      const gmailWebUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
        OWNER_CONTACT.email
      )}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyText)}`;
      const whatsappPrefill = `${OWNER_CONTACT.whatsappUrl}?text=${encodeURIComponent(
        `Hi Samson, I just sent an audit request for ${storeUrl.trim() || 'my Shopify store'}. Problem: ${biggestProblem.trim()}`
      )}`;

      localStorage.setItem(
        'latest_inquiry_mail_data',
        JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          storeUrl: storeUrl.trim(),
          biggestProblem: biggestProblem.trim(),
          mailtoUrl,
          gmailWebUrl,
          whatsappPrefill
        })
      );

      navigate('/thank-you');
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
            Free Shopify Store Audit &amp; Call
          </span>
          <h1 className="font-display font-bold text-3xl sm:text-5xl text-[var(--text-primary)] tracking-tight">
            Book a free call or send your store URL
          </h1>
          <p className="text-base text-[var(--text-secondary)] leading-relaxed">
            Tell me what is holding your Shopify store back. I review every request personally and reply straight to your email or WhatsApp.
          </p>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Request Form */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-7 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-6 sm:p-8 space-y-5 relative"
          >
            <h2 className="font-display font-bold text-2xl">
              Request a free store review
            </h2>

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
              <span>{submitting ? 'Sending request...' : 'Send audit request'}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </form>

          {/* Direct Channels Sidebar */}
          <aside className="lg:col-span-5 space-y-5">
            <div className="rounded-2xl bg-[#041A54] text-white border border-white/15 p-6 space-y-4">
              <span className="font-mono text-xs font-bold uppercase text-[#9EC0FF]">
                Prefer a direct chat?
              </span>
              <h2 className="font-display font-bold text-xl">
                Talk directly with Samson
              </h2>
              <p className="text-sm text-[#D7E3FC] leading-relaxed">
                Send a message straight to WhatsApp or Gmail, or open my Calendly booking link.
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

                <a
                  href={OWNER_CONTACT.calendlyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[48px] w-full px-4 py-3 rounded-xl bg-[#D4262C] hover:bg-[#B81E24] text-white font-display font-bold text-sm flex items-center justify-between"
                >
                  <span className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" aria-hidden="true" />
                    <span>Open Calendly link</span>
                  </span>
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-6 space-y-4">
              <div className="space-y-1">
                <h3 className="font-display font-bold text-base text-white">
                  What happens next — 100% Conversion Audit Process
                </h3>
                <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                  Checking your storefront alone only shows surface issues. A complete CRO audit pairs visual UX checks with real store analytics so we pinpoint every leak and fix it accurately.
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
                    <strong className="text-white">Storefront &amp; Buying Path Audit:</strong> I test your mobile homepage, product pages, cart drawer, and page speed side by side with the data to catch every blockage.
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
