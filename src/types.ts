export interface ServiceBenefit {
  title: string;
  description: string;
}

export interface ServiceProcessStep {
  step: number;
  title: string;
  description: string;
}

export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface ServiceItem {
  id: string;
  stageNumber: string;
  name: string;
  slug: string;
  iconName: string;
  tagline: string;
  whoItIsFor: string;
  briefDescription: string;
  fullDescription: string;
  included: string[];
  benefits: ServiceBenefit[];
  process: ServiceProcessStep[];
  faq: ServiceFAQ[];
  relatedSlugs: string[];
}

export interface ProjectMetric {
  label: string;
  value: string;
  description: string;
}

export interface ProjectTestimonial {
  quote: string;
  author: string;
  role: string;
  company: string;
}

export type ProjectWorkStatus = 'Client work' | 'Concept' | 'Audit';

export interface ProjectItem {
  id: string;
  title: string;
  slug: string;
  category: 'shopify-store' | 'cro' | 'replo-landing' | 'audit' | string;
  projectStatus: ProjectWorkStatus;
  client: string;
  industry?: string;
  year: string;
  platformBadge?: string;
  metricBadge?: string;
  keyMetricText?: string;
  tagline: string;
  description: string;
  role?: string;
  servicesProvided?: string[];
  isConcept?: boolean;
  disclaimer?: string;
  problem: string;
  whatIDid: string;
  howIDidIt: string;
  solution: string;
  strategy?: string;
  tags?: string[];
  objectives?: string[];
  processSteps?: { step: string; title: string; desc: string }[];
  keyFeatures?: string[];
  technologies?: string[];
  results: string[];
  metrics: ProjectMetric[];
  testimonial?: ProjectTestimonial;
  liveUrl?: string;
  imageColor: string;
  imageUrl?: string;
  mobileImageUrl?: string;
  desktopImageUrl?: string;
}

export interface BlogPostAuthor {
  name: string;
  role: string;
  avatarUrl: string;
}

export type BlogCategorySlug =
  | 'shopify-cro'
  | 'shopify-seo-ai'
  | 'store-design'
  | 'audits-case-notes'
  | 'tools-apps'
  | 'shopify-marketing-automation';

export interface BlogPostItem {
  id: string;
  title: string;
  slug: string;
  category: BlogCategorySlug | string;
  categoryLabel?: string;
  status?: 'published' | 'draft';
  scheduledDate?: string;
  scheduledDay?: 'Mon' | 'Wed' | 'Fri';
  excerpt: string;
  inShort?: string[];
  content: string;
  author: BlogPostAuthor;
  date: string;
  updatedAt?: string;
  readTime: string;
  tags: string[];
  imageColor: string;
  coverImageUrl?: string;
  focusKeywords?: string[];
  aiAnswerSummary?: string;
  faqItems?: { question: string; answer: string }[];
  publishedAtIso?: string;
  isCustomUserPost?: boolean;
  views?: number;
  commentsCount?: number;
}

export interface ContactSubmission {
  name: string;
  email: string;
  whatsapp?: string;
  storeUrl?: string;
  biggestProblem: string;
  honeypot?: string;
}

export type PageName =
  | 'home'
  | 'work'
  | 'services'
  | 'reviews'
  | 'about'
  | 'blog'
  | 'book'
  | 'privacy-policy'
  | 'terms-conditions'
  | 'refund-policy'
  | 'cookies-policy'
  | 'thank-you'
  | '404';

export interface RouterState {
  page: PageName;
  serviceSlug?: string;
  blogSlug?: string;
  projectSlug?: string;
  searchQuery?: string;
  selectedCategory?: string;
}
