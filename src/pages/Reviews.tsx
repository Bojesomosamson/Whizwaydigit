import React, { useState, useEffect } from 'react';
import { useRouter } from '../context/RouterContext';
import { clientVideosData, freelanceReviewsScreenshots } from '../data/cloudinary_assets';
import { cloudinaryVideoPoster } from '../utils/media';
import { FREELANCE_PLATFORMS } from '../data/creator_profiles';
import { Star, Play, Maximize2, X, ExternalLink, PhoneCall } from 'lucide-react';

export default function Reviews() {
  const { navigate } = useRouter();
  const [lightboxImg, setLightboxImg] = useState<string | null>(null);
  const [activeVideoUrl, setActiveVideoUrl] = useState<string | null>(null);
  const [platformFilter, setPlatformFilter] = useState<'all' | 'gmb' | 'upwork' | 'contra'>('all');

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxImg(null);
        setActiveVideoUrl(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const filteredScreenshots = freelanceReviewsScreenshots.filter((item) => {
    if (platformFilter === 'all') return true;
    return item.platform === platformFilter;
  });

  return (
    <div className="bg-[var(--bg-page)] text-[var(--text-primary)] py-14 sm:py-20 text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Header */}
        <section className="max-w-3xl space-y-4">
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#D4262C]">
            Client Reviews
          </span>
          <h1 className="font-display font-bold text-3xl sm:text-5xl text-[var(--text-primary)] tracking-tight">
            Video feedback &amp; verified platform reviews
          </h1>
          <p className="text-base text-[var(--text-secondary)] leading-relaxed">
            Watch short video reviews from store owners or inspect verified screenshots from Google, Upwork, and Contra.
          </p>
        </section>

        {/* Honest Summary Strip */}
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-6 space-y-1">
            <span className="font-display font-bold text-3xl text-[var(--text-primary)] block">
              4.9/5
            </span>
            <div className="flex gap-1 text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-current" aria-hidden="true" />
              ))}
            </div>
            <p className="text-xs text-[var(--text-muted)] pt-1">
              Average Client Rating · 210+ Reviews
            </p>
          </div>

          <div className="rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-6 space-y-1">
            <span className="font-display font-bold text-3xl text-[var(--text-primary)] block">
              390+
            </span>
            <p className="text-xs font-semibold text-[#D4262C]">Shopify Projects Delivered</p>
            <p className="text-xs text-[var(--text-muted)]">7+ Years of Shopify Experience</p>
          </div>

          <div className="rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-6 space-y-3">
            <div className="space-y-1">
              <p className="text-sm font-semibold text-[var(--text-primary)]">
                New external profiles:
              </p>
              <p className="text-xs text-[var(--text-muted)]">
                New accounts — old Fiverr &amp; Upwork profiles are currently unavailable.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {FREELANCE_PLATFORMS.slice(0, 2).map((p) => (
                <a
                  key={p.id}
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] px-3 py-2 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)] text-xs font-bold inline-flex items-center gap-1.5 hover:border-[#D4262C]"
                >
                  <span>{p.name}</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Video Testimonials */}
        <section className="space-y-6">
          <div className="space-y-1">
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-[var(--text-primary)]">
              Client video testimonials
            </h2>
            <p className="text-sm text-[var(--text-secondary)]">
              Click any card to play the client&apos;s video feedback.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {clientVideosData.map((video) => (
              <button
                key={video.id}
                type="button"
                onClick={() => setActiveVideoUrl(video.url)}
                className="rounded-xl overflow-hidden bg-[#02113B] border border-white/15 hover:border-[#D4262C] aspect-[3/4] relative group text-left flex flex-col justify-between cursor-pointer transition-colors"
              >
                <img
                  src={cloudinaryVideoPoster(video.url)}
                  alt={`${video.clientName} Shopify testimonial video thumbnail`}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity pointer-events-none"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#02113B] via-[#041A54]/30 to-[#041A54]/35 pointer-events-none" />

                <div className="relative z-10 p-3">
                  <span className="px-2.5 py-1 rounded bg-[#D4262C] text-white text-[11px] font-semibold">
                    Video review
                  </span>
                </div>

                <div className="relative z-10 my-auto flex flex-col items-center gap-2">
                  <div className="w-12 h-12 rounded-full bg-[#D4262C] text-white flex items-center justify-center shadow-lg border-2 border-white/80 group-hover:scale-105 transition-transform">
                    <Play className="w-5 h-5 fill-current ml-0.5" aria-hidden="true" />
                  </div>
                </div>

                <div className="relative z-10 p-4 bg-[#02113B]/90 border-t border-white/12 text-white space-y-0.5">
                  <h3 className="font-display font-bold text-sm">{video.clientName}</h3>
                  <p className="text-xs text-[#9EC0FF] truncate">{video.role}</p>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Review Screenshots */}
        <section className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-1">
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-[var(--text-primary)]">
                Google, Upwork &amp; Contra review screenshots
              </h2>
              <p className="text-sm text-[var(--text-secondary)]">
                Click any screenshot to enlarge it.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <a
                href="https://g.page/r/CQFlNRtvTheQEAI/review"
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] px-4 py-2 rounded-xl bg-[#041A54] text-white border border-white/20 text-xs font-bold inline-flex items-center gap-1.5"
              >
                <span>Write a Google review</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <a
                href="https://maps.app.goo.gl/gbCngjehUU4zvbpZ8"
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] px-4 py-2 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-xs font-bold inline-flex items-center gap-1.5"
              >
                <span>View Google profile</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
            {[
              { id: 'all', label: `All (${freelanceReviewsScreenshots.length})` },
              {
                id: 'gmb',
                label: `Google (${freelanceReviewsScreenshots.filter((r) => r.platform === 'gmb').length})`
              },
              {
                id: 'upwork',
                label: `Upwork (${freelanceReviewsScreenshots.filter((r) => r.platform === 'upwork').length})`
              },
              {
                id: 'contra',
                label: `Contra (${freelanceReviewsScreenshots.filter((r) => r.platform === 'contra').length})`
              }
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setPlatformFilter(tab.id as any)}
                className={`min-h-[40px] px-4 py-1.5 rounded-md text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  platformFilter === tab.id
                    ? 'bg-[#D4262C] text-white'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {filteredScreenshots.map((rev) => (
              <button
                key={rev.id}
                type="button"
                onClick={() => setLightboxImg(rev.url)}
                className="rounded-xl overflow-hidden bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[#D4262C] text-left group cursor-pointer"
              >
                <div className="relative aspect-[4/3] bg-[#02113B] overflow-hidden">
                  <img
                    src={rev.url}
                    alt={rev.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                  />
                  <span className="absolute bottom-2.5 right-2.5 p-2 rounded-lg bg-black/70 text-white">
                    <Maximize2 className="w-4 h-4" aria-hidden="true" />
                  </span>
                </div>
                <div className="p-3.5 space-y-1">
                  <span className="text-[11px] font-mono text-[#D4262C] uppercase font-bold block">
                    {rev.platform === 'gmb' ? 'Google' : rev.platform === 'upwork' ? 'Upwork' : 'Contra'}
                  </span>
                  <h3 className="font-display font-bold text-xs text-[var(--text-primary)] line-clamp-2">
                    {rev.title}
                  </h3>
                </div>
              </button>
            ))}
          </div>

        </section>

        {/* CTA */}
        <section className="rounded-3xl bg-[#041A54] text-white border border-white/15 p-8 sm:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <h2 className="font-display font-bold text-2xl sm:text-3xl">
              Want a clear plan for your Shopify store?
            </h2>
            <p className="text-sm text-[#D7E3FC]">
              Book a free call and let&apos;s walk through your product pages and checkout flow together.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('/book')}
            className="min-h-[48px] px-6 py-3 bg-[#D4262C] hover:bg-[#B81E24] text-white font-display font-bold text-sm rounded-xl flex items-center gap-2 shrink-0 cursor-pointer"
          >
            <PhoneCall className="w-4 h-4" aria-hidden="true" />
            <span>Book a free call</span>
          </button>
        </section>
      </div>

      {/* Lightbox */}
      {lightboxImg && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setLightboxImg(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxImg(null)}
            aria-label="Close image"
            className="min-h-[44px] min-w-[44px] p-2.5 rounded-full bg-white/15 text-white absolute top-5 right-5 flex items-center justify-center cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>
          <img
            src={lightboxImg}
            alt="Review screenshot"
            className="max-w-5xl max-h-[85vh] w-auto object-contain rounded-xl"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}

      {/* Video Modal */}
      {activeVideoUrl && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setActiveVideoUrl(null)}
        >
          <button
            type="button"
            onClick={() => setActiveVideoUrl(null)}
            aria-label="Close video"
            className="min-h-[44px] min-w-[44px] p-2.5 rounded-full bg-white/15 text-white absolute top-5 right-5 flex items-center justify-center cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>
          <div
            className="w-full max-w-sm aspect-[9/16] max-h-[85vh] bg-black rounded-2xl overflow-hidden border border-white/20"
            onClick={(e) => e.stopPropagation()}
          >
            <video src={activeVideoUrl} autoPlay controls playsInline className="w-full h-full object-cover" />
          </div>
        </div>
      )}
    </div>
  );
}
