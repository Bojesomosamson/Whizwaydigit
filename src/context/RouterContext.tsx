import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { RouterState } from '../types';
import { getBlogPostBySlug } from '../services/blogStorage';
import { getProjectBySlug } from '../data/projects';
import { servicesData } from '../data/services';
import { OWNER_CONTACT, SCHEMA_SAME_AS } from '../data/creator_profiles';

interface RouterContextType {
  state: RouterState;
  navigate: (path: string) => void;
  goBack: () => void;
}

const RouterContext = createContext<RouterContextType | undefined>(undefined);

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

export const RouterProvider = ({ children }: { children: ReactNode }) => {
  const [state, setState] = useState<RouterState>(() => {
    const pathname = window.location.pathname;
    const redirected = resolveLegacyRedirect(pathname);
    if (redirected) {
      window.history.replaceState(null, '', redirected);
    }
    return parsePath(pathname);
  });

  useEffect(() => {
    const handlePopState = () => {
      const redirected = resolveLegacyRedirect(window.location.pathname);
      if (redirected) {
        window.history.replaceState(null, '', redirected);
      }
      setState(parsePath(window.location.pathname));
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = (path: string) => {
    if (path.startsWith('http')) {
      window.location.assign(path);
      return;
    }

    const redirected = resolveLegacyRedirect(path);
    const targetPath = redirected || path;
    const stateObj = parsePath(targetPath);
    setState(stateObj);
    window.history.pushState(null, '', targetPath);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const goBack = () => {
    window.history.back();
  };

  useEffect(() => {
    const canonicalPath = formatStateToPath(state);
    const canonicalUrl = `https://whizwaydigit.com${canonicalPath === '/' ? '/' : canonicalPath}`;

    let title = 'Shopify CRO Expert & Store Designer | WhizwayDigit';
    let description =
      'Shopify CRO specialist Samson Bojesomo helps Shopify brands increase conversion rates with data-backed store redesigns, speed fixes and automation. Get a free store audit.';
    let ogImage = 'https://whizwaydigit.com/samson-bojesomo-shopify-cro-expert.webp';
    let ogType = 'website';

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
        '7 clear Shopify services: Plan, Build, Speed and SEO, Get customers, Keep customers, Automate, and Measure and improve.';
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
        'Request a free Shopify conversion audit backed by Shopify Analytics, GA4, and mobile UX review, or book a call directly with Samson Bojesomo.';
    } else if (state.page === 'privacy-policy') {
      title = 'Privacy Policy | WhizwayDigit';
    } else if (state.page === 'terms-conditions') {
      title = 'Terms & Conditions | WhizwayDigit';
    } else if (state.page === 'refund-policy') {
      title = 'Refund Policy | WhizwayDigit';
    } else if (state.page === 'cookies-policy') {
      title = 'Cookies Policy | WhizwayDigit';
    } else if (state.page === 'thank-you') {
      title = 'Request Received | WhizwayDigit';
    } else if (state.page === '404') {
      title = 'Page Not Found | WhizwayDigit';
    }

    document.title = title;

    const upsertMeta = (attr: 'name' | 'property', key: string, content: string) => {
      let el = document.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    upsertMeta('name', 'description', description);
    upsertMeta('property', 'og:type', ogType);
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:image', ogImage);
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);
    upsertMeta('name', 'twitter:image', ogImage);

    let canonicalEl = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonicalEl) {
      canonicalEl = document.createElement('link');
      canonicalEl.rel = 'canonical';
      document.head.appendChild(canonicalEl);
    }
    canonicalEl.href = canonicalUrl;

    const existingSchema = document.getElementById('seo-schema');
    if (existingSchema) {
      existingSchema.remove();
    }

    if (state.page === 'home') {
      return;
    }

    const schemaNodes: Record<string, unknown>[] = [
      {
        '@type': 'ProfessionalService',
        name: OWNER_CONTACT.brand,
        url: canonicalUrl,
        image: OWNER_CONTACT.logoUrl,
        email: OWNER_CONTACT.email,
        areaServed: 'Worldwide',
        aggregateRating: {
          '@type': 'AggregateRating',
          ratingValue: '4.9',
          bestRating: '5',
          ratingCount: '210'
        },
        founder: {
          '@type': 'Person',
          name: OWNER_CONTACT.name,
          jobTitle: 'Shopify Designer, Marketer & CRO Specialist',
          sameAs: SCHEMA_SAME_AS
        },
        description
      }
    ];

    if (state.page === 'work' && state.projectSlug) {
      const project = getProjectBySlug(state.projectSlug);
      if (project) {
        schemaNodes.push({
          '@type': 'CreativeWork',
          name: project.title,
          description: project.description || project.tagline,
          creator: {
            '@type': 'Person',
            name: OWNER_CONTACT.name
          },
          about: project.servicesProvided,
          url: canonicalUrl
        });
        schemaNodes.push({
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
      schemaNodes.push({
        '@type': 'Service',
        serviceType: 'Shopify Store Design, CRO, Analytics Auditing, Speed Optimization, and Automation',
        provider: {
          '@type': 'Person',
          name: OWNER_CONTACT.name
        },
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
        schemaNodes.push({
          '@type': 'FAQPage',
          mainEntity: allServiceFaqs.map((f) => ({
            '@type': 'Question',
            name: f.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: f.answer
            }
          }))
        });
      }
    }

    if (state.page === 'blog' && state.blogSlug) {
      const post = getBlogPostBySlug(state.blogSlug);
      if (post) {
        schemaNodes.push({
          '@type': 'BlogPosting',
          headline: post.title,
          description: post.aiAnswerSummary || post.excerpt,
          datePublished: post.publishedAtIso || '2026-12-01T00:00:00Z',
          dateModified: post.publishedAtIso || '2026-12-01T00:00:00Z',
          author: {
            '@type': 'Person',
            name: OWNER_CONTACT.name
          },
          publisher: {
            '@type': 'Organization',
            name: OWNER_CONTACT.brand,
            logo: {
              '@type': 'ImageObject',
              url: OWNER_CONTACT.logoUrl
            }
          },
          mainEntityOfPage: canonicalUrl
        });

        schemaNodes.push({
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://whizwaydigit.com/' },
            { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://whizwaydigit.com/blog' },
            { '@type': 'ListItem', position: 3, name: post.title, item: canonicalUrl }
          ]
        });

        if (post.faqItems && post.faqItems.length > 0) {
          schemaNodes.push({
            '@type': 'FAQPage',
            mainEntity: post.faqItems.map((f) => ({
              '@type': 'Question',
              name: f.question,
              acceptedAnswer: {
                '@type': 'Answer',
                text: f.answer
              }
            }))
          });
        }
      }
    }

    const schemaScript = document.createElement('script');
    schemaScript.id = 'seo-schema';
    schemaScript.type = 'application/ld+json';
    schemaScript.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': schemaNodes
    });
    document.head.appendChild(schemaScript);
  }, [state]);

  useEffect(() => {
    const handleLinkClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const anchor = target.closest('a');
      if (anchor && anchor.getAttribute('href')?.startsWith('/') && !anchor.getAttribute('target')) {
        const href = anchor.getAttribute('href');
        if (href) {
          e.preventDefault();
          navigate(href);
        }
      }
    };

    document.addEventListener('click', handleLinkClick);
    return () => document.removeEventListener('click', handleLinkClick);
  }, []);

  return (
    <RouterContext.Provider value={{ state, navigate, goBack }}>
      {children}
    </RouterContext.Provider>
  );
};

export const useRouter = () => {
  const context = useContext(RouterContext);
  if (!context) {
    throw new Error('useRouter must be used within a RouterProvider');
  }
  return context;
};
