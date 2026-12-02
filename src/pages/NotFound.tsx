import React from 'react';
import { useRouter } from '../context/RouterContext';
import { ArrowRight } from 'lucide-react';

export default function NotFound() {
  const { navigate } = useRouter();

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
            Head back to the homepage or browse my Shopify work and services below.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="min-h-[44px] px-5 py-2.5 bg-[#D4262C] hover:bg-[#B81E24] text-white font-bold text-sm rounded-xl cursor-pointer"
          >
            Back to home
          </button>
          <button
            type="button"
            onClick={() => navigate('/work')}
            className="min-h-[44px] px-5 py-2.5 bg-[var(--bg-page)] border border-[var(--border-subtle)] text-[var(--text-primary)] font-bold text-sm rounded-xl inline-flex items-center gap-1.5 cursor-pointer"
          >
            <span>See my work</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
