import React, { useState, useMemo } from 'react';
import {
  X,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  Plus,
  Trash2,
  Eye,
  FileText,
  Search,
  Tag,
  UploadCloud,
  Check
} from 'lucide-react';
import { BlogCategorySlug, BlogPostItem } from '../types';
import {
  BLOG_CATEGORIES,
  createBlogPost,
  getCategoryDisplayLabel,
  updateBlogPost
} from '../services/blogStorage';

interface BlogPostCreatorProps {
  isOpen: boolean;
  onClose: () => void;
  onPostPublished: (post: BlogPostItem) => void;
  postToEdit?: BlogPostItem | null;
}

const PRESET_COVERS = [
  {
    label: 'CRO & Analytics',
    url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80'
  },
  {
    label: 'Shopify Storefront',
    url: 'https://images.unsplash.com/photo-1556742049-0a67c5574f73?auto=format&fit=crop&w=1200&q=80'
  },
  {
    label: 'Speed & Code',
    url: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80'
  },
  {
    label: 'Store Layout',
    url: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1200&q=80'
  }
];

export default function BlogPostCreator({
  isOpen,
  onClose,
  onPostPublished,
  postToEdit
}: BlogPostCreatorProps) {
  const [activeTab, setActiveTab] = useState<'editor' | 'seo' | 'preview'>('editor');

  const [title, setTitle] = useState(postToEdit?.title || '');
  const [slug, setSlug] = useState(postToEdit?.slug || '');
  const [category, setCategory] = useState<BlogCategorySlug>(
    (postToEdit?.category as BlogCategorySlug) || 'shopify-cro'
  );
  const [status, setStatus] = useState<'published' | 'draft'>(postToEdit?.status || 'draft');
  const [scheduledDay, setScheduledDay] = useState<'Mon' | 'Wed' | 'Fri'>(
    postToEdit?.scheduledDay || 'Mon'
  );
  const [scheduledDate, setScheduledDate] = useState(postToEdit?.scheduledDate || '');
  const [excerpt, setExcerpt] = useState(postToEdit?.excerpt || '');
  const [inShortBullets, setInShortBullets] = useState<string[]>(
    postToEdit?.inShort && postToEdit.inShort.length === 3
      ? postToEdit.inShort
      : [
          'Keep key product details and price easy to see on mobile.',
          'Remove leftover app code that slows down load times.',
          'Show shipping costs and return terms clearly before checkout.'
        ]
  );
  const [content, setContent] = useState(
    postToEdit?.content ||
      `## What causes this issue on Shopify stores?\nExplain the main friction point in plain English.\n\n## How do I fix it step by step?\n- Audit mobile product pages first.\n- Remove unused app scripts.\n- Test the cart drawer and checkout flow.\n\nIf you want me to review your store directly, you can book a free call or request an audit.`
  );
  const [focusKeywordsInput, setFocusKeywordsInput] = useState(
    postToEdit?.focusKeywords?.join(', ') || 'shopify cro, shopify store design'
  );
  const [aiAnswerSummary, setAiAnswerSummary] = useState(
    postToEdit?.aiAnswerSummary ||
      'Write a two-sentence direct answer here so shoppers, Google, and AI search tools get the answer right away.'
  );
  const [tagsInput, setTagsInput] = useState(postToEdit?.tags?.join(', ') || 'Shopify, CRO');
  const [selectedCover, setSelectedCover] = useState(
    postToEdit?.coverImageUrl || PRESET_COVERS[0].url
  );
  const [faqs, setFaqs] = useState<{ question: string; answer: string }[]>(
    postToEdit?.faqItems && postToEdit.faqItems.length > 0
      ? postToEdit.faqItems
      : [
          {
            question: 'How long does this fix usually take on Shopify?',
            answer: 'Most layout and speed cleanups can be tested on a staging theme within a few days.'
          }
        ]
  );
  const [notification, setNotification] = useState<string | null>(null);

  const handleTitleChange = (val: string) => {
    setTitle(val);
    if (!postToEdit) {
      const generatedSlug = val
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');
      setSlug(generatedSlug);
    }
  };

  const wordCount = useMemo(() => {
    return content.trim().split(/\s+/).filter(Boolean).length;
  }, [content]);

  const calculatedReadTime = useMemo(() => {
    const minutes = Math.max(1, Math.ceil(wordCount / 200));
    return `${minutes} min read`;
  }, [wordCount]);

  const seoAudit = useMemo(() => {
    const checks = [
      {
        id: 'title',
        label: 'Clear title (30–70 chars)',
        passed: title.length >= 30 && title.length <= 70
      },
      {
        id: 'summary',
        label: 'Direct answer box filled',
        passed: aiAnswerSummary.trim().length >= 50
      },
      {
        id: 'inshort',
        label: '3 "In short" bullets complete',
        passed: inShortBullets.every((b) => b.trim().length > 10)
      },
      {
        id: 'headings',
        label: 'Question H2 headings used',
        passed: content.includes('## ')
      },
      {
        id: 'faqs',
        label: 'FAQ items added',
        passed: faqs.some((f) => f.question.trim() && f.answer.trim())
      }
    ];
    const passedCount = checks.filter((c) => c.passed).length;
    return {
      checks,
      score: Math.round((passedCount / checks.length) * 100)
    };
  }, [title, aiAnswerSummary, inShortBullets, content, faqs]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setNotification('Please add a title before saving.');
      return;
    }

    const cleanSlug =
      slug.trim() ||
      title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');

    const nowDate = new Date().toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    });

    const payload: BlogPostItem = {
      id: postToEdit?.id || `post_${Date.now()}`,
      title: title.trim(),
      slug: cleanSlug,
      category,
      categoryLabel: getCategoryDisplayLabel(category),
      status,
      scheduledDay,
      scheduledDate: scheduledDate.trim(),
      excerpt: excerpt.trim() || title.trim(),
      inShort: inShortBullets.map((b) => b.trim()).filter(Boolean),
      content: content.trim(),
      author: {
        name: 'Samson Bojesomo',
        role: 'Shopify Designer, Marketer & CRO Specialist',
        avatarUrl: 'SB'
      },
      date: postToEdit?.date || nowDate,
      updatedAt: nowDate,
      publishedAtIso: new Date().toISOString(),
      readTime: calculatedReadTime,
      tags: tagsInput
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
      imageColor: 'from-[#041A54] to-[#08246E]',
      coverImageUrl: selectedCover,
      focusKeywords: focusKeywordsInput
        .split(',')
        .map((k) => k.trim())
        .filter(Boolean),
      aiAnswerSummary: aiAnswerSummary.trim(),
      faqItems: faqs.filter((f) => f.question.trim() && f.answer.trim()),
      isCustomUserPost: true
    };

    if (postToEdit) {
      updateBlogPost(payload);
    } else {
      createBlogPost(payload);
    }

    onPostPublished(payload);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-sm overflow-y-auto text-left">
      <div className="relative w-full max-w-4xl bg-white text-slate-900 rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[92vh]">
        <div className="px-6 py-4 bg-[#041A54] text-white flex items-center justify-between border-b border-white/15 shrink-0">
          <div>
            <h2 className="font-display font-bold text-lg text-white">
              {postToEdit ? 'Edit Post / Draft' : 'New Shopify Blog Post'}
            </h2>
            <p className="text-xs text-[#9EC0FF]">
              Includes direct answer summary, 3 In-short bullets, and FAQ schema
            </p>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden sm:inline-block px-3 py-1 rounded-lg bg-white/10 text-xs font-mono font-bold">
              Readiness: {seoAudit.score}%
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close editor"
              className="min-h-[44px] min-w-[44px] p-2 rounded-lg text-white/80 hover:text-white hover:bg-white/10 flex items-center justify-center cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="px-6 bg-slate-50 border-b border-slate-200 flex items-center gap-2 shrink-0">
          {[
            { id: 'editor', label: '1. Write Post', icon: FileText },
            { id: 'seo', label: '2. Direct Answer & FAQs', icon: Search },
            { id: 'preview', label: '3. Preview', icon: Eye }
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id as any)}
                className={`min-h-[44px] flex items-center gap-2 px-4 py-2 text-xs font-bold border-b-2 transition-colors cursor-pointer ${
                  activeTab === tab.id
                    ? 'border-[#D4262C] text-[#041A54]'
                    : 'border-transparent text-slate-500 hover:text-slate-900'
                }`}
              >
                <Icon className="w-4 h-4" aria-hidden="true" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        <form onSubmit={handleSave} className="flex flex-col flex-1 overflow-hidden">
          <div className="p-6 overflow-y-auto space-y-5 flex-1">
            {notification && (
              <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-900 flex items-center justify-between">
                <span>{notification}</span>
                <button
                  type="button"
                  onClick={() => setNotification(null)}
                  className="font-bold underline px-2 cursor-pointer"
                >
                  Dismiss
                </button>
              </div>
            )}

            {activeTab === 'editor' && (
              <div className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                  <div className="md:col-span-8 space-y-1.5">
                    <label className="block text-xs font-bold text-slate-700">Title *</label>
                    <input
                      type="text"
                      value={title}
                      onChange={(e) => handleTitleChange(e.target.value)}
                      placeholder="e.g. Why Most Shopify Product Pages Lose Mobile Shoppers"
                      className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-sm text-slate-900"
                    />
                    <span className="text-xs text-slate-500 block">
                      URL: /blog/{slug || 'your-post-slug'}
                    </span>
                  </div>

                  <div className="md:col-span-4 space-y-1.5">
                    <label className="block text-xs font-bold text-slate-700">Category</label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value as BlogCategorySlug)}
                      className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-xs font-semibold text-slate-900 bg-white"
                    >
                      {BLOG_CATEGORIES.map((c) => (
                        <option key={c.slug} value={c.slug}>
                          {c.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-700">Post Status</label>
                    <select
                      value={status}
                      onChange={(e) => setStatus(e.target.value as 'published' | 'draft')}
                      className="w-full px-3 py-2.5 border border-slate-300 rounded-xl text-xs font-semibold bg-white"
                    >
                      <option value="published">Published (Live on /blog)</option>
                      <option value="draft">Draft (Content Calendar)</option>
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-700">Calendar Day</label>
                    <select
                      value={scheduledDay}
                      onChange={(e) => setScheduledDay(e.target.value as 'Mon' | 'Wed' | 'Fri')}
                      className="w-full px-3 py-2.5 border border-slate-300 rounded-xl text-xs font-semibold bg-white"
                    >
                      <option value="Mon">Mon</option>
                      <option value="Wed">Wed</option>
                      <option value="Fri">Fri</option>
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-700">Scheduled Date</label>
                    <input
                      type="text"
                      value={scheduledDate}
                      onChange={(e) => setScheduledDate(e.target.value)}
                      placeholder="e.g. Week 1 — Mon"
                      className="w-full px-3 py-2.5 border border-slate-300 rounded-xl text-xs"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-700">Short Summary</label>
                  <textarea
                    rows={2}
                    value={excerpt}
                    onChange={(e) => setExcerpt(e.target.value)}
                    placeholder="One or two plain sentences summarizing the post."
                    className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-xs text-slate-900"
                  />
                </div>

                <div className="space-y-2">
                  <label className="block text-xs font-bold text-slate-700">
                    “In short” (3 quick bullets shown at the top)
                  </label>
                  {inShortBullets.map((b, idx) => (
                    <input
                      key={idx}
                      type="text"
                      value={b}
                      onChange={(e) => {
                        const next = [...inShortBullets];
                        next[idx] = e.target.value;
                        setInShortBullets(next);
                      }}
                      placeholder={`Bullet ${idx + 1}`}
                      className="w-full px-3 py-2 border border-slate-300 rounded-xl text-xs"
                    />
                  ))}
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-700">
                    Article Body (Use ## for question headings and - for bullets)
                  </label>
                  <textarea
                    rows={9}
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    className="w-full p-3.5 font-mono text-xs border border-slate-300 rounded-xl bg-slate-50"
                  />
                </div>

                <div className="space-y-2">
                  <label className="block text-xs font-bold text-slate-700">Cover Image</label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {PRESET_COVERS.map((preset) => (
                      <button
                        key={preset.url}
                        type="button"
                        onClick={() => setSelectedCover(preset.url)}
                        className={`relative rounded-xl overflow-hidden border-2 aspect-video cursor-pointer ${
                          selectedCover === preset.url ? 'border-[#D4262C]' : 'border-slate-200'
                        }`}
                      >
                        <img src={preset.url} alt={preset.label} className="w-full h-full object-cover" />
                        {selectedCover === preset.url && (
                          <span className="absolute top-1.5 right-1.5 bg-[#D4262C] text-white rounded-full p-0.5">
                            <Check className="w-3 h-3" />
                          </span>
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'seo' && (
              <div className="space-y-5">
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-700">
                    Direct Answer Summary (for Google &amp; AI Search)
                  </label>
                  <textarea
                    rows={3}
                    value={aiAnswerSummary}
                    onChange={(e) => setAiAnswerSummary(e.target.value)}
                    className="w-full p-3 border border-slate-300 rounded-xl text-xs"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-700">Keywords</label>
                    <input
                      type="text"
                      value={focusKeywordsInput}
                      onChange={(e) => setFocusKeywordsInput(e.target.value)}
                      className="w-full px-3 py-2 border border-slate-300 rounded-xl text-xs"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-700">Tags</label>
                    <input
                      type="text"
                      value={tagsInput}
                      onChange={(e) => setTagsInput(e.target.value)}
                      className="w-full px-3 py-2 border border-slate-300 rounded-xl text-xs"
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                      <HelpCircle className="w-4 h-4 text-[#041A54]" />
                      FAQ Items (JSON-LD Schema)
                    </span>
                    <button
                      type="button"
                      onClick={() => setFaqs([...faqs, { question: '', answer: '' }])}
                      className="min-h-[44px] px-3 py-1.5 bg-[#041A54] text-white rounded-lg text-xs font-bold flex items-center gap-1 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add Question</span>
                    </button>
                  </div>

                  {faqs.map((faq, idx) => (
                    <div key={idx} className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-mono text-slate-500">Question {idx + 1}</span>
                        {faqs.length > 1 && (
                          <button
                            type="button"
                            onClick={() => setFaqs(faqs.filter((_, i) => i !== idx))}
                            aria-label={`Remove question ${idx + 1}`}
                            className="min-h-[40px] min-w-[40px] text-rose-600 p-2 inline-flex items-center justify-center cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                      <input
                        type="text"
                        value={faq.question}
                        onChange={(e) => {
                          const next = [...faqs];
                          next[idx].question = e.target.value;
                          setFaqs(next);
                        }}
                        placeholder="Question"
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs bg-white"
                      />
                      <textarea
                        rows={2}
                        value={faq.answer}
                        onChange={(e) => {
                          const next = [...faqs];
                          next[idx].answer = e.target.value;
                          setFaqs(next);
                        }}
                        placeholder="Plain-English answer"
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs bg-white"
                      />
                    </div>
                  ))}
                </div>

                <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
                  <span className="text-xs font-bold text-slate-800 block">Readiness Checks</span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {seoAudit.checks.map((chk) => (
                      <div key={chk.id} className="flex items-center gap-2 text-xs">
                        {chk.passed ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        ) : (
                          <AlertCircle className="w-4 h-4 text-amber-500 shrink-0" />
                        )}
                        <span>{chk.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'preview' && (
              <div className="space-y-4 border border-slate-200 rounded-xl p-5">
                <span className="text-xs font-mono text-[#D4262C] font-bold uppercase">
                  {getCategoryDisplayLabel(category)}
                </span>
                <h3 className="font-display font-bold text-2xl text-[#041A54]">
                  {title || 'Untitled Post'}
                </h3>
                <p className="text-sm text-slate-600">{excerpt}</p>
                {aiAnswerSummary && (
                  <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800">
                    <strong className="block mb-1">Direct answer:</strong>
                    {aiAnswerSummary}
                  </div>
                )}
                <div className="p-4 bg-blue-50 border border-blue-200 rounded-xl text-xs text-slate-800 space-y-1">
                  <strong className="block">In short:</strong>
                  <ul className="list-disc pl-4 space-y-1">
                    {inShortBullets.filter(Boolean).map((b, i) => (
                      <li key={i}>{b}</li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>

          <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between gap-3 shrink-0">
            <span className="text-xs text-slate-500">
              Author: Samson Bojesomo • {calculatedReadTime}
            </span>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={onClose}
                className="min-h-[44px] px-4 py-2 border border-slate-300 rounded-xl text-xs font-bold text-slate-700 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="min-h-[44px] px-5 py-2 bg-[#D4262C] hover:bg-[#B81E24] text-white rounded-xl text-xs font-bold flex items-center gap-2 cursor-pointer"
              >
                <UploadCloud className="w-4 h-4" />
                <span>{status === 'draft' ? 'Save Draft' : 'Publish Post'}</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
