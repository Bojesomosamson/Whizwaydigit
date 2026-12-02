import React, { useState } from 'react';
import { useRouter } from '../context/RouterContext';
import { servicesData } from '../data/services';
import { OWNER_CONTACT } from '../data/creator_profiles';
import {
  CheckCircle2,
  PhoneCall,
  MessageCircle,
  ChevronDown,
  ChevronUp
} from 'lucide-react';

export default function Services() {
  const { navigate } = useRouter();
  const [openFaqByService, setOpenFaqByService] = useState<Record<string, number | null>>({});

  const toggleFaq = (serviceId: string, idx: number) => {
    setOpenFaqByService((prev) => ({
      ...prev,
      [serviceId]: prev[serviceId] === idx ? null : idx
    }));
  };

  return (
    <div className="bg-[var(--bg-page)] text-[var(--text-primary)] py-14 sm:py-20 text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Header */}
        <section className="max-w-3xl space-y-4">
          <p className="text-xs font-semibold tracking-wider text-[#D4262C]">
            Shopify Services
          </p>
          <h1 className="font-display font-bold text-3xl sm:text-5xl text-[var(--text-primary)] tracking-tight">
            Seven stages to build, speed up, and grow your Shopify store
          </h1>
          <p className="text-base text-[var(--text-secondary)] leading-relaxed">
            I focus strictly on Shopify and Shopify Plus—from auditing why visitors leave, to building clean Shopify 2.0 themes and Replo pages, to automating store follow-ups.
          </p>

          {/* Quick Jump Links */}
          <div className="flex flex-wrap gap-2 pt-2">
            {servicesData.map((s) => (
              <a
                key={s.id}
                href={`#${s.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById(s.slug)?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="min-h-[40px] px-3.5 py-2 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[#D4262C] text-xs font-semibold text-[var(--text-primary)] inline-flex items-center whitespace-nowrap transition-colors"
              >
                {s.stageNumber}. {s.name}
              </a>
            ))}
          </div>
        </section>

        {/* All 7 Stages */}
        <section className="space-y-8">
          {servicesData.map((service) => {
            const activeFaq = openFaqByService[service.id] ?? null;

            return (
              <article
                key={service.id}
                id={service.slug}
                className="scroll-mt-24 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-6 sm:p-8 space-y-6"
              >
                <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
                  <div className="space-y-3 max-w-3xl">
                    <span className="font-mono text-xs font-semibold text-[#D4262C] tabular-nums">
                      Stage {service.stageNumber}
                    </span>
                    <h2 className="font-display font-bold text-2xl sm:text-3xl text-[var(--text-primary)]">
                      {service.name}
                    </h2>
                    <p className="text-base font-medium text-[var(--text-primary)]">
                      {service.tagline}
                    </p>
                    <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                      {service.fullDescription}
                    </p>
                    <p className="text-xs sm:text-sm text-[var(--text-muted)]">
                      <strong className="text-[var(--text-primary)]">Who it&apos;s for:</strong>{' '}
                      {service.whoItIsFor}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 shrink-0">
                    <button
                      type="button"
                      onClick={() => navigate('/book')}
                      className="min-h-[44px] px-5 py-2.5 bg-[#D4262C] hover:bg-[#B81E24] text-white font-display font-bold text-sm rounded-lg inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
                    >
                      <PhoneCall className="w-4 h-4" aria-hidden="true" />
                      <span>Book a free call</span>
                    </button>
                    <a
                      href={`${OWNER_CONTACT.whatsappUrl}?text=${encodeURIComponent(
                        `Hi Samson, I want to talk about Stage ${service.stageNumber}: ${service.name} for my Shopify store.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[44px] px-4 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-display font-bold text-sm rounded-lg inline-flex items-center gap-2 whitespace-nowrap"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-6 border-t border-[var(--border-subtle)]">
                  {/* What's included */}
                  <div className="lg:col-span-5 space-y-3">
                    <h3 className="font-display font-bold text-sm text-[var(--text-primary)]">
                      What&apos;s included
                    </h3>
                    <ul className="space-y-2.5">
                      {service.included.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]"
                        >
                          <CheckCircle2
                            className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* 3 Steps */}
                  <div className="lg:col-span-7 space-y-3">
                    <h3 className="font-display font-bold text-sm text-[var(--text-primary)]">
                      How it works
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {service.process.map((step) => (
                        <div
                          key={step.step}
                          className="p-4 rounded-lg bg-[var(--bg-page)] border border-[var(--border-subtle)] space-y-1.5"
                        >
                          <span className="font-mono text-xs font-semibold text-[#D4262C] tabular-nums">
                            0{step.step}
                          </span>
                          <h4 className="font-display font-bold text-sm text-[var(--text-primary)]">
                            {step.title}
                          </h4>
                          <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                            {step.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* FAQ */}
                {service.faq.length > 0 && (
                  <div className="pt-2 divide-y divide-[var(--border-subtle)] border-t border-[var(--border-subtle)]">
                    {service.faq.map((faqItem, idx) => {
                      const isOpen = activeFaq === idx;
                      return (
                        <div key={faqItem.question}>
                          <button
                            type="button"
                            onClick={() => toggleFaq(service.id, idx)}
                            aria-expanded={isOpen}
                            className="w-full min-h-[48px] py-3 text-left text-sm font-bold text-[var(--text-primary)] flex items-center justify-between gap-3 cursor-pointer"
                          >
                            <span>{faqItem.question}</span>
                            {isOpen ? (
                              <ChevronUp className="w-4 h-4 shrink-0 text-[#D4262C]" aria-hidden="true" />
                            ) : (
                              <ChevronDown className="w-4 h-4 shrink-0 text-[var(--text-muted)]" aria-hidden="true" />
                            )}
                          </button>
                          {isOpen && (
                            <div className="pb-3 text-sm text-[var(--text-secondary)]">
                              {faqItem.answer}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </article>
            );
          })}
        </section>

        {/* Honest Quote Section */}
        <section className="rounded-2xl bg-[#041A54] text-white border border-white/15 p-8 sm:p-12 space-y-4">
          <p className="text-xs font-semibold tracking-wider text-[#9EC0FF]">
            Pricing &amp; Quotes
          </p>
          <h2 className="font-display font-bold text-2xl sm:text-3xl">
            Get a clear quote based on your store
          </h2>
          <p className="text-sm sm:text-base text-[#D7E3FC] max-w-2xl leading-relaxed">
            Every project is scoped transparently before work starts—whether you need a focused product page cleanup, a dedicated Replo landing page, or a full Shopify 2.0 rebuild. Send your store URL for a free review and straightforward quote.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="button"
              onClick={() => navigate('/book')}
              className="min-h-[48px] px-6 py-3 bg-[#D4262C] hover:bg-[#B81E24] text-white font-display font-bold text-sm rounded-lg whitespace-nowrap cursor-pointer"
            >
              Get a quote / Book a free call
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
