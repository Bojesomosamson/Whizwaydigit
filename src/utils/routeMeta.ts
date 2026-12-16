import { RouterState } from '../types';
import { getBlogPostBySlug } from '../services/blogStorage';
import { getProjectBySlug } from '../data/projects';
import { servicesData } from '../data/services';
import { OWNER_CONTACT, SCHEMA_SAME_AS } from '../data/creator_profiles';

export interface RouteMeta {
  title: string;
  description: string;
  canonicalUrl: string;
  ogType: 'website' | 'article';
  ogImage: string;
  robots: string;
  schemaGraph: Record<string, unknown>[];
}

export const HOME_FAQS = [
  {
    q: 'What is a Shopify CRO audit?',
    a: 'A Shopify CRO audit is a conversion diagnostic that pinpoints exactly where shoppers drop off between landing on your store and completing checkout. I combine a mobile UX review of your homepage, product pages, and cart drawer with Shopify Analytics, Google Analytics 4 (GA4), and Microsoft Clarity heatmaps. You get a prioritized fix list backed by real session, add-to-cart, and checkout data rather than guesswork.'
  },
  {
    q: "How can I increase my Shopify store's conversion rate?",
    a: 'You increase your Shopify conversion rate by fixing friction above the fold on mobile, clarifying product value, speeding up slow Liquid sections, and streamlining the cart drawer. Most DTC brands lose buyers because variant selectors, shipping clarity, and trust proof are buried below the scroll or slowed down by bloated apps. Paired with GA4 funnel tracking and automated Klaviyo recovery flows, clean Shopify 2.0 or Replo layouts turn existing ad traffic into more completed orders.'
  },
  {
    q: 'Why is my Shopify store getting traffic but no sales?',
    a: 'Getting traffic without sales usually happens when ad clicks land on a slow or confusing product page that fails to build trust in the first five seconds. Hidden shipping costs, weak mobile layout hierarchy, broken cart drawers, and missing social proof cause visitors to bounce before adding to cart. Auditing Shopify Analytics alongside GA4 and Clarity session recordings reveals the exact page element leaking those shoppers.'
  },
  {
    q: 'Which Shopify themes and page builders do you work with?',
    a: 'I work with Shopify and Shopify Plus stores across Shopify 2.0 themes, custom Liquid sections, Replo, GemPages, PageFly, and Shogun. Whether you run Dawn, Prestige, Impulse, or a bespoke storefront, I build clean, modular sections that match your brand and load fast on mobile. Every template stays easy for your team to update inside the Shopify Theme Editor without touching code.'
  },
  {
    q: 'Will my store go offline during a redesign?',
    a: 'No, all work is built in a duplicate staging theme and published only after testing. Your live checkout, inventory, orders, and customer traffic remain completely uninterrupted while we design and build the upgrades. Once you inspect and approve the staging preview across desktop and mobile devices, we push the new theme live cleanly.'
  },
  {
    q: 'How much does Shopify CRO or a store redesign cost?',
    a: 'Project pricing depends on scope—whether you need a focused CRO audit, a high-converting Replo landing page, or a complete Shopify 2.0 store redesign. After inspecting your store URL and conversion bottlenecks, I share a fixed milestone quote with clear deliverables before any work starts. Request a free Shopify CRO audit or book a call to get an exact breakdown for your store.'
  },
  {
    q: 'How do I get started?',
    a: 'Send your store URL for a free CRO audit or book a free call. I will review your mobile storefront alongside key funnel metrics and follow up directly with clear, actionable next steps you can implement right away or have me build for you.'
  }
];

export const CORE_HOME_SCHEMA_GRAPH: Record<string, unknown>[] = [
  {
    '@type': 'ProfessionalService',
    '@id': 'https://whizwaydigit.com/#business',
    name: 'WhizwayDigit',
    url: 'https://whizwaydigit.com',
    logo: 'https://res.cloudinary.com/h4ihjmt1/image/upload/f_auto,q_auto,w_160/v1793628798/My_New_Logo_branded_one_fduvvp.jpg',
    image: 'https://whizwaydigit.com/og-image.jpg',
    description:
      'Shopify CRO specialist and store design agency helping Shopify and Shopify Plus brands increase conversion rates through redesigns, speed optimization and automation.',
    founder: { '@id': 'https://whizwaydigit.com/#samson' },
    areaServed: ['United States', 'United Kingdom', 'Europe', 'Worldwide'],
    serviceType: [
      'Shopify Store Design',
      'Shopify Conversion Rate Optimization',
      'Shopify Speed Optimization',
      'Replo Landing Pages',
      'Klaviyo Email Automation'
    ],
    email: 'info@whizwaydigit.com',
    telephone: '+2348115288446',
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.9',
      bestRating: '5',
      ratingCount: '210'
    },
    makesOffer: {
      '@type': 'Offer',
      name: 'Free Shopify CRO Audit',
      price: '0',
      priceCurrency: 'USD'
    }
  },
  {
    '@type': 'Person',
    '@id': 'https://whizwaydigit.com/#samson',
    name: 'Samson Bojesomo',
    jobTitle: 'Shopify CRO Specialist & Store Designer',
    url: 'https://whizwaydigit.com/about',
    image: 'https://whizwaydigit.com/samson-bojesomo-shopify-cro-expert.webp',
    worksFor: { '@id': 'https://whizwaydigit.com/#business' },
    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: 'Bowen University'
    },
    knowsAbout: [
      'Shopify',
      'Shopify Plus',
      'Shopify 2.0',
      'Liquid',
      'Conversion Rate Optimization',
      'Google Analytics 4',
      'Shopify Analytics',
      'Microsoft Clarity',
      'Replo',
      'Klaviyo',
      'Shopify Flow',
      'Shopify SEO'
    ],
    sameAs: [
      'https://contra.com/bojesomosamson_7r8j3ji9',
      'https://www.linkedin.com/in/samsonwhizwaydigitshopifycroexpert',
      'https://www.behance.net/samsonboj',
      'https://x.com/bojesomo_samson',
      'https://www.instagram.com/whizwaydigit',
      'https://www.upwork.com/freelancers/~014763bef730442a8f'
    ]
  },
  {
    '@type': 'WebSite',
    '@id': 'https://whizwaydigit.com/#website',
    url: 'https://whizwaydigit.com',
    name: 'WhizwayDigit',
    publisher: { '@id': 'https://whizwaydigit.com/#business' }
  }
];

export function resolveLegacyRedirect(pathname: string): string | null {
  const cleanPath = pathname.replace(/\/+$/, '') || '/';
  if (cleanPath === '/portfolio' || cleanPath === '/case-studies') {
    return '/work';
  }
  if (cleanPath.startsWith('/portfolio/')) {
    return `/work/${cleanPath.slice('/portfolio/'.length)}`;
  }
  if (cleanPath.startsWith('/case-studies/')) {
    return `/work/${cleanPath.slice('/case-studies/'.length)}`;
  }
  if (cleanPath === '/insights') {
    return '/blog';
  }
  if (cleanPath.startsWith('/insights/')) {
    return `/blog/${cleanPath.slice('/insights/'.length)}`;
  }
  if (cleanPath === '/contact' || cleanPath === '/book-a-call') {
    return '/book';
  }
  if (cleanPath === '/pricing' || cleanPath.startsWith('/services/')) {
    return '/services';
  }
  if (cleanPath === '/faq' || cleanPath === '/resources') {
    return '/';
  }
  return null;
}

export function parsePath(pathname: string): RouterState {
  const redirected = resolveLegacyRedirect(pathname);
  const cleanPath = (redirected || pathname).replace(/\/+$/, '') || '/';

  if (cleanPath === '/' || cleanPath === '') {
    return { page: 'home' };
  }
  if (cleanPath === '/work') {
    return { page: 'work' };
  }
  if (cleanPath.startsWith('/work/')) {
    const slug = cleanPath.slice('/work/'.length);
    return { page: 'work', projectSlug: slug };
  }
  if (cleanPath === '/services') {
    return { page: 'services' };
  }
  if (cleanPath === '/reviews') {
    return { page: 'reviews' };
  }
  if (cleanPath === '/about') {
    return { page: 'about' };
  }
  if (cleanPath === '/blog') {
    return { page: 'blog' };
  }
  if (cleanPath.startsWith('/blog/')) {
    const slug = cleanPath.slice('/blog/'.length);
    return { page: 'blog', blogSlug: slug };
  }
  if (cleanPath === '/book') {
    return { page: 'book' };
  }
  if (cleanPath === '/privacy-policy') {
    return { page: 'privacy-policy' };
  }
  if (cleanPath === '/terms-conditions') {
    return { page: 'terms-conditions' };
  }
  if (cleanPath === '/refund-policy') {
    return { page: 'refund-policy' };
  }
  if (cleanPath === '/cookies-policy') {
    return { page: 'cookies-policy' };
  }
  if (cleanPath === '/thank-you') {
    return { page: 'thank-you' };
  }

  return { page: '404' };
}

export function formatStateToPath(state: RouterState): string {
  switch (state.page) {
    case 'home':
      return '/';
    case 'work':
      return state.projectSlug ? `/work/${state.projectSlug}` : '/work';
    case 'services':
      return '/services';
    case 'reviews':
      return '/reviews';
    case 'about':
      return '/about';
    case 'blog':
      return state.blogSlug ? `/blog/${state.blogSlug}` : '/blog';
    case 'book':
      return '/book';
    case 'privacy-policy':
      return '/privacy-policy';
    case 'terms-conditions':
      return '/terms-conditions';
    case 'refund-policy':
      return '/refund-policy';
    case 'cookies-policy':
      return '/cookies-policy';
    case 'thank-you':
      return '/thank-you';
    default:
      return '/404';
  }
}

export function getRouteMeta(state: RouterState): RouteMeta {
  const canonicalPath = formatStateToPath(state);
  const canonicalUrl = `https://whizwaydigit.com${canonicalPath === '/' ? '/' : canonicalPath}`;

  let title = 'Shopify CRO Expert & Store Designer | WhizwayDigit';
  let description =
    'Shopify CRO expert Samson Bojesomo helps Shopify brands lift conversions with data-backed redesigns, speed fixes and automation. Get a free store audit.';
  let ogImage = 'https://whizwaydigit.com/og-image.jpg';
  let ogType: 'website' | 'article' = 'website';
  let robots = 'index, follow, max-image-preview:large, max-snippet:-1';

  if (state.page === 'work') {
    if (state.projectSlug) {
      const project = getProjectBySlug(state.projectSlug);
      if (project) {
        title = `${project.title} — ${project.platformBadge || project.projectStatus} Case Study | WhizwayDigit`;
        description = project.description || project.tagline || project.keyMetricText || description;
        if (project.imageUrl && project.imageUrl.startsWith('http')) {
          ogImage = project.imageUrl;
        }
      } else {
        title = 'Shopify Case Study | WhizwayDigit';
      }
    } else {
      title = 'Shopify Work & Store Redesigns | WhizwayDigit';
      description =
        'See client Shopify stores, Replo landing pages, design concepts, and store audits by Samson Bojesomo.';
    }
  } else if (state.page === 'services') {
    title = 'Shopify Services: Design, Speed, SEO, CRO & Automation | WhizwayDigit';
    description =
      'Seven Shopify CRO and store design stages: Plan, Build, Speed and SEO, Get customers, Keep customers, Automate, and Measure and improve.';
  } else if (state.page === 'reviews') {
    title = 'Client Reviews & Video Testimonials | WhizwayDigit';
    description =
      'Watch client feedback videos and read verified 4.9/5 reviews across 210+ Shopify projects from Upwork, Google, and Contra.';
  } else if (state.page === 'about') {
    title = 'About Samson Bojesomo | WhizwayDigit Shopify Specialist';
    description =
      'Meet Samson Bojesomo, Shopify store designer, marketer, and CRO specialist with 7+ years of Shopify experience and 390+ projects delivered.';
  } else if (state.page === 'blog') {
    if (state.blogSlug) {
      const post = getBlogPostBySlug(state.blogSlug);
      if (post) {
        title = `${post.title} | WhizwayDigit Blog`;
        description = post.aiAnswerSummary || post.excerpt;
        ogType = 'article';
        if (post.coverImageUrl && post.coverImageUrl.startsWith('http')) {
          ogImage = post.coverImageUrl;
        }
      } else {
        title = 'Blog Article | WhizwayDigit';
      }
    } else {
      title = 'Shopify CRO, SEO & Store Design Blog | WhizwayDigit';
      description =
        'Plain-English Shopify guides covering conversion rate optimization, store speed, AI search readiness, and automation.';
    }
  } else if (state.page === 'book') {
    title = 'Book a Free Call or Request a Store Audit | WhizwayDigit';
    description =
      'Book a 30-minute Shopify CRO call directly on Calendly or submit your store URL for a free conversion audit backed by Shopify Analytics and GA4.';
  } else if (state.page === 'privacy-policy') {
    title = 'Privacy Policy | WhizwayDigit';
    description = 'Read how WhizwayDigit handles inquiry and Shopify store audit contact details.';
  } else if (state.page === 'terms-conditions') {
    title = 'Terms & Conditions | WhizwayDigit';
    description = 'Project scope, staging delivery, and ownership terms for WhizwayDigit Shopify services.';
  } else if (state.page === 'refund-policy') {
    title = 'Refund Policy | WhizwayDigit';
    description = 'Milestone deposit and cancellation refund policy for WhizwayDigit Shopify projects.';
  } else if (state.page === 'cookies-policy') {
    title = 'Cookies Policy | WhizwayDigit';
    description = 'How WhizwayDigit uses minimal browser storage and session preferences.';
  } else if (state.page === 'thank-you') {
    title = 'Request Received | WhizwayDigit';
    robots = 'noindex, follow';
  } else if (state.page === '404') {
    title = 'Page Not Found | WhizwayDigit';
    description = 'The page you requested could not be found on WhizwayDigit.';
    robots = 'noindex, follow';
  }

  if (state.page === 'home') {
    return {
      title,
      description,
      canonicalUrl,
      ogType,
      ogImage,
      robots,
      schemaGraph: [
        ...CORE_HOME_SCHEMA_GRAPH,
        {
          '@type': 'FAQPage',
          mainEntity: HOME_FAQS.map((item) => ({
            '@type': 'Question',
            name: item.q,
            acceptedAnswer: {
              '@type': 'Answer',
              text: item.a
            }
          }))
        }
      ]
    };
  }

  const schemaGraph: Record<string, unknown>[] = [
    {
      '@type': 'ProfessionalService',
      name: OWNER_CONTACT.brand,
      url: canonicalUrl,
      image: ogImage,
      email: OWNER_CONTACT.email,
      areaServed: ['United States', 'United Kingdom', 'Europe', 'Worldwide'],
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: '4.9',
        bestRating: '5',
        ratingCount: '210'
      },
      founder: {
        '@type': 'Person',
        name: OWNER_CONTACT.name,
        jobTitle: 'Shopify CRO Specialist & Store Designer',
        sameAs: SCHEMA_SAME_AS
      },
      description
    }
  ];

  if (state.page === 'work' && state.projectSlug) {
    const project = getProjectBySlug(state.projectSlug);
    if (project) {
      schemaGraph.push({
        '@type': 'CreativeWork',
        name: project.title,
        description: project.description || project.tagline,
        creator: { '@type': 'Person', name: OWNER_CONTACT.name },
        about: project.servicesProvided,
        url: canonicalUrl
      });
      schemaGraph.push({
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://whizwaydigit.com/' },
          { '@type': 'ListItem', position: 2, name: 'Work', item: 'https://whizwaydigit.com/work' },
          { '@type': 'ListItem', position: 3, name: project.title, item: canonicalUrl }
        ]
      });
    }
  }

  if (state.page === 'services') {
    schemaGraph.push({
      '@type': 'Service',
      serviceType: 'Shopify Store Design, CRO, Analytics Auditing, Speed Optimization, and Automation',
      provider: { '@type': 'Person', name: OWNER_CONTACT.name },
      areaServed: 'Worldwide',
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Shopify Store Services',
        itemListElement: servicesData.map((s) => ({
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: `${s.stageNumber}. ${s.name}`,
            description: s.tagline
          }
        }))
      }
    });

    const allServiceFaqs = servicesData.flatMap((s) => s.faq);
    if (allServiceFaqs.length > 0) {
      schemaGraph.push({
        '@type': 'FAQPage',
        mainEntity: allServiceFaqs.map((f) => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: { '@type': 'Answer', text: f.answer }
        }))
      });
    }
  }

  if (state.page === 'blog' && state.blogSlug) {
    const post = getBlogPostBySlug(state.blogSlug);
    if (post) {
      schemaGraph.push({
        '@type': 'BlogPosting',
        headline: post.title,
        description: post.aiAnswerSummary || post.excerpt,
        datePublished: post.publishedAtIso || '2026-12-01T00:00:00Z',
        dateModified: post.publishedAtIso || '2026-12-01T00:00:00Z',
        author: { '@type': 'Person', name: OWNER_CONTACT.name },
        publisher: {
          '@type': 'Organization',
          name: OWNER_CONTACT.brand,
          logo: { '@type': 'ImageObject', url: OWNER_CONTACT.logoUrl }
        },
        mainEntityOfPage: canonicalUrl
      });

      schemaGraph.push({
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://whizwaydigit.com/' },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://whizwaydigit.com/blog' },
          { '@type': 'ListItem', position: 3, name: post.title, item: canonicalUrl }
        ]
      });

      if (post.faqItems && post.faqItems.length > 0) {
        schemaGraph.push({
          '@type': 'FAQPage',
          mainEntity: post.faqItems.map((f) => ({
            '@type': 'Question',
            name: f.question,
            acceptedAnswer: { '@type': 'Answer', text: f.answer }
          }))
        });
      }
    }
  }

  return {
    title,
    description,
    canonicalUrl,
    ogType,
    ogImage,
    robots,
    schemaGraph
  };
}
