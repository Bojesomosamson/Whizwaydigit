import { BlogCategorySlug, BlogPostItem } from '../types';

const STORAGE_KEY = 'whizwaydigit_blog_posts_v9';
const VIEWS_KEY = 'whizwaydigit_blog_views_v3';

export interface BlogCategoryInfo {
  slug: BlogCategorySlug;
  label: string;
}

export const BLOG_CATEGORIES: BlogCategoryInfo[] = [
  { slug: 'shopify-cro', label: 'Shopify CRO' },
  { slug: 'shopify-seo-ai', label: 'Shopify SEO and AI search' },
  { slug: 'store-design', label: 'Store design' },
  { slug: 'audits-case-notes', label: 'Audits and case notes' },
  { slug: 'tools-apps', label: 'Tools and apps' },
  { slug: 'shopify-marketing-automation', label: 'Shopify marketing and automation' }
];

export function getCategoryDisplayLabel(category: string): string {
  const found = BLOG_CATEGORIES.find((c) => c.slug === category);
  if (found) return found.label;
  switch (category) {
    case 'website-design':
      return 'Store design';
    case 'seo-practices':
      return 'Shopify SEO and AI search';
    case 'freelancing':
    case 'business-mindset':
      return 'Audits and case notes';
    default:
      return 'Shopify CRO';
  }
}

function normalizeCategory(category?: string): BlogCategorySlug {
  if (BLOG_CATEGORIES.some((c) => c.slug === category)) {
    return category as BlogCategorySlug;
  }
  switch (category) {
    case 'website-design':
      return 'store-design';
    case 'seo-practices':
      return 'shopify-seo-ai';
    case 'automation':
      return 'shopify-marketing-automation';
    case 'freelancing':
    case 'business-mindset':
      return 'audits-case-notes';
    default:
      return 'shopify-cro';
  }
}

function sanitizePost(p: any): BlogPostItem {
  const normalizedCat = normalizeCategory(p.category);
  return {
    id: p.id || `post-${Math.random().toString(36).slice(2)}`,
    title: p.title || 'Shopify Store Insight',
    slug: p.slug || 'shopify-store-insight',
    category: normalizedCat,
    categoryLabel: getCategoryDisplayLabel(normalizedCat),
    status: p.status === 'draft' ? 'draft' : 'published',
    scheduledDate: p.scheduledDate || '',
    scheduledDay: p.scheduledDay,
    excerpt: p.excerpt || 'Practical Shopify design, speed, and conversion notes.',
    inShort: Array.isArray(p.inShort) && p.inShort.length > 0
      ? p.inShort
      : [
          'Focus on clarity above the fold so mobile shoppers know what you sell within seconds.',
          'Keep your Shopify theme fast by removing unused app scripts.',
          'Make shipping, sizing, and trust proof easy to read before checkout.'
        ],
    content: typeof p.content === 'string' ? p.content : 'Article draft ready for editing.',
    author: {
      name: p.author?.name || 'Samson Bojesomo',
      role: p.author?.role || 'Shopify Designer, Marketing & CRO Specialist',
      avatarUrl: p.author?.avatarUrl || 'SB'
    },
    date: p.date || 'December 2026',
    updatedAt: p.updatedAt || p.date || 'December 2026',
    publishedAtIso: p.publishedAtIso || '2026-12-01T10:00:00Z',
    readTime: p.readTime || '4 min read',
    tags: Array.isArray(p.tags) && p.tags.length > 0 ? p.tags : ['Shopify', 'CRO'],
    imageColor: p.imageColor || 'from-[#041A54] to-[#08246E]',
    coverImageUrl: p.coverImageUrl || 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
    focusKeywords: Array.isArray(p.focusKeywords) && p.focusKeywords.length > 0 ? p.focusKeywords : ['shopify cro', 'shopify store design'],
    aiAnswerSummary: p.aiAnswerSummary || p.excerpt || '',
    faqItems: Array.isArray(p.faqItems) ? p.faqItems : [],
    views: typeof p.views === 'number' ? p.views : 120,
    commentsCount: typeof p.commentsCount === 'number' ? p.commentsCount : 0,
    isCustomUserPost: !!p.isCustomUserPost
  };
}

export const SEED_BLOG_POSTS: BlogPostItem[] = [
  // =========================================================================
  // PUBLISHED ARTICLES (CLEANED, I-VOICE, ZERO BANNED WORDS OR UPSELLS)
  // =========================================================================
  {
    id: 'pub-1',
    title: 'Why Most Shopify Product Pages Lose Mobile Shoppers in Five Seconds',
    slug: 'why-shopify-product-pages-lose-mobile-shoppers',
    category: 'shopify-cro',
    categoryLabel: 'Shopify CRO',
    status: 'published',
    excerpt: 'Mobile buyers decide quickly. Here is what pushes them away on typical Shopify product pages and how I fix it.',
    aiAnswerSummary: 'Most Shopify product pages lose mobile buyers because oversized hero photos push the price, key benefit, and Buy button too far down the screen, while shipping costs stay hidden until checkout.',
    inShort: [
      'Put the product title, price, review summary, and key benefit clearly near the top on mobile.',
      'Show shipping thresholds and return guarantees near the Add to Cart button.',
      'Replace long walls of text with short scannable rows and clear variant buttons.'
    ],
    content: `## Why do mobile visitors leave a Shopify product page so quickly?
When someone taps an ad on their phone, they decide within seconds whether the page feels clear and trustworthy. Too often, oversized product galleries and stacked announcement bars push the price and Add to Cart button completely off the first screen.

## What should appear above the fold on mobile?
- A crisp product image that fits cleanly without stretching the screen.
- The product title, clear price, and review count right underneath.
- A one-sentence explanation of who the product helps.
- Easy-to-tap variant buttons and a visible Add to Cart button.

## How do you reduce hesitation before checkout?
Shoppers hesitate when they cannot see delivery times, sizing notes, or return policies. Placing two simple trust lines directly under the buy button answers those doubts without forcing people to hunt through footer links.

If you want me to review your product page layout on mobile, you can book a free call or request an audit.`,
    author: { name: 'Samson Bojesomo', role: 'Shopify Designer & CRO Specialist', avatarUrl: 'SB' },
    date: 'November 18, 2026',
    updatedAt: 'December 1, 2026',
    publishedAtIso: '2026-11-18T10:00:00Z',
    readTime: '4 min read',
    tags: ['Shopify CRO', 'Product Page', 'Mobile UX'],
    imageColor: 'from-[#041A54] to-[#08246E]',
    coverImageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
    focusKeywords: ['shopify product page cro', 'mobile shopify conversions', 'reduce cart drop off'],
    faqItems: [
      {
        question: 'Should the Add to Cart button be sticky on mobile?',
        answer: 'Yes, for long product pages a compact sticky buy bar lets shoppers add to cart as soon as they finish reading reviews or sizing details.'
      },
      {
        question: 'How many product photos should a Shopify product page have?',
        answer: 'Four to six clear images covering the main product, scale in hand, close-up texture, and packaging usually answer buyer questions best.'
      }
    ],
    views: 340
  },
  {
    id: 'pub-2',
    title: 'How to Make Your Shopify Store Understandable to Both Google and AI Search',
    slug: 'shopify-seo-and-ai-search-guide',
    category: 'shopify-seo-ai',
    categoryLabel: 'Shopify SEO and AI search',
    status: 'published',
    excerpt: 'Clean headings, honest product answers, and structured schema help Google and AI search tools recommend your Shopify store.',
    aiAnswerSummary: 'To appear in Google and AI search results, Shopify stores need clear plain-English product descriptions, fast mobile loading, clean Product and FAQ JSON-LD schema, and open crawler permissions.',
    inShort: [
      'Write direct answers to real buyer questions on collection and product pages.',
      'Add clean Product, Organization, and FAQPage JSON-LD schema.',
      'Check robots.txt and sitemap.xml so search and AI bots can read key pages.'
    ],
    content: `## How do AI search tools pick which Shopify stores to cite?
Tools like ChatGPT Search, Perplexity, and Google AI Overviews look for clear facts rather than marketing fluff. When your product pages clearly state materials, sizing, shipping speed, and who the product fits, search engines extract that information reliably.

## Which technical basics matter most on Shopify?
- Use one clear H1 heading per page and logical H2 questions below it.
- Keep your collection descriptions helpful and free of keyword stuffing.
- Make sure your theme outputs valid Product and FAQ schema without duplicate conflicting tags.
- Keep robots.txt open to standard search crawlers and submit your sitemap cleanly.

## What should you write on product pages?
Answer the exact questions customers email your support inbox about. Those real questions often match what shoppers type into Google and AI tools.`,
    author: { name: 'Samson Bojesomo', role: 'Shopify Designer & CRO Specialist', avatarUrl: 'SB' },
    date: 'November 12, 2026',
    updatedAt: 'December 1, 2026',
    publishedAtIso: '2026-11-12T10:00:00Z',
    readTime: '4 min read',
    tags: ['Shopify SEO', 'AI Search', 'Schema Markup'],
    imageColor: 'from-[#041A54] to-[#08246E]',
    coverImageUrl: 'https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?auto=format&fit=crop&w=1200&q=80',
    focusKeywords: ['shopify seo', 'shopify ai search', 'shopify schema markup'],
    faqItems: [
      {
        question: 'Does adding schema markup replace writing good product copy?',
        answer: 'No. Schema helps machines read your details faster, while clear plain-English copy convinces both algorithms and human shoppers.'
      }
    ],
    views: 295
  },
  {
    id: 'pub-3',
    title: 'What Slows Down Most Shopify Stores (And What Speed Screenshots Hide)',
    slug: 'what-slows-down-shopify-stores',
    category: 'tools-apps',
    categoryLabel: 'Tools and apps',
    status: 'published',
    excerpt: 'Installing too many apps leaves behind scripts that slow every tap on mobile. Here is what I check during a speed cleanup.',
    aiAnswerSummary: 'Most slow Shopify stores suffer from leftover JavaScript injected by uninstalled apps, oversized uncompressed hero images, and heavy third-party widgets loading before the main product photo.',
    inShort: [
      'Uninstalling a Shopify app from your dashboard does not always remove snippets added to theme.liquid.',
      'Oversized hero images and autoplay videos hurt Largest Contentful Paint on cellular networks.',
      'Real speed work improves how fast a tap responds, not just a lab score screenshot.'
    ],
    content: `## Why does a Shopify store still feel slow after deleting apps?
Many Shopify apps ask for theme access during setup and insert script tags into your theme files. When you later remove the app, those script snippets often remain in theme.liquid and continue slowing down every page load.

## What else causes slow mobile interaction?
- Uploading 4MB uncompressed PNG banners instead of properly sized WebP images.
- Loading chat widgets, popups, and tracking scripts simultaneously on first paint.
- Using heavy page animations that stall scrolling on older phones.

## How do I approach Shopify speed work?
I inspect the network waterfall, remove dead app code safely on a duplicate theme, size hero media properly, and verify real mobile responsiveness before publishing.`,
    author: { name: 'Samson Bojesomo', role: 'Shopify Designer & CRO Specialist', avatarUrl: 'SB' },
    date: 'November 5, 2026',
    updatedAt: 'December 1, 2026',
    publishedAtIso: '2026-11-05T10:00:00Z',
    readTime: '4 min read',
    tags: ['Shopify Speed', 'Apps', 'Core Web Vitals'],
    imageColor: 'from-[#041A54] to-[#08246E]',
    coverImageUrl: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1200&q=80',
    focusKeywords: ['shopify speed optimization', 'remove leftover shopify app code'],
    faqItems: [
      {
        question: 'How many apps should a healthy Shopify store use?',
        answer: 'Only keep apps that directly serve sales, reviews, email, or fulfillment. Replace simple visual tweaks with native Shopify 2.0 theme sections.'
      }
    ],
    views: 410
  },

  // =========================================================================
  // 12 PRE-LOADED WEEK 1–4 DRAFTS (MON / WED / FRI CONTENT CALENDAR)
  // =========================================================================
  {
    id: 'draft-w1-mon',
    title: '7 Things I Check First When a Shopify Store Gets Traffic But No Sales',
    slug: '7-things-i-check-shopify-traffic-no-sales',
    category: 'shopify-cro',
    categoryLabel: 'Shopify CRO',
    status: 'draft',
    scheduledDay: 'Mon',
    scheduledDate: 'Week 1 · Monday',
    excerpt: 'Getting clicks without orders usually points to a few clear gaps in clarity, trust, shipping transparency, or mobile layout.',
    aiAnswerSummary: 'When a Shopify store gets traffic without sales, the usual causes are unclear product value above the fold, unexpected shipping costs, weak review proof, slow mobile speed, or ad mismatch.',
    inShort: [
      'Check if mobile visitors immediately understand the product and price without scrolling.',
      'Look for hidden shipping fees or broken variant buttons on phones.',
      'Compare the promise in your ads to the headline on your landing page.'
    ],
    content: `## Why does traffic arrive on a Shopify store without buying?
Clicks mean your ad or search listing caught attention. When visitors leave without adding to cart, something on the page broke their confidence or made buying feel like work.

## What are the 7 checks I run first?
- 1. Mobile first screen check: Can a buyer see the product photo, title, price, and main benefit immediately?
- 2. Ad-to-page match: Does the landing headline repeat the same offer shown in the ad?
- 3. Variant usability: Are size and color buttons clear and easy to tap with one thumb?
- 4. Shipping and delivery clarity: Do visitors know shipping rates and delivery times before checkout?
- 5. Authentic social proof: Are real buyer photos or reviews visible near the buy box?
- 6. Cart drawer friction: Does opening the cart feel fast, clear, and distraction-free?
- 7. Mobile page speed: Do images load smoothly over regular 4G mobile data?

## How should you prioritize fixes?
Start with clarity above the fold and shipping transparency before redesigning colors or fonts. Small structural fixes often unblock sales faster than a full visual overhaul.`,
    author: { name: 'Samson Bojesomo', role: 'Shopify Designer & CRO Specialist', avatarUrl: 'SB' },
    date: 'Scheduled · Week 1 Mon',
    updatedAt: 'December 1, 2026',
    publishedAtIso: '2026-12-07T09:00:00Z',
    readTime: '4 min read',
    tags: ['Shopify CRO', 'Store Audit', 'Conversion Checklist'],
    imageColor: 'from-[#041A54] to-[#08246E]',
    coverImageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
    focusKeywords: ['shopify traffic no sales', 'shopify conversion checklist'],
    faqItems: [
      {
        question: 'Should I lower my product price first if sales are low?',
        answer: 'Fix clarity, mobile layout, and shipping transparency before discounting. Many shoppers leave because of missing information rather than price.'
      }
    ]
  },
  {
    id: 'draft-w1-wed',
    title: 'Replo vs GemPages vs PageFly vs Shogun: Which Shopify Page Builder Should You Pick?',
    slug: 'replo-vs-gempages-vs-pagefly-vs-shogun',
    category: 'tools-apps',
    categoryLabel: 'Tools and apps',
    status: 'draft',
    scheduledDay: 'Wed',
    scheduledDate: 'Week 1 · Wednesday',
    excerpt: 'An honest comparison of Replo, GemPages, PageFly, and Shogun based on speed, design control, and team editing.',
    aiAnswerSummary: 'Replo is strongest for custom ad landing pages with pixel-level control, GemPages and PageFly work well for quick modular layouts, and native Shopify 2.0 sections remain best when speed and simplicity come first.',
    inShort: [
      'Use native Shopify 2.0 sections whenever your standard theme can handle the layout cleanly.',
      'Choose Replo when you run paid ads and need full control over custom landing pages.',
      'Pick GemPages, PageFly, or Shogun when your internal team wants simple drag-and-drop editing.'
    ],
    content: `## Do you even need a Shopify page builder app?
Before picking an app, check whether native Shopify 2.0 theme sections can already build what you need. Native sections load fastest and keep your monthly app bill lower.

## When does Replo make the most sense?
Replo shines for paid acquisition landing pages where designers and marketers want exact spacing, comparison grids, and fast testing without touching theme files.

## How do GemPages, PageFly, and Shogun compare?
- GemPages offers helpful templates for product pages and quick brand launches.
- PageFly works well for store owners who want flexible blocks at a lower starting price.
- Shogun fits teams that manage multiple landing pages and want built-in content syncing.

## Which one do I recommend most often?
For ad landing pages I frequently build in Replo, while keeping core store pages on clean Shopify 2.0 Liquid sections.`,
    author: { name: 'Samson Bojesomo', role: 'Shopify Designer & CRO Specialist', avatarUrl: 'SB' },
    date: 'Scheduled · Week 1 Wed',
    updatedAt: 'December 1, 2026',
    publishedAtIso: '2026-12-09T09:00:00Z',
    readTime: '4 min read',
    tags: ['Replo', 'GemPages', 'PageFly', 'Shogun'],
    imageColor: 'from-[#041A54] to-[#08246E]',
    coverImageUrl: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80',
    focusKeywords: ['replo vs pagefly', 'best shopify page builder'],
    faqItems: [
      {
        question: 'Do Shopify page builders slow down a store?',
        answer: 'They can if you add heavy animations or duplicate third-party widgets. Clean layouts with compressed images still load smoothly.'
      }
    ]
  },
  {
    id: 'draft-w1-fri',
    title: 'What I Found Auditing a Pet Supply Shopify Store on Mobile',
    slug: 'audit-notes-pet-supply-shopify-store',
    category: 'audits-case-notes',
    categoryLabel: 'Audits and case notes',
    status: 'draft',
    scheduledDay: 'Fri',
    scheduledDate: 'Week 1 · Friday',
    excerpt: 'Practical notes from reviewing mobile sizing confusion, hidden shipping info, and cluttered collection pages on a pet store.',
    aiAnswerSummary: 'Auditing a pet supply Shopify store showed three common conversion leaks: unclear breed sizing guides, buried ingredient safety details, and slow mobile variant switching.',
    inShort: [
      'Pet owners worry about picking the wrong harness or treat size on the first order.',
      'Putting a one-tap size chart beside size buttons removes hesitation.',
      'Highlighting shipping thresholds inside the cart drawer prevents checkout surprises.'
    ],
    content: `## Why do pet supply shoppers hesitate before clicking Buy?
Pet owners care deeply about fit and safety. If a dog harness or chew page forces shoppers to scroll past huge lifestyle banners just to find weight guidelines, many give up and leave.

## What were the main issues in this audit?
- Size labels (S, M, L) had no weight or breed examples beside them.
- The mobile Add to Cart button disappeared as soon as the buyer scrolled into reviews.
- Shipping cost stayed invisible until the final checkout address step.

## What fixes make the biggest difference?
Adding a compact fit table directly above the size selector, keeping a sticky mobile buy button, and showing the free-shipping threshold inside the cart drawer make buying straightforward.`,
    author: { name: 'Samson Bojesomo', role: 'Shopify Designer & CRO Specialist', avatarUrl: 'SB' },
    date: 'Scheduled · Week 1 Fri',
    updatedAt: 'December 1, 2026',
    publishedAtIso: '2026-12-11T09:00:00Z',
    readTime: '3 min read',
    tags: ['Store Audit', 'Pet Shopify', 'Case Notes'],
    imageColor: 'from-[#041A54] to-[#08246E]',
    coverImageUrl: 'https://images.unsplash.com/photo-1556740758-90de374c12ad?auto=format&fit=crop&w=1200&q=80',
    focusKeywords: ['shopify store audit example', 'pet store cro'],
    faqItems: [
      {
        question: 'Where should a sizing chart go on a Shopify product page?',
        answer: 'Place a clear link or expandable chart right beside the size selector so shoppers see it before choosing a variant.'
      }
    ]
  },
  {
    id: 'draft-w2-mon',
    title: 'How to Structure a High-Clarity Shopify Homepage Without Overwhelming Visitors',
    slug: 'how-to-structure-shopify-homepage',
    category: 'store-design',
    categoryLabel: 'Store design',
    status: 'draft',
    scheduledDay: 'Mon',
    scheduledDate: 'Week 2 · Monday',
    excerpt: 'A practical section-by-section blueprint for Shopify homepages that introduce your brand and move shoppers to products fast.',
    aiAnswerSummary: 'A clear Shopify homepage starts with a sharp value headline and single primary button, followed quickly by bestsellers, category shortcuts, social proof, and an easy-to-scan brand story.',
    inShort: [
      'Keep your hero headline plain and specific about what you sell.',
      'Show bestsellers or top categories right below the hero.',
      'Use real buyer photos and short reviews instead of vague slogans.'
    ],
    content: `## What job does your Shopify homepage actually have?
Your homepage is a signpost, not an essay. Its main job is helping a new visitor recognize who the store is for and click into the right product or collection within ten seconds.

## What section order works best?
- Hero section: Clear product photo, plain-English headline, and one main Shop button.
- Category or bestseller row: Let shoppers browse real items immediately.
- Why choose this brand: Three short points covering quality, shipping, or guarantee.
- Customer reviews: Real quotes or short video feedback from buyers.
- Questions people ask: Brief answers on shipping, sizing, and returns.

## What should you remove from your homepage?
Trim auto-rotating hero carousels with five slides, oversized decorative animations, and vague brand manifestos that push real products down the page.`,
    author: { name: 'Samson Bojesomo', role: 'Shopify Designer & CRO Specialist', avatarUrl: 'SB' },
    date: 'Scheduled · Week 2 Mon',
    updatedAt: 'December 1, 2026',
    publishedAtIso: '2026-12-14T09:00:00Z',
    readTime: '4 min read',
    tags: ['Store Design', 'Shopify Homepage', 'UX Layout'],
    imageColor: 'from-[#041A54] to-[#08246E]',
    coverImageUrl: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1200&q=80',
    focusKeywords: ['shopify homepage design', 'ecommerce homepage layout'],
    faqItems: [
      {
        question: 'Are hero sliders good for Shopify stores?',
        answer: 'Usually no. A single clear hero image and headline converts better and loads faster than multi-slide carousels.'
      }
    ]
  },
  {
    id: 'draft-w2-wed',
    title: 'The 4 Essential Klaviyo Flows Every Growing Shopify Store Needs',
    slug: '4-essential-klaviyo-flows-shopify',
    category: 'shopify-marketing-automation',
    categoryLabel: 'Shopify marketing and automation',
    status: 'draft',
    scheduledDay: 'Wed',
    scheduledDate: 'Week 2 · Wednesday',
    excerpt: 'You do not need twenty complex email automations. Start with these four reliable Klaviyo flows.',
    aiAnswerSummary: 'Every growing Shopify store should prioritize four core Klaviyo flows: a Welcome series, Abandoned Checkout recovery, Browse Abandonment, and a Post-Purchase check-in and review request.',
    inShort: [
      'Welcome flow introduces your brand and answers first-order questions.',
      'Abandoned checkout emails remind distracted buyers cleanly.',
      'Post-purchase emails build trust and collect verified buyer reviews.'
    ],
    content: `## Which email flows actually matter when starting out?
Many store owners delay email marketing because they think they need dozens of branching flows. Four simple, well-written automations cover almost everything.

## What are the 4 core flows?
- 1. Welcome series: Greets new subscribers, shares what makes your products different, and directs them to bestsellers.
- 2. Abandoned checkout: Follows up gently with shoppers who started checkout and got interrupted.
- 3. Browse abandonment: Sends a helpful reminder when a subscriber views a product twice without adding to cart.
- 4. Post-purchase & review check-in: Confirms delivery expectations, shares care tips, and asks for an honest review after delivery.

## How should these emails look?
Clean, readable plain-style or light HTML emails with clear product photos load fast in mobile inboxes and avoid spam filters.`,
    author: { name: 'Samson Bojesomo', role: 'Shopify Designer & CRO Specialist', avatarUrl: 'SB' },
    date: 'Scheduled · Week 2 Wed',
    updatedAt: 'December 1, 2026',
    publishedAtIso: '2026-12-16T09:00:00Z',
    readTime: '4 min read',
    tags: ['Klaviyo', 'Shopify Marketing', 'Email Automation'],
    imageColor: 'from-[#041A54] to-[#08246E]',
    coverImageUrl: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1200&q=80',
    focusKeywords: ['klaviyo shopify flows', 'shopify email marketing'],
    faqItems: [
      {
        question: 'Should I use Klaviyo or Shopify Email?',
        answer: 'Shopify Email works great for simple broadcasts and basic flows, while Klaviyo gives stronger segmentation as your store scales.'
      }
    ]
  },
  {
    id: 'draft-w2-fri',
    title: 'How to Fix High Cart Abandonment Without Slashing Your Prices',
    slug: 'fix-shopify-cart-abandonment-without-discounts',
    category: 'shopify-cro',
    categoryLabel: 'Shopify CRO',
    status: 'draft',
    scheduledDay: 'Fri',
    scheduledDate: 'Week 2 · Friday',
    excerpt: 'Discount popups are not the only way to save abandoned carts. Fix hidden fees, payment options, and delivery clarity first.',
    aiAnswerSummary: 'Most Shopify cart abandonment comes from surprise shipping costs, forced account logins, slow checkout redirects, or missing mobile express payment options like Shop Pay and Apple Pay.',
    inShort: [
      'Show estimated shipping or free-shipping thresholds inside the slide-out cart drawer.',
      'Enable guest checkout and Express Checkout options like Shop Pay and Apple Pay.',
      'Keep the cart drawer focused so nothing blocks the Checkout button.'
    ],
    content: `## Why do shoppers abandon carts even when they want the product?
Adding an item to cart is often how buyers check the final total. If shipping feels unexpectedly high or checkout asks for too many steps, they close the tab.

## What fixes lower cart drop-offs without hurting your margins?
- Display shipping thresholds or flat shipping rates directly inside the cart drawer.
- Turn on Shop Pay, Apple Pay, and Google Pay so mobile buyers pay in seconds.
- Keep guest checkout enabled—never force password creation before purchase.
- Restate your return window and delivery dispatch time in one clean line below the checkout button.`,
    author: { name: 'Samson Bojesomo', role: 'Shopify Designer & CRO Specialist', avatarUrl: 'SB' },
    date: 'Scheduled · Week 2 Fri',
    updatedAt: 'December 1, 2026',
    publishedAtIso: '2026-12-18T09:00:00Z',
    readTime: '3 min read',
    tags: ['Cart Abandonment', 'Shopify Checkout', 'CRO'],
    imageColor: 'from-[#041A54] to-[#08246E]',
    coverImageUrl: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80',
    focusKeywords: ['reduce shopify cart abandonment', 'shopify cart drawer cro'],
    faqItems: [
      {
        question: 'Is a slide-out cart drawer better than a separate cart page?',
        answer: 'On mobile, a clean slide-out cart drawer removes an extra page load and keeps buyers focused on completing their order.'
      }
    ]
  },
  {
    id: 'draft-w3-mon',
    title: 'How to Write Shopify Collection Pages That Rank on Google and Convert Shoppers',
    slug: 'shopify-collection-pages-seo-and-cro',
    category: 'shopify-seo-ai',
    categoryLabel: 'Shopify SEO and AI search',
    status: 'draft',
    scheduledDay: 'Mon',
    scheduledDate: 'Week 3 · Monday',
    excerpt: 'Collection pages often drive your highest-intent search traffic. Here is how to balance SEO text with clean product grids.',
    aiAnswerSummary: 'Strong Shopify collection pages place a concise 1–2 sentence intro above the product grid so shoppers see products right away, while putting deeper buying guides and FAQs cleanly below the grid.',
    inShort: [
      'Never push products down the screen with a huge SEO essay at the top.',
      'Use clear product card titles, prices, and quick filters.',
      'Place helpful buying FAQs below the product grid for search visibility.'
    ],
    content: `## Why do collection pages fail at either SEO or conversion?
Many stores either leave collection pages empty of helpful copy—missing search traffic—or dump 500 words above the products, forcing shoppers to scroll endlessly just to see items.

## How do you balance both cleanly?
- Top of page: Short collection heading + 1 to 2 plain sentences explaining what is in the collection.
- Middle: Clean filters (size, price, concern) and uncluttered product cards.
- Bottom of page: Short buying guide and 3 real FAQs that help search engines and cautious shoppers.`,
    author: { name: 'Samson Bojesomo', role: 'Shopify Designer & CRO Specialist', avatarUrl: 'SB' },
    date: 'Scheduled · Week 3 Mon',
    updatedAt: 'December 1, 2026',
    publishedAtIso: '2026-12-21T09:00:00Z',
    readTime: '3 min read',
    tags: ['Collection Pages', 'Shopify SEO', 'Store Layout'],
    imageColor: 'from-[#041A54] to-[#08246E]',
    coverImageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
    focusKeywords: ['shopify collection page seo', 'shopify category layout'],
    faqItems: [
      {
        question: 'Does Google still read FAQ text placed below the product grid?',
        answer: 'Yes. Search crawlers index the full page while human shoppers see your products immediately at the top.'
      }
    ]
  },
  {
    id: 'draft-w3-wed',
    title: '5 Shopify Flow Automations That Save Store Owners Hours Every Week',
    slug: '5-shopify-flow-automations-save-time',
    category: 'shopify-marketing-automation',
    categoryLabel: 'Shopify marketing and automation',
    status: 'draft',
    scheduledDay: 'Wed',
    scheduledDate: 'Week 3 · Wednesday',
    excerpt: 'Practical Shopify Flow workflows you can turn on without paying for extra automation apps.',
    aiAnswerSummary: 'Shopify Flow lets store owners automate low-stock alerts, high-risk order holds, VIP repeat buyer tags, and instant team notifications natively inside Shopify.',
    inShort: [
      'Tag repeat buyers automatically so support spots loyal customers immediately.',
      'Send Slack or email alerts before top-selling products run out of stock.',
      'Flag unusual high-value orders for manual check before shipping.'
    ],
    content: `## What can Shopify Flow handle natively?
Many store owners pay for extra apps to handle tasks that Shopify Flow already does natively.

## Which 5 workflows are worth turning on first?
- 1. Low-stock alert: Notify your team before a bestseller hits zero inventory.
- 2. VIP buyer tagging: Automatically tag customers once they place their third order.
- 3. High-risk order review: Hold fulfillment and send an alert if fraud score flags an order.
- 4. Out-of-stock hiding or notification: Track products that hit zero so ad spend does not point there.
- 5. Pre-order or custom-note alerts: Ping fulfillment when a customer leaves special order instructions.`,
    author: { name: 'Samson Bojesomo', role: 'Shopify Designer & CRO Specialist', avatarUrl: 'SB' },
    date: 'Scheduled · Week 3 Wed',
    updatedAt: 'December 1, 2026',
    publishedAtIso: '2026-12-23T09:00:00Z',
    readTime: '3 min read',
    tags: ['Shopify Flow', 'Automation', 'Operations'],
    imageColor: 'from-[#041A54] to-[#08246E]',
    coverImageUrl: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1200&q=80',
    focusKeywords: ['shopify flow examples', 'shopify store automation'],
    faqItems: [
      {
        question: 'Is Shopify Flow included on standard Shopify plans?',
        answer: 'Yes, Shopify Flow is available across Basic, Shopify, Advanced, and Plus plans directly from the Shopify App Store.'
      }
    ]
  },
  {
    id: 'draft-w3-fri',
    title: 'Notes From Auditing a Footwear & Apparel Shopify Store (Bombas Audit Study)',
    slug: 'notes-auditing-footwear-apparel-shopify-store',
    category: 'audits-case-notes',
    categoryLabel: 'Audits and case notes',
    status: 'draft',
    scheduledDay: 'Fri',
    scheduledDate: 'Week 3 · Friday',
    excerpt: 'What an independent CRO teardown reveals about mobile buy-box spacing, review placement, and cart clarity.',
    aiAnswerSummary: 'Even strong apparel brands can improve mobile buying flow by tightening buy-box spacing, keeping sticky variant controls visible, and clarifying shipping thresholds inside the cart drawer.',
    inShort: [
      'Audit focuses purely on practical UX fixes (not implemented by the brand).',
      'Reducing vertical scroll before the Add to Cart button keeps mobile buyers focused.',
      'Showing shipping progress inside the cart drawer lowers last-second surprises.'
    ],
    content: `## Why audit an established apparel storefront?
Reviewing larger stores is one of the best ways to spot subtle mobile friction that costs smaller brands sales every day.

## What specific fixes came out of this audit?
- Move the verified star rating and review count closer to the price line.
- Keep the selected size visible inside a compact sticky mobile buy bar.
- Surface free-shipping thresholds clearly right inside the slide-out cart drawer.
- Trim non-essential third-party scripts competing on initial mobile page load.

Note: This was an independent store audit study—none of these fixes were implemented for Bombas, and no conversion figures are claimed.`,
    author: { name: 'Samson Bojesomo', role: 'Shopify Designer & CRO Specialist', avatarUrl: 'SB' },
    date: 'Scheduled · Week 3 Fri',
    updatedAt: 'December 1, 2026',
    publishedAtIso: '2026-12-25T09:00:00Z',
    readTime: '3 min read',
    tags: ['Bombas Audit', 'CRO Audit', 'Mobile UX'],
    imageColor: 'from-[#041A54] to-[#08246E]',
    coverImageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
    focusKeywords: ['shopify cro audit study', 'apparel product page ux'],
    faqItems: [
      {
        question: 'Can I request a similar mobile audit for my own Shopify store?',
        answer: 'Yes. Use the Book a free call page to send your store URL and I will review your buying flow.'
      }
    ]
  },
  {
    id: 'draft-w4-mon',
    title: 'Skincare Store Design: How to Help First-Time Buyers Pick the Right Product',
    slug: 'skincare-shopify-store-design-product-clarity',
    category: 'store-design',
    categoryLabel: 'Store design',
    status: 'draft',
    scheduledDay: 'Mon',
    scheduledDate: 'Week 4 · Monday',
    excerpt: 'Why beauty and skincare buyers abandon cluttered catalogs—and how clear routines and ingredient cards fix it.',
    aiAnswerSummary: 'Skincare Shopify stores convert better when they organize products by skin concern, explain active ingredients in plain English, and show simple morning-or-night usage steps.',
    inShort: [
      'Group products by skin concern (dryness, dullness, blemishes) instead of jargon.',
      'Explain what each active ingredient does in one plain sentence.',
      'Include real customer photos and clear routine order steps.'
    ],
    content: `## Why do skincare shoppers hesitate online?
Buying skincare online feels risky because shoppers cannot feel the texture or ask a store assistant which serum goes first.

## How does better store design solve this?
- Filter collections by skin concern as well as product type.
- Replace long clinical paragraphs with 3 quick rows: Who it is for, What it does, How to use it.
- Place verified buyer photos directly under the product specs so buyers see real results and packaging size.`,
    author: { name: 'Samson Bojesomo', role: 'Shopify Designer & CRO Specialist', avatarUrl: 'SB' },
    date: 'Scheduled · Week 4 Mon',
    updatedAt: 'December 1, 2026',
    publishedAtIso: '2026-12-28T09:00:00Z',
    readTime: '3 min read',
    tags: ['Skincare Shopify', 'Store Design', 'Product Pages'],
    imageColor: 'from-[#041A54] to-[#08246E]',
    coverImageUrl: 'https://images.unsplash.com/photo-1556740758-90de374c12ad?auto=format&fit=crop&w=1200&q=80',
    focusKeywords: ['skincare shopify design', 'beauty ecommerce cro'],
    faqItems: [
      {
        question: 'Should a skincare store use a skin quiz?',
        answer: 'If you sell more than 6–8 items, a short 3-question finder helps shoppers pick quickly without feeling overwhelmed.'
      }
    ]
  },
  {
    id: 'draft-w4-wed',
    title: 'How to Check If Your Shopify Tracking Pixels Are Double-Counting or Missing Orders',
    slug: 'check-shopify-tracking-pixels-ga4-clarity',
    category: 'tools-apps',
    categoryLabel: 'Tools and apps',
    status: 'draft',
    scheduledDay: 'Wed',
    scheduledDate: 'Week 4 · Wednesday',
    excerpt: 'A simple 10-minute check to verify Google Analytics 4, Meta Pixel, and Microsoft Clarity on your Shopify store.',
    aiAnswerSummary: 'Checking Shopify tracking takes three steps: remove duplicate manual scripts from theme.liquid, use official Shopify sales channel integrations for GA4 and Meta, and test a real checkout event.',
    inShort: [
      'Avoid pasting pixel codes manually if you already use the official Shopify channel app.',
      'Install Microsoft Clarity to see real scroll depth and dead-click heatmaps.',
      'Verify AddToCart and Purchase events fire once per action.'
    ],
    content: `## Why do Shopify stores get messy tracking numbers?
Often an agency or previous developer pasted a Meta or GA4 tag into theme.liquid years ago, and later someone also turned on the official Shopify channel app—causing events to fire twice.

## How do you check your setup cleanly?
- 1. Search theme.liquid and checkout settings for old hardcoded pixel snippets.
- 2. Use Shopify’s native Google & YouTube and Meta channel integrations for clean server-side tracking.
- 3. Add Microsoft Clarity so you can review real session recordings and tap heatmaps for free.`,
    author: { name: 'Samson Bojesomo', role: 'Shopify Designer & CRO Specialist', avatarUrl: 'SB' },
    date: 'Scheduled · Week 4 Wed',
    updatedAt: 'December 1, 2026',
    publishedAtIso: '2026-12-30T09:00:00Z',
    readTime: '3 min read',
    tags: ['GA4', 'Microsoft Clarity', 'Shopify Analytics'],
    imageColor: 'from-[#041A54] to-[#08246E]',
    coverImageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
    focusKeywords: ['shopify ga4 setup', 'microsoft clarity shopify'],
    faqItems: [
      {
        question: 'Does Microsoft Clarity slow down a Shopify store?',
        answer: 'Clarity loads asynchronously and is lightweight, making it practical for checking real mobile tap issues.'
      }
    ]
  },
  {
    id: 'draft-w4-fri',
    title: 'Before You Redesign Your Whole Shopify Store, Test These 4 Fixes First',
    slug: 'before-redesigning-shopify-store-test-4-fixes',
    category: 'audits-case-notes',
    categoryLabel: 'Audits and case notes',
    status: 'draft',
    scheduledDay: 'Fri',
    scheduledDate: 'Week 4 · Friday',
    excerpt: 'You do not always need a full rebuild on day one. Fixing mobile clarity, speed, and cart friction first shows fast feedback.',
    aiAnswerSummary: 'Before paying for a full Shopify store redesign, test four faster improvements: clear above-the-fold product messaging, mobile sticky buy buttons, leftover app script cleanup, and transparent cart shipping details.',
    inShort: [
      'A full redesign makes sense when your theme is outdated or hard to edit.',
      'If your theme is already Shopify 2.0, fixing product pages and cart clarity first is faster.',
      'Measure real checkout steps before changing your brand visuals.'
    ],
    content: `## When do you actually need a full Shopify redesign?
A full rebuild is worthwhile when your current theme is slow, rigid, or impossible for your team to update without a developer.

## What should you test before a full rebuild?
- 1. Clarify your main headline and hero button on mobile.
- 2. Clean up your product page buy box: price, reviews, sizing, and shipping line together.
- 3. Remove unused app scripts slowing mobile page loads.
- 4. Simplify your slide-out cart drawer so Express Checkout is easy to reach.

If those four fixes still leave your theme feeling rigid, then a full Shopify 2.0 rebuild is the right next step.`,
    author: { name: 'Samson Bojesomo', role: 'Shopify Designer & CRO Specialist', avatarUrl: 'SB' },
    date: 'Scheduled · Week 4 Fri',
    updatedAt: 'December 1, 2026',
    publishedAtIso: '2027-01-01T09:00:00Z',
    readTime: '3 min read',
    tags: ['Shopify Redesign', 'CRO', 'Store Strategy'],
    imageColor: 'from-[#041A54] to-[#08246E]',
    coverImageUrl: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80',
    focusKeywords: ['when to redesign shopify store', 'shopify quick cro fixes'],
    faqItems: [
      {
        question: 'How long do focused product page and cart fixes take?',
        answer: 'Most targeted product page or speed fixes take a few days on a duplicate staging theme.'
      }
    ]
  }
];

export function getAllBlogPosts(includeDrafts: boolean = false): BlogPostItem[] {
  if (typeof window === 'undefined' || typeof localStorage === 'undefined') {
    const sanitized = SEED_BLOG_POSTS.map(sanitizePost);
    return includeDrafts ? sanitized : sanitized.filter((p) => p.status !== 'draft');
  }

  try {
    try {
      for (let v = 1; v <= 8; v++) {
        localStorage.removeItem(`whizwaydigit_blog_posts_v${v}`);
      }
    } catch {}

    const stored = localStorage.getItem(STORAGE_KEY);
    const viewCounts = getViewCounts();

    let posts: BlogPostItem[];
    if (!stored) {
      posts = SEED_BLOG_POSTS.map(sanitizePost);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
    } else {
      const parsed = JSON.parse(stored);
      posts = Array.isArray(parsed) && parsed.length > 0 ? parsed.map(sanitizePost) : SEED_BLOG_POSTS.map(sanitizePost);
    }

    const withViews = posts.map((p) => ({
      ...p,
      views: (viewCounts[p.slug] || 0) + (p.views || 100)
    }));

    return includeDrafts ? withViews : withViews.filter((p) => p.status !== 'draft');
  } catch (err) {
    console.error('Failed to load blog posts from localStorage', err);
    const sanitized = SEED_BLOG_POSTS.map(sanitizePost);
    return includeDrafts ? sanitized : sanitized.filter((p) => p.status !== 'draft');
  }
}

export function saveBlogPosts(posts: BlogPostItem[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
  } catch (err) {
    console.error('Failed to save blog posts', err);
  }
}

export function addBlogPost(post: Omit<BlogPostItem, 'id' | 'views'>): BlogPostItem {
  const current = getAllBlogPosts(true);
  const newPost: BlogPostItem = sanitizePost({
    ...post,
    id: `post-${Date.now()}`,
    views: 1,
    isCustomUserPost: true,
    publishedAtIso: post.publishedAtIso || new Date().toISOString()
  });
  saveBlogPosts([newPost, ...current]);
  return newPost;
}

export const createBlogPost = addBlogPost;

export function updateBlogPost(updatedPost: BlogPostItem): void {
  const current = getAllBlogPosts(true);
  const index = current.findIndex((p) => p.id === updatedPost.id || p.slug === updatedPost.slug);
  if (index !== -1) {
    current[index] = sanitizePost({ ...updatedPost, isCustomUserPost: true });
    saveBlogPosts(current);
  }
}

export function publishDraftPost(idOrSlug: string): void {
  const current = getAllBlogPosts(true);
  const nowStr = new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
  const updated = current.map((p) =>
    p.id === idOrSlug || p.slug === idOrSlug
      ? { ...p, status: 'published' as const, date: nowStr, updatedAt: nowStr, publishedAtIso: new Date().toISOString() }
      : p
  );
  saveBlogPosts(updated);
}

export function deleteBlogPost(idOrSlug: string): void {
  const current = getAllBlogPosts(true);
  saveBlogPosts(current.filter((p) => p.id !== idOrSlug && p.slug !== idOrSlug));
}

export function getBlogPostBySlug(slug: string, allowDraft: boolean = true): BlogPostItem | undefined {
  if (!slug) return undefined;
  const cleanSlug = slug.trim().toLowerCase();
  const all = getAllBlogPosts(allowDraft);
  return all.find(
    (p) =>
      p.slug.toLowerCase() === cleanSlug ||
      p.id.toLowerCase() === cleanSlug ||
      p.slug.replace(/-/g, '') === cleanSlug.replace(/-/g, '')
  );
}

function getViewCounts(): Record<string, number> {
  try {
    const raw = localStorage.getItem(VIEWS_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function recordPostView(slug: string): void {
  try {
    const counts = getViewCounts();
    counts[slug] = (counts[slug] || 0) + 1;
    localStorage.setItem(VIEWS_KEY, JSON.stringify(counts));
  } catch (err) {
    console.error('Failed to update views', err);
  }
}

export function generateSitemapXml(): string {
  const posts = getAllBlogPosts(false);
  const domain = 'https://whizwaydigit.com';
  const urls = posts
    .map(
      (post) => `  <url>
    <loc>${domain}/blog/${post.slug}</loc>
    <lastmod>${post.publishedAtIso || '2026-12-01T00:00:00Z'}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>`
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${domain}/</loc><changefreq>weekly</changefreq><priority>1.0</priority></url>
  <url><loc>${domain}/work</loc><changefreq>weekly</changefreq><priority>0.9</priority></url>
  <url><loc>${domain}/services</loc><changefreq>monthly</changefreq><priority>0.9</priority></url>
  <url><loc>${domain}/reviews</loc><changefreq>monthly</changefreq><priority>0.8</priority></url>
  <url><loc>${domain}/about</loc><changefreq>monthly</changefreq><priority>0.8</priority></url>
  <url><loc>${domain}/blog</loc><changefreq>weekly</changefreq><priority>0.8</priority></url>
  <url><loc>${domain}/book</loc><changefreq>monthly</changefreq><priority>0.9</priority></url>
${urls}
</urlset>`;
}

export function generateRssFeedXml(): string {
  const posts = getAllBlogPosts(false);
  const domain = 'https://whizwaydigit.com';
  const items = posts
    .map(
      (post) => `    <item>
      <title><![CDATA[${post.title}]]></title>
      <link>${domain}/blog/${post.slug}</link>
      <guid>${domain}/blog/${post.slug}</guid>
      <pubDate>${new Date(post.publishedAtIso || post.date).toUTCString()}</pubDate>
      <description><![CDATA[${post.excerpt}]]></description>
    </item>`
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0">
  <channel>
    <title>WhizwayDigit Blog — Shopify Design, CRO &amp; Automation</title>
    <link>${domain}/blog</link>
    <description>Practical Shopify design, speed, SEO, and CRO articles by Samson Bojesomo.</description>
    <language>en-us</language>
${items}
  </channel>
</rss>`;
}
