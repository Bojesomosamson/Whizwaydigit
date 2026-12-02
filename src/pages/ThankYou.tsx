import React, { useEffect, useState } from 'react';
import { useRouter } from '../context/RouterContext';
import { OWNER_CONTACT } from '../data/creator_profiles';
import { CheckCircle2, ArrowRight, Mail, MessageCircle } from 'lucide-react';

export default function ThankYou() {
  const { navigate } = useRouter();
  const [mailData, setMailData] = useState<{
    name?: string;
    storeUrl?: string;
    mailtoUrl?: string;
    gmailWebUrl?: string;
    whatsappPrefill?: string;
  } | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('latest_inquiry_mail_data');
      if (saved) setMailData(JSON.parse(saved));
    } catch {
      // ignore storage errors
    }
  }, []);

  const gmailUrl =
    mailData?.gmailWebUrl ||
    `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(OWNER_CONTACT.email)}`;
  const mailtoUrl = mailData?.mailtoUrl || `mailto:${OWNER_CONTACT.email}`;
  const whatsappUrl =
    mailData?.whatsappPrefill ||
    `${OWNER_CONTACT.whatsappUrl}?text=${encodeURIComponent('Hi Samson, I just submitted an audit request.')}`;

  return (
    <div className="min-h-[70vh] bg-[var(--bg-page)] text-[var(--text-primary)] flex items-center justify-center py-20 px-4 text-center">
      <div className="max-w-xl w-full rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-8 sm:p-12 space-y-6 shadow-xl">
        <CheckCircle2 className="w-14 h-14 text-emerald-400 mx-auto" aria-hidden="true" />
        <div className="space-y-2">
          <h1 className="font-display font-bold text-3xl text-[var(--text-primary)]">
            Request received
          </h1>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
            Thanks{mailData?.name ? `, ${mailData.name}` : ''}. I have logged your store request and will review it directly. If you want to follow up right away, pick a channel below:
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center justify-center gap-1.5"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
          <a
            href={gmailUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] px-4 py-2.5 rounded-xl bg-[#D4262C] hover:bg-[#B81E24] text-white text-xs font-bold flex items-center justify-center gap-1.5"
          >
            <Mail className="w-4 h-4" aria-hidden="true" />
            <span>Open Gmail</span>
          </a>
          <a
            href={mailtoUrl}
            className="min-h-[44px] px-4 py-2.5 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)] text-[var(--text-primary)] text-xs font-bold flex items-center justify-center"
          >
            Mail app
          </a>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-3 border-t border-[var(--border-subtle)]">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#041A54] text-white text-xs font-bold cursor-pointer"
          >
            Back to home
          </button>
          <button
            type="button"
            onClick={() => navigate('/work')}
            className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <span>See my work</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
