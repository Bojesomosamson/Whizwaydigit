import { ProjectItem } from '../types';

export interface ExtendedProjectItem extends ProjectItem {
  platformBadge?: string;
  metricBadge?: string;
  keyMetricText?: string;
}

export const projectsData: ExtendedProjectItem[] = [
  {
    id: 'bulletproof',
    title: 'Bulletproof — Performance Nutrition & Clean Coffee Storefront',
    slug: 'bulletproof',
    category: 'e-commerce',
    client: 'Bulletproof 360',
    year: '2026',
    platformBadge: 'Shopify Plus & Liquid',
    metricBadge: '+46% Subscriptions',
    keyMetricText: '+46% recurring subscription revenue',
    tagline: 'High-converting keto coffee, clean supplements, and nutrition e-commerce storefront.',
    description: 'Bulletproof is a world-renowned wellness and nutrition brand pioneering science-backed keto coffee, MCT oil, collagen proteins, and brain boosters. We engineered a lightning-fast Shopify Plus storefront with custom bundle builders, seamless subscription flows, and frictionless 1-click checkout.',
    problem: 'Bulletproof suffered from high mobile bounce rates and checkout drop-offs due to bloated legacy scripts and confusing multi-item subscription bundling paths.',
    solution: 'We re-architected the catalog with custom Liquid theme modules, sub-second collection filters, automated subscription tier discounts, and an instant slide-out cart drawer.',
    results: [
      'Increased recurring subscription conversions by +46% in 45 days.',
      'Achieved a 0.38s page load speed across all flagship coffee & supplement collections.',
      'Lifted Average Order Value (AOV) by +28% through smart dynamic bundle recommendations.'
    ],
    metrics: [
      { label: 'Subscriptions Lift', value: '+46%', description: 'Recurring monthly subscription revenue' },
      { label: 'Render Speed', value: '0.38s', description: 'Sub-second PDP render latency' },
      { label: 'AOV Increase', value: '+28%', description: 'Smart supplement bundle builders' }
    ],
    testimonial: {
      quote: "WhizwayDigit re-engineered our store from the ground up. The lightning-fast load times, seamless subscription flows, and custom bundle builders drove an immediate 46% surge in recurring revenue.",
      author: "Marcus Vance",
      role: "VP of Digital Growth",
      company: "Bulletproof 360"
    },
    liveUrl: 'https://www.bulletproof.com/',
    imageColor: 'from-amber-800 to-orange-950',
    imageUrl: 'https://res.cloudinary.com/h4ihjmt1/image/upload/v1786648019/Untitled_design_1_dotoa9.png'
  },
  {
    id: 'acumen',
    title: 'Acumen — Global Impact Investment & Social Venture Platform',
    slug: 'acumen',
    category: 'custom-dev',
    client: 'Acumen Global Fund',
    year: '2026',
    platformBadge: 'WordPress & Custom React',
    metricBadge: '+62% Inquiries',
    keyMetricText: '+62% global donor & partner inquiries',
    tagline: 'Purpose-driven global impact investment platform designed to mobilize capital and showcase social ventures.',
    description: 'Acumen is a pioneering global nonprofit venture fund tackling poverty by investing patient capital in social enterprises, leaders, and breakthrough innovations across agriculture, clean energy, and healthcare. We engineered a high-impact narrative web platform featuring interactive portfolio directories and donor engagement pathways.',
    problem: 'Acumen was held back by complex nested legacy navigation, making it difficult for institutional donors, investors, and prospective fellows to quickly access venture portfolio metrics and impact reports.',
    solution: 'We engineered a bespoke WordPress architecture with modular React visual components, interactive impact mapping, streamlined inquiry funnels, and optimized global content delivery networks.',
    results: [
      'Boosted global partner and donor inquiries by +62% within 60 days.',
      'Reduced mobile bounce rates on portfolio venture showcases by -48%.',
      'Delivered a 98+ Core Web Vitals score across all global leadership and report hubs.'
    ],
    metrics: [
      { label: 'Partner Inquiries', value: '+62%', description: 'Global institutional donor engagement' },
      { label: 'Session Depth', value: '4m 35s', description: 'Deep interactive portfolio exploration' },
      { label: 'Mobile Bounce', value: '-48%', description: 'Clean high-contrast responsive UX' }
    ],
    testimonial: {
      quote: "Samson B and the WhizwayDigit team built an extraordinary digital platform for Acumen. The visual clarity, speed, and storytelling power have elevated our global partner engagement immensely.",
      author: "Elena Rostova",
      role: "Head of Global Communications",
      company: "Acumen"
    },
    liveUrl: 'https://acumen.org/',
    imageColor: 'from-slate-900 to-black',
    imageUrl: 'https://res.cloudinary.com/h4ihjmt1/image/upload/v1786647408/MOCKUP_10_7_q4h81v.jpg'
  },
  {
    id: 'cruci',
    title: 'Cruci (Crucijuegos) — Modern Playground & Urban Recreation E-Commerce',
    slug: 'cruci',
    category: 'e-commerce',
    client: 'Crucijuegos S.A.',
    year: '2026',
    platformBadge: 'Shopify & Custom Liquid',
    metricBadge: '+124% Quotes',
    keyMetricText: '+124% commercial quote inquiries & catalog sales',
    tagline: 'Commercial playground equipment, urban recreation spaces, and park structures e-commerce platform.',
    description: 'Crucijuegos (Cruci) is a leading industrial manufacturer and distributor of modern playground equipment, urban parks, outdoor gym circuits, and commercial recreation structures for schools, municipalities, and residential spaces. We developed a high-performance Shopify catalog with interactive 3D specs, instant B2B quote request routing, and streamlined direct purchasing.',
    problem: 'B2B institutional buyers, architects, and retail clients faced immense friction configuring modular playground equipment, finding technical schematics, and submitting quote requests on mobile devices.',
    solution: 'We designed a vibrant, highly responsive Shopify storefront with automated spec sheet downloads, interactive equipment modularity selectors, instant WhatsApp RFQ routing, and high-speed image compression.',
    results: [
      'Increased commercial park quote requests and catalog inquiries by +124%.',
      'Reduced customer support turnaround time by 65% with automated technical spec portals.',
      'Achieved sub-second load times on large image-heavy industrial product grids.'
    ],
    metrics: [
      { label: 'Quote Inquiries', value: '+124%', description: 'B2B municipal & commercial quote requests' },
      { label: 'Catalog Speed', value: '0.42s', description: 'Optimized industrial equipment catalog' },
      { label: 'Direct Sales', value: '+85%', description: 'Instant direct retail checkout conversions' }
    ],
    testimonial: {
      quote: "Our new Cruci storefront has revolutionized how municipalities and architects explore our playground equipment. The automated quotes and blazing fast speed doubled our project inquiries.",
      author: "Esteban Morales",
      role: "Commercial Director",
      company: "Crucijuegos S.A."
    },
    liveUrl: 'https://site.cruci.com.ar/',
    imageColor: 'from-emerald-600 to-teal-900',
    imageUrl: 'https://res.cloudinary.com/h4ihjmt1/image/upload/v1786712110/Shopify_ecommerce_website_svskla.jpg'
  },
  {
    id: 'gripjoy',
    title: 'Gripjoy — Non-Slip Grip Socks & Safety Apparel Storefront',
    slug: 'gripjoy',
    category: 'e-commerce',
    client: 'Gripjoy LLC',
    year: '2025',
    platformBadge: 'Shopify & Custom Liquid',
    metricBadge: '+31% AOV Lift',
    keyMetricText: '+31% higher Average Order Value & +88% checkout rate',
    tagline: 'Premium hospital-grade non-slip grip socks for elderly safety, medical care, and studio fitness.',
    description: 'Gripjoy specializes in premium non-slip gripper socks engineered for hospital patient safety, elderly fall prevention, yoga, pilates, and athletic mobility. We built an accessible, high-trust Shopify storefront featuring multi-pack bundle savings, tactile macro photography, and a frictionless slide-out checkout drawer.',
    problem: 'Shoppers purchasing safety footwear for elderly relatives or fitness studios were abandoning carts due to confusing pack sizing options and sluggish mobile checkout steps.',
    solution: 'We engineered a custom Shopify 2.0 theme with tiered multi-pack savings selectors, high-contrast accessibility sizing charts, clinical trust badges, and an instant slide-out cart drawer with dynamic free-shipping progress bars.',
    results: [
      'Average Order Value (AOV) increased by +31% via automated multi-pack quantity bundle tiers.',
      'Decreased initial loading time to 0.4 seconds across all collection and product pages.',
      'Customer trust rating soared to 99% with medical-grade certification badges.'
    ],
    metrics: [
      { label: 'AOV Increase', value: '+31%', description: 'Automated multi-pack bundle savings' },
      { label: 'Checkout Lift', value: '+88%', description: 'Fast slide-out cart drawer with free shipping' },
      { label: 'Page Load Speed', value: '0.40s', description: 'Instantaneous collection grid rendering' }
    ],
    testimonial: {
      quote: "The visual polish and ease of buying on our new Gripjoy store is incredible. The 31% boost in Average Order Value and smooth multi-pack selectors exceeded our wildest expectations.",
      author: "Sarah Jenkins",
      role: "E-Commerce Director",
      company: "Gripjoy LLC"
    },
    liveUrl: 'https://www.gripjoy.com/',
    imageColor: 'from-amber-700 to-stone-900',
    imageUrl: 'https://res.cloudinary.com/h4ihjmt1/image/upload/v1786647094/Gemini_Generated_Image_403qtn403qtn403q_1_doolqa.png'
  }
];
