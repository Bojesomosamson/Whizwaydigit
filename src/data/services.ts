import { ServiceItem } from '../types';

export interface ServiceCategoryGroup {
  category: 'Website Development' | 'Optimization' | 'Automation';
  tagline: string;
  services: ServiceItem[];
}

export const servicesData: ServiceItem[] = [
  // -------------------------------------------------------------
  // CATEGORY 1: WEBSITE DEVELOPMENT
  // -------------------------------------------------------------
  {
    id: 's1',
    name: 'E-commerce Website Development',
    slug: 'ecommerce-website-development',
    iconName: 'ShoppingBag',
    tagline: 'High-converting custom Shopify and WooCommerce digital storefronts.',
    briefDescription: 'Custom Shopify 2.0 and WooCommerce architectures engineered for frictionless checkout, fast loading, and maximum order value.',
    fullDescription: 'We build high-converting e-commerce storefronts tailored specifically to your product line. From bespoke Shopify 2.0 Liquid themes to scalable WooCommerce setups, we eliminate cart friction, optimize mobile conversions, configure fast slide-out cart drawers, and implement secure multi-currency payment gateways.',
    benefits: [
      { title: 'Frictionless Cart & Checkout', description: 'Engineered slide-out drawers, upsell recommendations, and one-click express checkout pathways.' },
      { title: 'Sub-Second Product Catalogs', description: 'Zero lag on product collection pages, instant variant selectors, and optimized image compression.' },
      { title: 'Integrated Payment Ecosystems', description: 'Seamless setup for Stripe, PayPal, Apple Pay, Google Pay, Klarna, and local gateway integrations.' }
    ],
    process: [
      { step: 1, title: 'Store Architecture & Strategy', description: 'Analyzing your product matrix, buyer personas, inventory rules, and conversion funnels.' },
      { step: 2, title: 'Bespoke UI/UX Storefront Design', description: 'Crafting high-fidelity product pages, cart drawers, and collection layouts in Figma.' },
      { step: 3, title: 'Liquid & Theme Engineering', description: 'Developing clean custom theme sections with zero redundant plugins to maintain lightning speed.' },
      { step: 4, title: 'Payment, Tax & Launch QA', description: 'Simulating live transactions, configuring tax rules, and conducting mobile responsiveness audits.' }
    ],
    faq: [
      { question: 'Which platforms do you specialize in for e-commerce?', answer: 'We specialize primarily in Shopify 2.0 (custom Liquid theme engineering) and WooCommerce (WordPress), as well as custom headless e-commerce builds.' },
      { question: 'Can you migrate my existing store without losing orders or SEO?', answer: 'Yes! We perform complete store migrations preserving customers, order history, product data, reviews, and search engine ranking redirects.' }
    ],
    relatedSlugs: ['custom-website-development', 'conversion-rate-optimization', 'ecommerce-automation']
  },
  {
    id: 's2',
    name: 'Custom Website Development',
    slug: 'custom-website-development',
    iconName: 'FileCode',
    tagline: 'Bespoke, pixel-perfect web platforms built for speed and effortless scalability.',
    briefDescription: 'Tailored websites crafted from scratch using modern WordPress (Elementor/ACF), React, and Tailwind CSS without bloated templates.',
    fullDescription: 'Avoid generic, cookie-cutter templates that slow down your business. We engineer tailored web platforms from the ground up to match your exact brand identity and functional requirements. Built with clean code standards, crisp typography, and intuitive administrative controls that allow your team to manage content effortlessly.',
    benefits: [
      { title: '100% Unique Brand Architecture', description: 'Tailored visual layouts designed from scratch to establish institutional authority in your niche.' },
      { title: 'Sub-Second Page Load Speed', description: 'Clean semantic markup and lightweight assets targeting 95+ PageSpeed scores.' },
      { title: 'Intuitive Content Management', description: 'Custom Elementor Pro or ACF fields that make editing text, media, and pages simple for your team.' }
    ],
    process: [
      { step: 1, title: 'Discovery & Blueprinting', description: 'Mapping out user journeys, site architecture, speed targets, and conversion objectives.' },
      { step: 2, title: 'Figma Component Mockups', description: 'Designing interactive desktop and mobile mockups with crisp typography and balanced negative space.' },
      { step: 3, title: 'Code Assembly & Integration', description: 'Building the custom platform with responsive CSS, semantic HTML5, and dynamic content fields.' },
      { step: 4, title: 'Testing & Launch Handover', description: 'Rigorous cross-browser testing, SEO checklist verification, and team walkthrough training.' }
    ],
    faq: [
      { question: 'Do you use pre-made off-the-shelf templates?', answer: 'Never. Every website is custom-architected to guarantee maximum speed, distinct visual identity, and clean code.' },
      { question: 'Will I be able to easily edit text and images after launch?', answer: 'Yes. We deliver user-friendly visual admin setups and provide personalized video training so you can manage your website with ease.' }
    ],
    relatedSlugs: ['ecommerce-website-development', 'website-redesign-development', 'speed-performance-optimization']
  },
  {
    id: 's3',
    name: 'Website Redesign & Development',
    slug: 'website-redesign-development',
    iconName: 'RefreshCw',
    tagline: 'Modernize your outdated web presence to recapture lost traffic and sales.',
    briefDescription: 'Complete visual overhaul and structural rebuilding that modernizes your brand, eliminates technical debt, and boosts conversions.',
    fullDescription: 'If your current website looks dated, loads sluggishly, or fails to convert visitors into inquiries, our full redesign service is the solution. We audit user friction points and rebuild your website with a fresh, modern aesthetic, improved mobile responsiveness, and clean architecture while fully preserving your existing search ranking authority.',
    benefits: [
      { title: 'Preserved SEO Rankings', description: 'Carefully planned 301 redirects and URL mapping to safeguard and enhance your organic search authority.' },
      { title: 'Modern Visual Elevation', description: 'Sleek, high-contrast layouts, polished typography, and responsive micro-interactions.' },
      { title: 'Immediate Conversion Uplift', description: 'Streamlined contact forms, sticky mobile CTAs, and clear value propositions.' }
    ],
    process: [
      { step: 1, title: 'Legacy Site & Traffic Audit', description: 'Analyzing heatmaps, drop-off points, current page load bottlenecks, and top keyword rankings.' },
      { step: 2, title: 'Information Architecture Redesign', description: 'Restructuring navigation menus and content flows to eliminate user confusion.' },
      { step: 3, title: 'Modern Layout Construction', description: 'Developing the new website on a staging environment with cutting-edge UI/UX standards.' },
      { step: 4, title: 'Zero-Downtime Launch', description: 'Switching DNS and deploying redirects seamlessly without interrupting your live business.' }
    ],
    faq: [
      { question: 'Will my website experience downtime during the redesign?', answer: 'No. We develop the entire new website on a secure staging server. Your existing site remains active until the final launch switch.' },
      { question: 'Can we migrate all our blog posts and existing pages?', answer: 'Yes, we seamlessly transfer your legacy content, format it to match the new design, and verify that all links remain intact.' }
    ],
    relatedSlugs: ['custom-website-development', 'conversion-rate-optimization', 'ux-ui-optimization']
  },
  {
    id: 's4',
    name: 'Landing Page Development',
    slug: 'landing-page-development',
    iconName: 'Layout',
    tagline: 'Hyper-focused campaign pages engineered for maximum ad conversion.',
    briefDescription: 'Single-topic, high-persuasion conversion machines optimized for Google Ads, Meta Ads, and lead generation campaigns.',
    fullDescription: 'Sending paid advertising traffic to a generic homepage burns ad budget. We build high-converting, single-purpose landing pages engineered specifically around your primary call-to-action. Featuring persuasive typography, sticky mobile conversion bars, interactive proof elements, and sub-second load times that keep bounce rates at an absolute minimum.',
    benefits: [
      { title: 'High-Converting Copy & Layout', description: 'Laser-focused structure guiding user attention directly toward booking, calling, or buying.' },
      { title: 'Sub-500ms Mobile Load Speed', description: 'Ultra-lightweight code ensuring visitors on cellular connections never bounce before the page loads.' },
      { title: 'A/B Testing & Tracking Ready', description: 'Seamless integration with Google Tag Manager, Meta Pixel, Hotjar, and analytics tools.' }
    ],
    process: [
      { step: 1, title: 'Offer & Audience Alignment', description: 'Deconstructing your target demographic pain points, positioning hooks, and campaign goals.' },
      { step: 2, title: 'Direct-Response Wireframe', description: 'Structuring headlines, objection busters, testimonials, and trust badges for maximum persuasion.' },
      { step: 3, title: 'High-Impact Development', description: 'Building the landing page with mobile-first CSS, fast forms, and click-to-call triggers.' },
      { step: 4, title: 'Conversion Tracking Setup', description: 'Configuring conversion tracking pixels, custom events, and webhook routing to your CRM.' }
    ],
    faq: [
      { question: 'Can you connect the landing page directly to my CRM or email tool?', answer: 'Yes, we integrate forms directly with HubSpot, Klaviyo, Mailchimp, ActiveCampaign, Zapier, or WhatsApp.' },
      { question: 'Do you create multi-step lead capture forms?', answer: 'Yes, we build interactive multi-step qualification forms that dramatically improve completion rates compared to long static forms.' }
    ],
    relatedSlugs: ['conversion-rate-optimization', 'marketing-automation', 'speed-performance-optimization']
  },

  // -------------------------------------------------------------
  // CATEGORY 2: OPTIMIZATION
  // -------------------------------------------------------------
  {
    id: 's5',
    name: 'Conversion Rate Optimization',
    slug: 'conversion-rate-optimization',
    iconName: 'TrendingUp',
    tagline: 'Data-driven audits and UI refinements to turn existing traffic into revenue.',
    briefDescription: 'Scientific user journey analysis, heatmap diagnostics, and checkout optimization to maximize revenue per visitor.',
    fullDescription: 'If your website receives visitors but fails to produce consistent sales or inquiries, Conversion Rate Optimization (CRO) identifies and resolves the leaks in your funnel. We analyze user recording sessions, drop-off points, form friction, and call-to-action visibility to engineer high-converting pathways that boost your bottom line.',
    benefits: [
      { title: 'Maximized Return on Ad Spend (ROAS)', description: 'Extract significantly more value and leads from your existing web traffic without increasing ad spend.' },
      { title: 'Checkout & Cart Friction Removal', description: 'Eliminating unnecessary form fields and confusing steps that cause cart abandonment.' },
      { title: 'Data-Backed Improvements', description: 'Actionable UI/UX refinements based on heatmap recordings and user behavior analytics.' }
    ],
    process: [
      { step: 1, title: 'Behavior Analytics & Heatmap Audit', description: 'Installing session recording tools to discover where users hesitate, scroll, or bounce.' },
      { step: 2, title: 'Friction Point Identification', description: 'Cataloging layout defects, confusing copy, hidden CTAs, and mobile usability obstacles.' },
      { step: 3, title: 'Conversion Architecture Implementation', description: 'Deploying sticky CTA bars, social proof badges, optimized forms, and clear value propositions.' },
      { step: 4, title: 'A/B Testing & Monitoring', description: 'Comparing variant performance to mathematically validate conversion lift.' }
    ],
    faq: [
      { question: 'How soon can we expect to see results from CRO?', answer: 'Most clients notice significant improvements in lead submissions and checkout completions within 14 to 30 days of deploying the optimized elements.' },
      { question: 'Do I need high traffic for CRO to be effective?', answer: 'Even moderate traffic benefits immediately from usability fixes, mobile friction reduction, and form optimizations.' }
    ],
    relatedSlugs: ['ux-ui-optimization', 'speed-performance-optimization', 'landing-page-development']
  },
  {
    id: 's6',
    name: 'SEO & Search Optimization',
    slug: 'seo-search-optimization',
    iconName: 'Search',
    tagline: 'Technical and on-page SEO engineering to dominate organic search results.',
    briefDescription: 'Comprehensive technical SEO, structured schema markup, keyword architecture, and search visibility optimization.',
    fullDescription: 'A visually stunning website is only effective if your target audience can find it on Google. We implement robust technical on-page SEO, rich schema markup, semantic HTML hierarchies, image optimizations, and fast indexing strategies that ensure search engines understand and rank your business prominently.',
    benefits: [
      { title: 'Structured Schema Markup', description: 'Rich snippets (Local Business, Product, FAQ, Organization) that make your search listings stand out.' },
      { title: 'Clean Technical Architecture', description: 'XML sitemaps, robots.txt, canonical URLs, and heading hierarchy aligned with Google guidelines.' },
      { title: 'Sustained Organic Lead Generation', description: 'Attracting high-intent prospective buyers actively searching for your exact services.' }
    ],
    process: [
      { step: 1, title: 'SEO Health & Keyword Audit', description: 'Evaluating crawl errors, missing meta tags, heading structures, and competitive search terms.' },
      { step: 2, title: 'On-Page Architecture Tuning', description: 'Optimizing titles, meta descriptions, alt tags, and internal linking structures.' },
      { step: 3, title: 'Schema & Rich Snippet Injection', description: 'Implementing JSON-LD structured data to trigger rich cards and star ratings on Google.' },
      { step: 4, title: 'Search Console & Indexing Setup', description: 'Submitting sitemaps to Google Search Console and verifying indexation status.' }
    ],
    faq: [
      { question: 'Do you guarantee #1 ranking on Google?', answer: 'No honest professional guarantees #1 rankings because algorithms evolve, but we strictly implement proven white-hat technical practices that reliably secure first-page visibility.' },
      { question: 'Is SEO a one-time project or ongoing?', answer: 'We set up complete technical and on-page foundations during web builds, and also offer ongoing optimization retainers for aggressive competitive growth.' }
    ],
    relatedSlugs: ['speed-performance-optimization', 'website-redesign-development', 'custom-website-development']
  },
  {
    id: 's7',
    name: 'Speed & Performance Optimization',
    slug: 'speed-performance-optimization',
    iconName: 'Zap',
    tagline: 'Sub-second page speeds and 95+ Google PageSpeed Core Web Vitals.',
    briefDescription: 'Eliminating code bloat, optimizing database queries, compressing assets, and configuring CDNs for instant loading.',
    fullDescription: 'Every second of delay reduces customer conversions by up to 20%. We diagnose and eliminate the root causes of slow websites: bloated JavaScript, uncompressed media, render-blocking scripts, and inefficient server caching. We tune your website to achieve sub-second load times and green 90-100 Google Core Web Vitals scores across all devices.',
    benefits: [
      { title: 'Sub-1-Second Load Times', description: 'Instantaneous page rendering that captivates visitors and cuts bounce rates in half.' },
      { title: '95+ Google PageSpeed Score', description: 'Passing all Core Web Vitals metrics (LCP, FID/INP, CLS) on both mobile and desktop.' },
      { title: 'Better Ad Quality Scores', description: 'Faster landing pages result in lower cost-per-click on Google Ads and Meta Ads.' }
    ],
    process: [
      { step: 1, title: 'Speed Benchmark Diagnostics', description: 'Running PageSpeed Insights, GTmetrix, and WebPageTest to isolate render bottlenecks.' },
      { step: 2, title: 'Asset & Media Compression', description: 'Converting imagery to modern WebP/AVIF formats and lazy-loading off-screen assets.' },
      { step: 3, title: 'Code & Script Minification', description: 'Deferring non-essential JavaScript, removing unused CSS, and cleaning database queries.' },
      { step: 4, title: 'CDN & Caching Optimization', description: 'Configuring server-level caching headers and edge delivery networks (Cloudflare).' }
    ],
    faq: [
      { question: 'Can you speed up my existing WordPress or Shopify site without breaking layout?', answer: 'Yes! We optimize existing themes safely on staging or with backups, guaranteeing zero visual degradation or broken functionality.' },
      { question: 'Why does mobile speed matter so much?', answer: 'Over 70% of web traffic is mobile. Google ranks sites based on mobile-first indexing, and mobile visitors are the quickest to abandon slow pages.' }
    ],
    relatedSlugs: ['conversion-rate-optimization', 'custom-website-development', 'ecommerce-website-development']
  },
  {
    id: 's8',
    name: 'UX/UI Optimization',
    slug: 'ux-ui-optimization',
    iconName: 'Eye',
    tagline: 'Intuitive user interface design and effortless digital customer journeys.',
    briefDescription: 'Refining typography, visual balance, mobile touch ergonomics, and interaction design for seamless usability.',
    fullDescription: 'Great web design is invisible—it guides users effortlessly to their desired outcome without confusion. We audit and refine your visual hierarchy, spacing, contrast ratios, and touch navigation. By eliminating confusing menus and cluttered layouts, we create an intuitive digital interface that visitors love navigating.',
    benefits: [
      { title: 'Mobile-First Touch Ergonomics', description: 'Buttons and navigation targets perfectly sized for thumbs on mobile devices (44px+ minimum).' },
      { title: 'Refined Typographic Hierarchy', description: 'High-contrast, legible font pairings that communicate your value propositions clearly.' },
      { title: 'Streamlined Navigation Paths', description: 'Intuitive menu structures that allow customers to find products or services in 2 clicks or less.' }
    ],
    process: [
      { step: 1, title: 'UX Audit & Usability Heuristics', description: 'Evaluating current interfaces against Nielsen Norman usability standards.' },
      { step: 2, title: 'Wireframe Layout Refinements', description: 'Realigning elements using mathematical grid ratios, negative space, and visual flow principles.' },
      { step: 3, title: 'High-Fidelity Component Styling', description: 'Crafting polished interactive states, form inputs, modal dialogs, and button feedback.' },
      { step: 4, title: 'User Testing & Implementation', description: 'Testing interaction responsiveness across different screen sizes and input methods.' }
    ],
    faq: [
      { question: 'What is the difference between UI and UX?', answer: 'UX (User Experience) is how the website works and how easily visitors accomplish tasks. UI (User Interface) is how the website looks, including typography, colors, and styling.' },
      { question: 'Can you redesign our interface without changing our backend?', answer: 'Yes! We can create a modern frontend design and apply it directly on top of your existing CMS or backend platform.' }
    ],
    relatedSlugs: ['conversion-rate-optimization', 'website-redesign-development', 'custom-website-development']
  },

  // -------------------------------------------------------------
  // CATEGORY 3: AUTOMATION
  // -------------------------------------------------------------
  {
    id: 's9',
    name: 'AI & Business Automation',
    slug: 'ai-business-automation',
    iconName: 'Sparkles',
    tagline: 'Custom AI workflows, automated lead routing, and intelligent operations.',
    briefDescription: 'Integrating smart AI chatbots, automated CRM data pipelines, and workflow automations to save hours of manual work.',
    fullDescription: 'Free your team from repetitive manual tasks. We engineer custom AI and business automation workflows using tools like Make, Zapier, and custom API webhooks. From intelligent 24/7 AI customer support chatbots trained on your business data to automated lead qualification and instant WhatsApp/CRM sync, we make your business run on autopilot.',
    benefits: [
      { title: '24/7 AI Lead Capture & Support', description: 'Smart chatbots that answer customer questions accurately and capture qualified leads day and night.' },
      { title: 'Zero Manual Data Entry', description: 'Instantly sync form submissions and booking requests across your CRM, spreadsheets, and team chat.' },
      { title: 'Faster Customer Response Time', description: 'Trigger immediate automated email and WhatsApp confirmations the second a client reaches out.' }
    ],
    process: [
      { step: 1, title: 'Workflow & Bottleneck Analysis', description: 'Mapping manual repetitive tasks, communication delays, and tool ecosystems in your business.' },
      { step: 2, title: 'AI & Automation Architecture', description: 'Designing multi-step logic workflows, AI knowledge bases, and API triggers.' },
      { step: 3, title: 'Integration & Webhook Deployment', description: 'Connecting your website forms to CRM, WhatsApp API, Google Sheets, Slack, or email tools.' },
      { step: 4, title: 'Testing, Safeguards & Training', description: 'Simulating complex edge cases, validating data integrity, and training your team on monitoring.' }
    ],
    faq: [
      { question: 'Which automation platforms do you use?', answer: 'We build integrations with Zapier, Make (Integromat), OpenAI API, custom webhooks, WhatsApp Business API, and native CMS automation engines.' },
      { question: 'Can the AI chatbot be trained on our specific company data and policies?', answer: 'Yes! We train custom AI knowledge bases exclusively on your FAQs, product catalogs, service sheets, and pricing rules so it responds accurately.' }
    ],
    relatedSlugs: ['ecommerce-automation', 'marketing-automation', 'custom-website-development']
  },
  {
    id: 's10',
    name: 'E-commerce Automation',
    slug: 'ecommerce-automation',
    iconName: 'ShoppingBag',
    tagline: 'Automate order processing, inventory sync, and customer retention.',
    briefDescription: 'Streamlining Shopify/WooCommerce operations with automated fulfillment routing, back-in-stock alerts, and review collection.',
    fullDescription: 'Scaling an online store requires automated operations. We implement hands-off e-commerce workflows that handle order tracking notifications, automated inventory threshold alerts, multi-channel stock synchronization, post-purchase review requests, and personalized re-order reminders that maximize customer lifetime value.',
    benefits: [
      { title: 'Automated Post-Purchase Journeys', description: 'Deliver personalized order tracking, review request triggers, and dynamic cross-sell recommendations.' },
      { title: 'Real-Time Inventory & Order Sync', description: 'Prevent stock-outs and overselling with automated alerts across sales channels.' },
      { title: 'Boosted Repeat Customer Rate', description: 'Automate replenishment reminders and loyalty rewards to keep customers buying repeatedly.' }
    ],
    process: [
      { step: 1, title: 'E-commerce Operations Audit', description: 'Reviewing current post-purchase communication, fulfillment triggers, and customer touchpoints.' },
      { step: 2, title: 'Automation Workflow Design', description: 'Designing branching logic for first-time buyers vs. VIP repeat clients.' },
      { step: 3, title: 'Platform & App Integration', description: 'Configuring Shopify Flow, Klaviyo, Judge.me/Yotpo, and inventory management webhooks.' },
      { step: 4, title: 'End-to-End Test Transactions', description: 'Placing test orders to ensure timing triggers, email delivery, and CRM updates function flawlessly.' }
    ],
    faq: [
      { question: 'Will this work with my existing Shopify or WooCommerce store?', answer: 'Yes! We integrate directly with your current store, apps, and shipping providers without disrupting active sales.' },
      { question: 'How does automated review collection help my store?', answer: 'Automated timing (sending review requests 5-7 days after delivery) generates up to 4x more customer photo reviews and social proof.' }
    ],
    relatedSlugs: ['ecommerce-website-development', 'marketing-automation', 'ai-business-automation']
  },
  {
    id: 's11',
    name: 'Marketing Automation',
    slug: 'marketing-automation',
    iconName: 'Mail',
    tagline: 'Automated email sequences, SMS alerts, and lead nurturing funnels.',
    briefDescription: 'High-converting Klaviyo, Mailchimp, and CRM email automation flows that generate revenue while you sleep.',
    fullDescription: 'Turn cold website leads into loyal, repeat customers with automated marketing funnels. We design and write high-converting email sequences and SMS triggers—including welcome series, abandoned cart recovery, browse abandonment, post-purchase upsells, and win-back campaigns that continuously generate revenue on autopilot.',
    benefits: [
      { title: 'Recover Abandoned Carts', description: 'High-converting 3-part abandoned cart recovery sequences that win back up to 15-25% of lost revenue.' },
      { title: 'Automated Lead Nurturing', description: 'Nurture new subscribers into paying clients with strategic, value-packed welcome series.' },
      { title: 'Predictable Hands-Off Revenue', description: 'Automated email flows consistently drive 20-30% of total store or business revenue.' }
    ],
    process: [
      { step: 1, title: 'Customer Lifecycle Mapping', description: 'Identifying key subscriber milestones: opt-in, browse, cart addition, purchase, and churn risk.' },
      { step: 2, title: 'Persuasive Copywriting & Design', description: 'Writing engaging email copy and designing mobile-responsive email templates in Figma.' },
      { step: 3, title: 'Flow Logic & Segmentation Setup', description: 'Configuring conditional splits, delay timers, and smart suppression filters in Klaviyo or Mailchimp.' },
      { step: 4, title: 'Deliverability & Spam Testing', description: 'Verifying SPF/DKIM/DMARC email authentication to guarantee primary inbox delivery.' }
    ],
    faq: [
      { question: 'Which email marketing platforms do you support?', answer: 'We specialize in Klaviyo (for e-commerce), Mailchimp, ActiveCampaign, Brevo, and HubSpot.' },
      { question: 'Do you provide the email copywriting and design as well?', answer: 'Yes, we provide end-to-end service including conversion copywriting, branded responsive email templates, and technical flow configuration.' }
    ],
    relatedSlugs: ['ecommerce-automation', 'landing-page-development', 'conversion-rate-optimization']
  }
];

export const serviceCategoryGroups: ServiceCategoryGroup[] = [
  {
    category: 'Website Development',
    tagline: 'Bespoke web engineering built for sub-second speeds, mobile responsiveness, and high conversion.',
    services: servicesData.filter((s) =>
      ['ecommerce-website-development', 'custom-website-development', 'website-redesign-development', 'landing-page-development'].includes(s.slug)
    )
  },
  {
    category: 'Optimization',
    tagline: 'Scientific data audits, Core Web Vitals speed tuning, and UX refinements to maximize revenue per visitor.',
    services: servicesData.filter((s) =>
      ['conversion-rate-optimization', 'seo-search-optimization', 'speed-performance-optimization', 'ux-ui-optimization'].includes(s.slug)
    )
  },
  {
    category: 'Automation',
    tagline: 'Smart AI workflows, e-commerce operations, and automated marketing sequences that scale your business on autopilot.',
    services: servicesData.filter((s) =>
      ['ai-business-automation', 'ecommerce-automation', 'marketing-automation'].includes(s.slug)
    )
  }
];
