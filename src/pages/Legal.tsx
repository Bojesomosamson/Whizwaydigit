import React from 'react';
import { useRouter } from '../context/RouterContext';
import { OWNER_CONTACT } from '../data/creator_profiles';

export default function Legal() {
  const { state } = useRouter();

  let pageTitle = 'Legal Information';
  let bodyContent = <p>Policy details.</p>;

  if (state.page === 'privacy-policy') {
    pageTitle = 'Privacy Policy';
    bodyContent = (
      <div className="space-y-5">
        <p>Last updated: December 1, 2026</p>
        <p>
          WhizwayDigit is operated by Samson Bojesomo ({OWNER_CONTACT.email}). I only collect the contact details you submit through the audit and call request form (your name, email, optional WhatsApp number, store URL, and message).
        </p>
        <h2 className="font-display font-bold text-lg text-[var(--text-primary)] pt-2">
          How I use your details
        </h2>
        <p>
          Your information is used strictly to review your Shopify store and reply to your inquiry. I never sell or share client information with third-party data brokers.
        </p>
      </div>
    );
  }

  if (state.page === 'terms-conditions') {
    pageTitle = 'Terms & Conditions';
    bodyContent = (
      <div className="space-y-5">
        <p>Last updated: December 1, 2026</p>
        <p>
          By using this website or requesting a Shopify project quote from WhizwayDigit, you agree to the basic terms below.
        </p>
        <h2 className="font-display font-bold text-lg text-[var(--text-primary)] pt-2">
          Project scopes &amp; ownership
        </h2>
        <p>
          Every paid project has a written scope, timeline, and payment milestone agreed upon before work starts. Once final payment clears, you own the Shopify theme changes and design files created for your store.
        </p>
      </div>
    );
  }

  if (state.page === 'refund-policy') {
    pageTitle = 'Refund Policy';
    bodyContent = (
      <div className="space-y-5">
        <p>Last updated: December 1, 2026</p>
        <p>
          Work is scoped in clear milestones. If you cancel before staging build work begins, unused milestone deposits are refunded minus time already spent on audits or Figma layouts.
        </p>
      </div>
    );
  }

  if (state.page === 'cookies-policy') {
    pageTitle = 'Cookies Policy';
    bodyContent = (
      <div className="space-y-5">
        <p>Last updated: December 1, 2026</p>
        <p>
          This site uses basic browser storage only to remember blog drafts you create locally and session display state.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-[var(--bg-page)] text-[var(--text-primary)] py-16 sm:py-24 text-left">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-6">
        <div className="border-b border-[var(--border-subtle)] pb-5 space-y-1">
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#D4262C]">
            WhizwayDigit
          </span>
          <h1 className="font-display font-bold text-3xl sm:text-4xl text-[var(--text-primary)]">
            {pageTitle}
          </h1>
        </div>
        <div className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
          {bodyContent}
        </div>
      </div>
    </div>
  );
}
