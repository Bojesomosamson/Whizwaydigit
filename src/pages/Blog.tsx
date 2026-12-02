import React, { useState, useEffect, useMemo } from 'react';
import { useRouter } from '../context/RouterContext';
import { BlogPostItem } from '../types';
import {
  BLOG_CATEGORIES,
  getAllBlogPosts,
  getBlogPostBySlug,
  getCategoryDisplayLabel,
  publishDraftPost,
  recordPostView
} from '../services/blogStorage';
import { OWNER_CONTACT } from '../data/creator_profiles';
import BlogPostCreator from '../components/BlogPostCreator';
import {
  Search,
  ChevronLeft,
  Calendar,
  Clock,
  ArrowRight,
  Check,
  Copy,
  ChevronDown,
  ChevronUp,
  Plus,
  Edit3,
  UploadCloud
} from 'lucide-react';

const FALLBACK_BLOG_IMAGE = OWNER_CONTACT.logoUrl;

function cleanText(text: string): string {
  if (!text) return '';
  return text
    .replace(/^#{1,4}\s+/, '')
    .replace(/\*\*(.*?)\*\*/g, '$1')
    .replace(/\*(.*?)\*/g, '$1');
}

function BlogPostDetail({
  slug,
  onBack,
  onNavigate,
  onEdit
}: {
  slug: string;
  onBack: () => void;
  onNavigate: (path: string) => void;
  onEdit: (post: BlogPostItem) => void;
}) {
  const post = getBlogPostBySlug(slug, true);
  const [copiedLink, setCopiedLink] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    if (slug) recordPostView(slug);
  }, [slug]);

  if (!post) {
    return (
      <div className="min-h-[60vh] bg-[var(--bg-page)] py-24 px-4 text-center space-y-5 max-w-lg mx-auto">
        <h1 className="font-display font-bold text-2xl text-[var(--text-primary)]">
          Post not found
        </h1>
        <p className="text-sm text-[var(--text-secondary)]">
          This article could not be found in the blog list.
        </p>
        <button
          type="button"
          onClick={onBack}
          className="min-h-[44px] px-5 py-2.5 bg-[#D4262C] text-white font-bold text-sm rounded-xl cursor-pointer"
        >
          Back to blog
        </button>
      </div>
    );
  }

  const currentUrl =
    typeof window !== 'undefined'
      ? window.location.href
      : `https://whizwaydigit.com/blog/${post.slug}`;

  const related = getAllBlogPosts(false)
    .filter((p) => p.slug !== post.slug)
    .slice(0, 2);

  return (
    <article className="bg-[var(--bg-page)] text-[var(--text-primary)] py-10 sm:py-16 text-left">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-8">
        {/* Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-[var(--border-subtle)]">
          <button
            type="button"
            onClick={onBack}
            className="min-h-[44px] inline-flex items-center gap-2 text-sm font-bold text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to blog</span>
          </button>

          <div className="flex items-center gap-2">
            {post.status === 'draft' && (
              <span className="px-3 py-1 rounded-lg bg-amber-500/20 text-amber-300 border border-amber-500/40 text-xs font-mono font-bold">
                Draft · {post.scheduledDate || post.scheduledDay}
              </span>
            )}
            <button
              type="button"
              onClick={() => onEdit(post)}
              className="min-h-[44px] px-3.5 py-2 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Edit3 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Edit</span>
            </button>
            <button
              type="button"
              onClick={() => {
                navigator.clipboard.writeText(currentUrl);
                setCopiedLink(true);
                setTimeout(() => setCopiedLink(false), 2000);
              }}
              className="min-h-[44px] px-3.5 py-2 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
            >
              {copiedLink ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Copy link</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Title & Meta */}
        <header className="space-y-4">
          <span className="inline-block px-3 py-1 rounded-lg bg-[#D4262C] text-white text-xs font-mono font-bold uppercase">
            {post.categoryLabel || getCategoryDisplayLabel(post.category)}
          </span>
          <h1 className="font-display font-bold text-3xl sm:text-5xl text-[var(--text-primary)] leading-tight">
            {post.title}
          </h1>
          <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
            {post.excerpt}
          </p>
          <div className="flex flex-wrap items-center gap-4 text-xs text-[var(--text-muted)] font-mono pt-2 border-t border-[var(--border-subtle)]">
            <span>By {post.author?.name || OWNER_CONTACT.name}</span>
            <span className="inline-flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Updated: {post.updatedAt || post.date}</span>
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{post.readTime}</span>
            </span>
          </div>
        </header>

        {/* Direct Answer Box (AI & Search Friendly) */}
        {post.aiAnswerSummary && (
          <div className="rounded-2xl bg-[#041A54] text-white border border-white/20 p-6 space-y-2">
            <span className="text-xs font-mono font-bold uppercase text-[#9EC0FF] block">
              Quick answer
            </span>
            <p className="text-sm sm:text-base leading-relaxed text-white">
              {post.aiAnswerSummary}
            </p>
          </div>
        )}

        {/* "In short" 3-Bullet Box */}
        {post.inShort && post.inShort.length > 0 && (
          <div className="rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-6 space-y-3">
            <h2 className="font-display font-bold text-lg text-[var(--text-primary)]">
              In short
            </h2>
            <ul className="space-y-2">
              {post.inShort.slice(0, 3).map((bullet, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]"
                >
                  <span className="w-2 h-2 rounded-full bg-[#D4262C] mt-1.5 shrink-0" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Cover */}
        {post.coverImageUrl && (
          <div className="aspect-video rounded-2xl overflow-hidden bg-[#02113B] border border-[var(--border-subtle)]">
            <img
              src={post.coverImageUrl}
              alt={post.title}
              onError={(e) => {
                (e.target as HTMLImageElement).src = FALLBACK_BLOG_IMAGE;
              }}
              className="w-full h-full object-cover"
            />
          </div>
        )}

        {/* Main Content */}
        <div className="space-y-5 text-base text-[var(--text-secondary)] leading-relaxed">
          {post.content.split('\n\n').map((block, idx) => {
            const trimmed = block.trim();
            if (!trimmed) return null;
            if (trimmed.startsWith('## ') || trimmed.startsWith('### ')) {
              return (
                <h2
                  key={idx}
                  className="font-display font-bold text-xl sm:text-2xl text-[var(--text-primary)] pt-4 border-b border-[var(--border-subtle)] pb-2"
                >
                  {cleanText(trimmed)}
                </h2>
              );
            }
            if (trimmed.startsWith('- ') || trimmed.startsWith('• ')) {
              const items = trimmed.split('\n').filter(Boolean);
              return (
                <ul key={idx} className="space-y-2 pl-2">
                  {items.map((item, liIdx) => (
                    <li key={liIdx} className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#D4262C] mt-2.5 shrink-0" />
                      <span>{cleanText(item.replace(/^[-•]\s*/, ''))}</span>
                    </li>
                  ))}
                </ul>
              );
            }
            return <p key={idx}>{cleanText(trimmed)}</p>;
          })}
        </div>

        {/* FAQ Accordion */}
        {post.faqItems && post.faqItems.length > 0 && (
          <section className="pt-6 border-t border-[var(--border-subtle)] space-y-4">
            <h2 className="font-display font-bold text-2xl text-[var(--text-primary)]">
              Questions people ask
            </h2>
            <div className="space-y-2.5">
              {post.faqItems.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={faq.question}
                    className="rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full min-h-[48px] px-4 py-3 text-left font-display font-bold text-sm sm:text-base text-[var(--text-primary)] flex items-center justify-between gap-3 cursor-pointer"
                    >
                      <span>{faq.question}</span>
                      {isOpen ? (
                        <ChevronUp className="w-4 h-4 shrink-0" aria-hidden="true" />
                      ) : (
                        <ChevronDown className="w-4 h-4 shrink-0" aria-hidden="true" />
                      )}
                    </button>
                    {isOpen && (
                      <div className="px-4 pb-4 text-sm text-[var(--text-secondary)] border-t border-[var(--border-subtle)] pt-3">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* Author Box */}
        <section className="rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="text-xs font-mono uppercase text-[var(--text-muted)]">Author</span>
            <h3 className="font-display font-bold text-lg text-[var(--text-primary)]">
              {OWNER_CONTACT.name}
            </h3>
            <p className="text-sm text-[var(--text-secondary)]">
              Shopify store designer, marketer, and CRO specialist.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/book')}
            className="min-h-[44px] px-5 py-2.5 bg-[#D4262C] hover:bg-[#B81E24] text-white font-display font-bold text-sm rounded-xl shrink-0 cursor-pointer"
          >
            Book a free call
          </button>
        </section>

        {/* Related Posts */}
        {related.length > 0 && (
          <section className="pt-6 border-t border-[var(--border-subtle)] space-y-4">
            <h2 className="font-display font-bold text-xl text-[var(--text-primary)]">
              More Shopify posts
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {related.map((r) => (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => onNavigate(`/blog/${r.slug}`)}
                  className="p-5 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[#D4262C] text-left space-y-2 cursor-pointer"
                >
                  <span className="text-xs font-mono text-[#D4262C] font-bold">
                    {r.categoryLabel}
                  </span>
                  <h3 className="font-display font-bold text-base text-[var(--text-primary)]">
                    {r.title}
                  </h3>
                  <span className="text-xs text-[var(--text-muted)] block">{r.date}</span>
                </button>
              ))}
            </div>
          </section>
        )}
      </div>
    </article>
  );
}

export default function Blog() {
  const { state, navigate } = useRouter();
  const [posts, setPosts] = useState<BlogPostItem[]>(() => getAllBlogPosts(true));
  const [viewMode, setViewMode] = useState<'published' | 'drafts'>('published');
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [creatorOpen, setCreatorOpen] = useState(false);
  const [postToEdit, setPostToEdit] = useState<BlogPostItem | null>(null);

  const reloadPosts = () => {
    setPosts(getAllBlogPosts(true));
  };

  useEffect(() => {
    reloadPosts();
  }, [state.blogSlug]);

  const filteredPosts = useMemo(() => {
    return posts.filter((p) => {
      const matchesStatus =
        viewMode === 'published' ? p.status !== 'draft' : p.status === 'draft';
      const matchesCategory = activeCategory === 'all' || p.category === activeCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.excerpt.toLowerCase().includes(q) ||
        (p.tags || []).some((t) => t.toLowerCase().includes(q));
      return matchesStatus && matchesCategory && matchesSearch;
    });
  }, [posts, viewMode, activeCategory, searchQuery]);

  const publishedCount = posts.filter((p) => p.status !== 'draft').length;
  const draftCount = posts.filter((p) => p.status === 'draft').length;

  if (state.blogSlug) {
    return (
      <>
        <BlogPostDetail
          slug={state.blogSlug}
          onBack={() => navigate('/blog')}
          onNavigate={(path) => navigate(path)}
          onEdit={(post) => {
            setPostToEdit(post);
            setCreatorOpen(true);
          }}
        />
        <BlogPostCreator
          isOpen={creatorOpen}
          onClose={() => {
            setCreatorOpen(false);
            setPostToEdit(null);
          }}
          onPostPublished={() => reloadPosts()}
          postToEdit={postToEdit}
        />
      </>
    );
  }

  return (
    <div className="bg-[var(--bg-page)] text-[var(--text-primary)] py-14 sm:py-20 text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header */}
        <section className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-3xl">
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#D4262C]">
              Shopify Blog &amp; Content Calendar
            </span>
            <h1 className="font-display font-bold text-3xl sm:text-5xl text-[var(--text-primary)] tracking-tight">
              Practical Shopify CRO, SEO &amp; Store Notes
            </h1>
            <p className="text-base text-[var(--text-secondary)] leading-relaxed">
              Written in plain English for store owners—covering mobile checkout, speed, AI search visibility, and automation.
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              setPostToEdit(null);
              setCreatorOpen(true);
            }}
            className="min-h-[44px] px-5 py-2.5 bg-[#D4262C] hover:bg-[#B81E24] text-white font-display font-bold text-sm rounded-xl inline-flex items-center gap-2 shrink-0 cursor-pointer self-start"
          >
            <Plus className="w-4 h-4" aria-hidden="true" />
            <span>New post or draft</span>
          </button>
        </section>

        {/* Published vs Draft Calendar Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-subtle)] pb-4">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setViewMode('published')}
              className={`min-h-[44px] px-4 py-2 rounded-xl text-xs sm:text-sm font-bold cursor-pointer ${
                viewMode === 'published'
                  ? 'bg-[#D4262C] text-white'
                  : 'bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-secondary)]'
              }`}
            >
              Published ({publishedCount})
            </button>
            <button
              type="button"
              onClick={() => setViewMode('drafts')}
              className={`min-h-[44px] px-4 py-2 rounded-xl text-xs sm:text-sm font-bold cursor-pointer ${
                viewMode === 'drafts'
                  ? 'bg-[#D4262C] text-white'
                  : 'bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-secondary)]'
              }`}
            >
              Mon / Wed / Fri Draft Calendar ({draftCount})
            </button>
          </div>

          <div className="relative w-full sm:w-72">
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search posts..."
              aria-label="Search blog posts"
              className="w-full min-h-[44px] pl-10 pr-4 py-2 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
            />
            <Search
              className="w-4 h-4 text-[var(--text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
          </div>
        </div>

        {/* 6 Category Tabs */}
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setActiveCategory('all')}
            className={`min-h-[44px] px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer ${
              activeCategory === 'all'
                ? 'bg-[#041A54] text-white border border-white/25'
                : 'bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-secondary)]'
            }`}
          >
            All topics
          </button>
          {BLOG_CATEGORIES.map((cat) => (
            <button
              key={cat.slug}
              type="button"
              onClick={() => setActiveCategory(cat.slug)}
              className={`min-h-[44px] px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer ${
                activeCategory === cat.slug
                  ? 'bg-[#041A54] text-white border border-white/25'
                  : 'bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-secondary)]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Grid */}
        {filteredPosts.length === 0 ? (
          <div className="py-16 text-center space-y-3 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
            <p className="font-display font-bold text-lg">No posts matched this filter</p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('all');
                setSearchQuery('');
              }}
              className="min-h-[44px] px-4 py-2 rounded-xl bg-[#D4262C] text-white text-xs font-bold cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPosts.map((post) => (
              <article
                key={post.id}
                className="rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[#D4262C] overflow-hidden flex flex-col justify-between transition-colors"
              >
                <div
                  onClick={() => navigate(`/blog/${post.slug}`)}
                  className="cursor-pointer"
                >
                  <div className="relative aspect-video bg-[#02113B] overflow-hidden">
                    <img
                      src={post.coverImageUrl || FALLBACK_BLOG_IMAGE}
                      alt={post.title}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        e.currentTarget.src = FALLBACK_BLOG_IMAGE;
                      }}
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-[#041A54]/90 text-white text-[11px] font-mono font-bold">
                      {post.categoryLabel || getCategoryDisplayLabel(post.category)}
                    </span>
                    {post.status === 'draft' && (
                      <span className="absolute top-3 right-3 px-2.5 py-1 rounded-lg bg-amber-500 text-slate-950 text-[11px] font-mono font-bold">
                        {post.scheduledDate || post.scheduledDay || 'Draft'}
                      </span>
                    )}
                  </div>
                </div>

                <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                  <div
                    onClick={() => navigate(`/blog/${post.slug}`)}
                    className="space-y-2 cursor-pointer"
                  >
                    <h2 className="font-display font-bold text-lg text-[var(--text-primary)] leading-snug">
                      {post.title}
                    </h2>
                    <p className="text-sm text-[var(--text-secondary)] line-clamp-2">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between gap-2 text-xs">
                    <button
                      type="button"
                      onClick={() => navigate(`/blog/${post.slug}`)}
                      className="min-h-[44px] font-bold text-[#D4262C] inline-flex items-center gap-1 cursor-pointer"
                    >
                      <span>{post.status === 'draft' ? 'Preview draft' : 'Read post'}</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setPostToEdit(post);
                          setCreatorOpen(true);
                        }}
                        className="min-h-[44px] px-3 py-1.5 rounded-lg bg-[var(--bg-page)] border border-[var(--border-subtle)] text-xs font-semibold cursor-pointer"
                      >
                        Edit
                      </button>
                      {post.status === 'draft' && (
                        <button
                          type="button"
                          onClick={() => {
                            publishDraftPost(post.id);
                            reloadPosts();
                          }}
                          className="min-h-[44px] px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                        >
                          <UploadCloud className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Publish</span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </section>
        )}
      </div>

      <BlogPostCreator
        isOpen={creatorOpen}
        onClose={() => {
          setCreatorOpen(false);
          setPostToEdit(null);
        }}
        onPostPublished={() => reloadPosts()}
        postToEdit={postToEdit}
      />
    </div>
  );
}
