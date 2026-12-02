import { ServiceItem } from '../types';

export const servicesData: ServiceItem[] = [
  {
    id: 'stage-01',
    stageNumber: '01',
    name: 'Plan',
    slug: 'plan',
    iconName: 'Compass',
    tagline: 'Full store audit and clear priority plan before touching code.',
    whoItIsFor: 'Shopify store owners who get traffic but want to know exactly why visitors leave without buying.',
    briefDescription: 'I pair mobile storefront UX checks with Shopify Analytics, GA4, and session data to locate every conversion leak from landing page to checkout.',
    fullDescription: 'Checking a storefront by eye alone cannot reveal every drop-off. For a complete 100% conversion audit, I combine mobile UX inspection with Shopify Analytics, Google Analytics 4 (GA4), and tools like Microsoft Clarity—tracking sessions, visitor behavior, add-to-cart rates, and checkout abandonment so we know precisely what is leaking and how to fix it.',
    included: [
      'Shopify Analytics & Google Analytics 4 (GA4) funnel investigation',
      'Sessions, visitor behavior, add-to-cart & checkout drop-off audit',
      'Mobile homepage, product page, and cart drawer UX teardown',
      'App & speed script audit + prioritized CRO fix roadmap'
    ],
    benefits: [
      { title: '100% Data + UX Clarity', description: 'Spot both visual UX friction and hidden funnel leaks inside Shopify Analytics and GA4.' },
      { title: 'Exact Fix Priorities', description: 'Know what to fix first based on actual visitor behavior, add-to-cart, and checkout numbers.' }
    ],
    process: [
      { step: 1, title: 'Inspect Store Analytics', description: 'Investigate Shopify Analytics, GA4, and Clarity to trace sessions, add-to-cart, and checkout drop-offs.' },
      { step: 2, title: 'Audit Storefront UX', description: 'Walk the mobile buying journey alongside your numbers to isolate every blocked or leaking area.' },
      { step: 3, title: 'Deliver CRO Action Plan', description: 'Receive a prioritized fix plan your team can run immediately or have me build on staging.' }
    ],
    faq: [
      { question: 'Do I need to commit to a full redesign after an audit?', answer: 'No. You can use the audit checklist with your own team or hire me to implement the fixes.' }
    ],
    relatedSlugs: ['build', 'speed-and-seo']
  },
  {
    id: 'stage-02',
    stageNumber: '02',
    name: 'Build',
    slug: 'build',
    iconName: 'ShoppingBag',
    tagline: 'Shopify 2.0 storefronts, theme rebuilds, and Replo landing pages.',
    whoItIsFor: 'Brands launching a new Shopify store, outgrowing a clunky template, or needing focused Replo landing pages.',
    briefDescription: 'I design and build clean Shopify 2.0 themes, product pages, and Replo, GemPages, PageFly, or Shogun landing pages.',
    fullDescription: 'I build Shopify stores that look sharp, load cleanly on phones, and let your team edit text and images easily in the Shopify editor. Every page is built around helping buyers understand your product and complete checkout.',
    included: [
      'Custom Shopify 2.0 storefront or theme redesign',
      'Replo, GemPages, PageFly, or Shogun landing pages',
      'Product page layout with clear variants, specs, and trust blocks',
      'Clean slide-out cart drawer and Express Checkout setup'
    ],
    benefits: [
      { title: 'Easy to Edit', description: 'Built with clean Shopify 2.0 sections so you can update text and photos without touching code.' },
      { title: 'Mobile-First Buying', description: 'Thumb-friendly buttons, readable pricing, and clear product details on small screens.' }
    ],
    process: [
      { step: 1, title: 'Wireframe & Design', description: 'I lay out key pages in Figma so you approve the structure first.' },
      { step: 2, title: 'Build on Staging', description: 'I code the theme or Replo pages in a duplicate Shopify theme so your live store stays safe.' },
      { step: 3, title: 'QA & Launch', description: 'I test mobile checkout, links, and screen sizes before publishing live.' }
    ],
    faq: [
      { question: 'Will my live store go offline while you build?', answer: 'No. I build in a duplicate staging theme and only publish after you review and approve everything.' }
    ],
    relatedSlugs: ['plan', 'speed-and-seo', 'get-customers']
  },
  {
    id: 'stage-03',
    stageNumber: '03',
    name: 'Speed and SEO',
    slug: 'speed-and-seo',
    iconName: 'Zap',
    tagline: 'Faster mobile loading, technical SEO, and AI search readiness.',
    whoItIsFor: 'Shopify stores slowed down by leftover app code, heavy images, or missing technical SEO basics.',
    briefDescription: 'I clean up bloated theme code, optimize images, fix Core Web Vitals bottlenecks, and add clean schema markup.',
    fullDescription: 'Slow stores lose mobile shoppers before the product photo even loads. I audit your theme scripts, compress heavy media, fix layout shifts, and add structured metadata so Google and AI search engines understand your store clearly.',
    included: [
      'Leftover app script cleanup and Liquid optimization',
      'Image sizing and lazy-loading setup for faster mobile load',
      'Clean heading hierarchy, canonical tags, and Product/FAQ JSON-LD schema',
      'Before-and-after Lighthouse and Core Web Vitals report'
    ],
    benefits: [
      { title: 'Better Mobile Experience', description: 'Shoppers tap variant buttons and scroll without frustrating lag or jumping elements.' },
      { title: 'Search & AI Clarity', description: 'Clean structured data helps Google and AI search tools read your product and FAQ content accurately.' }
    ],
    process: [
      { step: 1, title: 'Benchmark Speed & Crawl', description: 'I record current mobile load metrics and scan for broken tags or heavy assets.' },
      { step: 2, title: 'Clean Code & Schema', description: 'I trim unused scripts, optimize media, and wire up clean JSON-LD schema.' },
      { step: 3, title: 'Verify & Report', description: 'I test every interactive button and share clear before/after speed metrics.' }
    ],
    faq: [
      { question: 'Do you break store features to fake a higher speed score?', answer: 'No. I clean actual script bloat and heavy media rather than hiding problems with risky hacks.' }
    ],
    relatedSlugs: ['build', 'measure-and-improve']
  },
  {
    id: 'stage-04',
    stageNumber: '04',
    name: 'Get customers',
    slug: 'get-customers',
    iconName: 'TrendingUp',
    tagline: 'Conversion rate optimization and high-clarity ad landing pages.',
    whoItIsFor: 'Stores already running Meta, TikTok, or Google ads that want more visitors to turn into buyers.',
    briefDescription: 'I align landing pages with your ad promise, remove checkout friction, and test clearer product page layouts.',
    fullDescription: 'Sending paid traffic to a weak product page wastes ad spend. I tighten message match between your ads and landing page, highlight proof where buyers hesitate, and remove unnecessary checkout hurdles.',
    included: [
      'Ad-to-page message match review',
      'High-contrast product buy box and sticky mobile CTA',
      'Social proof, guarantees, and objection-answering FAQ placement',
      'Clean cart drawer with transparent shipping details'
    ],
    benefits: [
      { title: 'Stronger Ad Efficiency', description: 'Help more of the traffic you already pay for move from product page to checkout.' },
      { title: 'Fewer Drop-Offs', description: 'Remove surprise shipping shocks and confusing form steps before payment.' }
    ],
    process: [
      { step: 1, title: 'Review Traffic & Ads', description: 'I compare your top ad angles with what visitors see on the landing page.' },
      { step: 2, title: 'Rebuild Key Sections', description: 'I clarify headlines, proof, pricing, and mobile add-to-cart controls.' },
      { step: 3, title: 'Launch & Track', description: 'I monitor checkout steps and heatmaps to verify the changes work.' }
    ],
    faq: [
      { question: 'Can you build dedicated Replo pages for specific Meta or TikTok ads?', answer: 'Yes. Dedicated Replo pages are one of the fastest ways to test better offers and layout clarity.' }
    ],
    relatedSlugs: ['build', 'keep-customers', 'measure-and-improve']
  },
  {
    id: 'stage-05',
    stageNumber: '05',
    name: 'Keep customers',
    slug: 'keep-customers',
    iconName: 'Mail',
    tagline: 'Email signup capture, welcome flows, and post-purchase follow-ups.',
    whoItIsFor: 'Shopify brands relying solely on one-time ad clicks who want repeat customers through email.',
    briefDescription: 'I set up clean Klaviyo welcome flows, abandoned cart reminders, and post-purchase review requests.',
    fullDescription: 'Winning a first customer takes real work. I connect Klaviyo or Shopify Email to follow up automatically when someone abandons a cart, subscribes to your list, or receives their order.',
    included: [
      'Clean on-brand email popup and footer signup setup',
      'Welcome email flow introducing your brand clearly',
      'Abandoned checkout recovery emails with plain, helpful reminders',
      'Post-purchase delivery check-in and review request flow'
    ],
    benefits: [
      { title: 'Recover Missed Checkouts', description: 'Follow up gently with shoppers who got distracted before finishing payment.' },
      { title: 'Collect Real Reviews', description: 'Ask happy buyers for feedback after their package arrives.' }
    ],
    process: [
      { step: 1, title: 'Map Customer Touchpoints', description: 'You and I agree on the essential flows: welcome, cart recovery, and post-purchase.' },
      { step: 2, title: 'Write & Build Templates', description: 'I design clean, fast-loading emails in Klaviyo or Shopify Email.' },
      { step: 3, title: 'Test & Turn On', description: 'I test triggers and sender settings before activating live.' }
    ],
    faq: [
      { question: 'Which email tools do you work with?', answer: 'Primarily Klaviyo and native Shopify Email, connected directly to your store customer events.' }
    ],
    relatedSlugs: ['get-customers', 'automate']
  },
  {
    id: 'stage-06',
    stageNumber: '06',
    name: 'Automate',
    slug: 'automate',
    iconName: 'Cpu',
    tagline: 'Shopify Flow rules and store workflow automation to save manual work.',
    whoItIsFor: 'Growing Shopify merchants tired of doing repetitive order tagging, stock alerts, and lead routing by hand.',
    briefDescription: 'I configure Shopify Flow, webhook integrations, and back-office notifications so routine tasks happen automatically.',
    fullDescription: 'As order volume grows, small manual tasks eat up your week. I set up reliable Shopify Flow automations and clean integrations so low-stock alerts, VIP order tagging, and inquiry routing happen without manual effort.',
    included: [
      'Shopify Flow rules for order tagging, high-risk alerts, and low-stock notifications',
      'Automated contact and audit lead routing to email or spreadsheets',
      'Clean review app and fulfillment notification triggers',
      'Simple documentation showing how every automation works'
    ],
    benefits: [
      { title: 'Fewer Manual Mistakes', description: 'Routine order flags and team notifications run consistently in the background.' },
      { title: 'More Time for Growth', description: 'Spend your hours on products and customers instead of repetitive admin work.' }
    ],
    process: [
      { step: 1, title: 'List Repetitive Tasks', description: 'I list the manual checks or notifications slowing your week down.' },
      { step: 2, title: 'Build & Connect Flows', description: 'I configure Shopify Flow or clean webhook triggers with safeguards.' },
      { step: 3, title: 'Test Edge Cases', description: 'I run test orders and form submissions so every alert fires properly.' }
    ],
    faq: [
      { question: 'Do I need expensive third-party tools for Shopify automation?', answer: 'Not always. Many useful store workflows run natively inside Shopify Flow at no extra app cost.' }
    ],
    relatedSlugs: ['keep-customers', 'measure-and-improve']
  },
  {
    id: 'stage-07',
    stageNumber: '07',
    name: 'Measure and improve',
    slug: 'measure-and-improve',
    iconName: 'BarChart3',
    tagline: 'Clean tracking, heatmaps, and steady improvements backed by real data.',
    whoItIsFor: 'Store owners who want clear numbers on where shoppers click, scroll, and drop off—without messy tracking.',
    briefDescription: 'I verify your GA4, Meta Pixel, and Microsoft Clarity setup and review real shopper behavior for ongoing fixes.',
    fullDescription: 'Guessing what to change next rarely works. I make sure your analytics, checkout events, and heatmaps record cleanly, then turn what real shoppers do into simple monthly improvements.',
    included: [
      'Google Analytics 4 and Shopify checkout event check',
      'Microsoft Clarity heatmap and session recording setup',
      'Monthly drop-off review and prioritized fix list',
      'Clear plain-English notes on what changed and why'
    ],
    benefits: [
      { title: 'Reliable Numbers', description: 'Stop making decisions from broken pixel events or duplicate tracking scripts.' },
      { title: 'Steady Progress', description: 'Improve your store step by step based on how real visitors actually behave.' }
    ],
    process: [
      { step: 1, title: 'Check Tracking Setup', description: 'I verify ViewContent, AddToCart, InitiateCheckout, and Purchase events.' },
      { step: 2, title: 'Watch Real Sessions', description: 'I review Clarity heatmaps and recordings to spot confusion.' },
      { step: 3, title: 'Ship Practical Fixes', description: 'I refine weak sections and check the next round of data.' }
    ],
    faq: [
      { question: 'Do you guarantee a specific percentage jump in sales?', answer: 'No honest specialist can guarantee an exact percentage beforehand. I fix real usability, speed, and clarity bottlenecks so your store performs better.' }
    ],
    relatedSlugs: ['plan', 'get-customers']
  }
];
