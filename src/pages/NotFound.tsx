import React from 'react';
import { ArrowRight, PhoneCall } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-[65vh] bg-[var(--bg-page)] text-[var(--text-primary)] flex items-center justify-center py-20 px-4 text-center">
      <div className="max-w-md w-full rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-8 sm:p-10 space-y-6 shadow-xl">
        <div className="space-y-2">
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#D4262C]">
            404 — Page not found
          </span>
          <h1 className="font-display font-bold text-2xl sm:text-3xl text-[var(--text-primary)]">
            This page has moved or does not exist
          </h1>
          <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
            Head back to the homepage, explore my Shopify work, or book a free store review call.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <a
            href="/"
            className="min-h-[44px] px-5 py-2.5 bg-[var(--bg-page)] border border-[var(--border-subtle)] hover:border-[#D4262C] text-[var(--text-primary)] font-bold text-sm rounded-xl inline-flex items-center justify-center"
          >
            Home
          </a>
          <a
            href="/work"
            className="min-h-[44px] px-5 py-2.5 bg-[var(--bg-page)] border border-[var(--border-subtle)] hover:border-[#D4262C] text-[var(--text-primary)] font-bold text-sm rounded-xl inline-flex items-center gap-1.5"
          >
            <span>Work</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
          <a
            href="/book"
            className="min-h-[44px] px-5 py-2.5 bg-[#D4262C] hover:bg-[#B81E24] text-white font-bold text-sm rounded-xl inline-flex items-center gap-1.5"
          >
            <PhoneCall className="w-4 h-4" aria-hidden="true" />
            <span>Book a call</span>
          </a>
        </div>
      </div>
    </div>
  );
}
