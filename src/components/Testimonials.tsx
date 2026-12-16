import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useRouter } from '../context/RouterContext';
import { Star, ChevronLeft, ChevronRight, ArrowRight, Quote } from 'lucide-react';

export interface SuccessStory {
  id: string;
  author: string;
  role: string;
  company: string;
  quote: string;
  platform: string;
}

const DEFAULT_STORIES: SuccessStory[] = [
  {
    id: 'story-afolake',
    author: 'Afolake',
    role: 'Founder',
    company: 'Amorevibes Store',
    quote:
      'Samson delivered the Shopify redesign quickly, communicated clearly throughout, and gave our shoppers a much cleaner store layout.',
    platform: 'Video testimonial'
  },
  {
    id: 'story-sarah',
    author: 'Sarah',
    role: 'Store Owner',
    company: 'UK Shopify Brand',
    quote:
      'Fixing our theme layout issues made the store feel dependable for mobile shoppers right away.',
    platform: 'Video testimonial'
  },
  {
    id: 'story-kyriakos',
    author: 'Kyriakos',
    role: 'Brand Owner',
    company: 'Greece Storefront',
    quote:
      'The speed audit and product page cleanup removed clutter and made our key pages much easier to browse.',
    platform: 'Video testimonial'
  },
  {
    id: 'story-cedric',
    author: 'Cedric',
    role: 'Store Founder',
    company: 'Online Store Client',
    quote:
      'Clear communication from start to finish and a clean handoff once the Shopify layout went live.',
    platform: 'Video testimonial'
  },
  {
    id: 'story-gasper',
    author: 'Gasper',
    role: 'Brand Founder',
    company: 'Slovenia Storefront',
    quote:
      'Moved cleanly to a faster custom Shopify layout without disrupting orders.',
    platform: 'Video testimonial'
  }
];

interface TestimonialsProps {
  stories?: SuccessStory[];
}

export default function Testimonials({ stories = DEFAULT_STORIES }: TestimonialsProps) {
  const { navigate } = useRouter();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerView, setItemsPerView] = useState(3);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    const updateItemsPerView = () => {
      if (window.innerWidth < 768) {
        setItemsPerView(1);
      } else if (window.innerWidth < 1024) {
        setItemsPerView(2);
      } else {
        setItemsPerView(3);
      }
    };

    updateItemsPerView();
    window.addEventListener('resize', updateItemsPerView);
    return () => window.removeEventListener('resize', updateItemsPerView);
  }, []);

  const maxIndex = Math.max(0, stories.length - itemsPerView);

  useEffect(() => {
    setCurrentIndex((prev) => Math.min(prev, maxIndex));
  }, [maxIndex]);

  const handlePrev = useCallback(() => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  }, [maxIndex]);

  const handleNext = useCallback(() => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  }, [maxIndex]);

  useEffect(() => {
    if (isPaused || maxIndex === 0) return;
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
    }, 6500);

    return () => clearInterval(timer);
  }, [isPaused, maxIndex]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const deltaX = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(deltaX) > 45) {
      if (deltaX < 0) handleNext();
      else handlePrev();
    }
    touchStartX.current = null;
  };

  const totalPages = maxIndex + 1;

  return (
    <section
      aria-label="Client testimonials"
      className="py-16 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 text-left">
          <div className="space-y-2 max-w-2xl">
            <p className="font-mono text-xs font-bold tracking-wider text-[#D4262C] uppercase">
              Client reviews
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[var(--text-primary)] tracking-tight">
              What store owners say
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)]">
              Feedback from video testimonials. Written case quotes stay withheld until full client permission is documented.
            </p>
          </div>

          <div className="flex items-center gap-3 self-start md:self-end shrink-0">
            <a
              href="/reviews"
              onClick={(e) => {
                e.preventDefault();
                navigate('/reviews');
              }}
              className="min-h-[44px] px-3 py-2 text-sm font-semibold text-[#D4262C] hover:underline inline-flex items-center gap-1.5 cursor-pointer"
            >
              <span>All reviews</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous review"
              className="min-h-[44px] min-w-[44px] w-11 h-11 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)] text-[var(--text-primary)] flex items-center justify-center cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next review"
              className="min-h-[44px] min-w-[44px] w-11 h-11 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)] text-[var(--text-primary)] flex items-center justify-center cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div
          className="overflow-hidden -mx-3 px-3 py-1"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div
            className="flex transition-transform duration-300 ease-out"
            style={{
              transform: `translateX(-${(currentIndex * 100) / itemsPerView}%)`
            }}
          >
            {stories.map((story) => (
              <div
                key={story.id}
                className="shrink-0 px-3"
                style={{ width: `${100 / itemsPerView}%` }}
              >
                <article className="h-full rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)] p-6 flex flex-col justify-between gap-5 text-left">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-0.5 text-amber-400" aria-label="5 stars">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-current" aria-hidden="true" />
                        ))}
                      </div>
                      <span className="text-xs font-mono text-[var(--text-muted)]">
                        {story.platform}
                      </span>
                    </div>

                    <div className="space-y-2">
                      <Quote className="w-5 h-5 text-[#D4262C]" aria-hidden="true" />
                      <blockquote className="text-sm text-[var(--text-primary)] leading-relaxed">
                        “{story.quote}”
                      </blockquote>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[var(--border-subtle)] flex items-center justify-between gap-3">
                    <div>
                      <p className="font-display font-bold text-sm text-[var(--text-primary)]">
                        {story.author}
                      </p>
                      <p className="text-xs text-[var(--text-muted)]">
                        {story.role} · {story.company}
                      </p>
                    </div>
                    <a
                      href="/reviews"
                      onClick={(e) => {
                        e.preventDefault();
                        navigate('/reviews');
                      }}
                      className="min-h-[44px] px-2 text-xs font-semibold text-[#D4262C] hover:underline inline-flex items-center gap-1 cursor-pointer"
                    >
                      <span>Watch</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>

        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-1">
            {Array.from({ length: totalPages }).map((_, idx) => (
              <button
                key={idx}
                type="button"
                aria-label={`Slide ${idx + 1}`}
                onClick={() => setCurrentIndex(idx)}
                className="min-h-[40px] min-w-[32px] px-1.5 inline-flex items-center justify-center cursor-pointer compact-control"
              >
                <span
                  className={`block h-2.5 rounded-full transition-all ${
                    currentIndex === idx ? 'w-7 bg-[#D4262C]' : 'w-2.5 bg-white/30'
                  }`}
                />
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
