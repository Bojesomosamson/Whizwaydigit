import { ProjectItem } from '../types';

export interface ExtendedProjectItem extends ProjectItem {
  platformBadge?: string;
  metricBadge?: string;
  keyMetricText?: string;
}

export const projectsData: ExtendedProjectItem[] = [
  {
    id: 'p0',
    title: 'Cyrion — Tech & AI Innovation Platform',
    slug: 'cyrion',
    category: 'custom-dev',
    client: 'Cyrion Tech',
    year: '2026',
    platformBadge: 'WordPress & Elementor',
    metricBadge: '+49% Leads',
    keyMetricText: '+49% qualified enterprise leads',
    tagline: 'High-converting enterprise tech & AI web platform built for scaling companies.',
    description: 'High-converting enterprise tech & AI web platform built for scaling companies. Engineered with crisp dark UI typography, interactive product demos, and sub-second loading speeds.',
    problem: 'Cyrion suffered from low form conversion rates due to cluttered feature lists and slow page rendering speeds on corporate networks.',
    solution: 'We rebuilt their landing architecture with high-contrast AI visual components, streamlined lead capture forms, and optimized asset pipelines for instant loading.',
    results: [
      'Increased qualified enterprise leads by +49% in 30 days.',
      'Achieved sub-400ms initial page render time across all device sizes.',
      'Designed a sleek, dark-mode technology aesthetic that built immediate authority.'
    ],
    metrics: [
      { label: 'Leads Lift', value: '+49%', description: 'Qualified enterprise demo requests' },
      { label: 'Render Speed', value: '0.3s', description: 'Instant page loading latency' },
      { label: 'Form Completion', value: '88%', description: 'Streamlined input pathways' }
    ],
    testimonial: {
      quote: "WhizwayDigit transformed our enterprise presentation. The design is sleek, fast, and our sales team is receiving 49% more qualified demo calls every week.",
      author: "Alex Vane",
      role: "Chief Marketing Officer",
      company: "Cyrion Tech"
    },
    liveUrl: 'https://cyrion.ai',
    imageColor: 'from-purple-900 to-indigo-950',
    imageUrl: 'https://res.cloudinary.com/h4ihjmt1/image/upload/v1786648019/Untitled_design_1_dotoa9.png'
  },
  {
    id: 'p00',
    title: 'PIRUS — Luxury Dark Digital Agency',
    slug: 'pirus',
    category: 'custom-dev',
    client: 'PIRUS Global',
    year: '2026',
    platformBadge: 'WordPress & Elementor',
    metricBadge: '3.1x Inquiries',
    keyMetricText: '3.1x higher inquiry conversions',
    tagline: 'Premium high-contrast digital agency platform designed for elite client acquisition.',
    description: 'Premium high-contrast digital agency platform designed for elite client acquisition. Bypasses generic templates with bespoke typography and high-impact project showcases.',
    problem: 'PIRUS was losing high-value corporate retainers because their previous website looked like a generic agency template.',
    solution: 'We engineered a luxury dark-mode showcase platform featuring sticky case-study breakdowns, video previews, and direct calendar booking links.',
    results: [
      'Grew inbound high-ticket client inquiries by 3.1x within 60 days.',
      'Dramatically reduced bounce rates on mobile portfolio viewports.',
      'Established a distinct premium brand identity that commands high retainers.'
    ],
    metrics: [
      { label: 'Inquiry Growth', value: '3.1x', description: 'Higher high-ticket inquiry conversions' },
      { label: 'Avg Session', value: '4m 12s', description: 'Deep client engagement duration' },
      { label: 'Mobile Bounce', value: '-52%', description: 'Instant visual clarity on mobile' }
    ],
    testimonial: {
      quote: "Our website is now our single greatest sales asset. Clients constantly compliment the sleek dark aesthetics and seamless navigation.",
      author: "David Sterling",
      role: "Managing Director",
      company: "PIRUS Agency"
    },
    liveUrl: 'https://pirus.agency',
    imageColor: 'from-slate-900 to-black',
    imageUrl: 'https://res.cloudinary.com/h4ihjmt1/image/upload/v1786647408/MOCKUP_10_7_q4h81v.jpg'
  },
  {
    id: 'p3',
    title: 'GRIPJOY — Premium Apparel Platform',
    slug: 'gripjoy',
    category: 'e-commerce',
    client: 'GRIPJOY Apparel',
    year: '2025',
    platformBadge: 'Shopify & Custom Liquid',
    metricBadge: '+31% AOV Lift',
    keyMetricText: '+31% higher Average Order Value',
    tagline: 'Premium gripper socks & slipper e-commerce design built for cozy conversions.',
    description: 'GRIPJOY is a premium brand of gripper socks and cozy slipper wear. We designed and built an elegant, responsive storefront with warm organic tones, clean typography, and a simplified slide-out cart drawer.',
    problem: 'A slow, generic templates layout failed to convey the premium, cozy tactile feel of the socks, causing customers to doubt the product quality and buy lower-end alternatives.',
    solution: 'We designed a custom bento-grid product showcase with macro product shots, added sticky buy-now paths, and developed clean variant swatches with instantaneous inventory sync.',
    results: [
      'AOV increased by 31% through intelligent cross-sell recommendations.',
      'Decreased initial loading time to 0.4 seconds across all collection pages.',
      'Customer trust rating soared to 99% based on new premium aesthetics.'
    ],
    metrics: [
      { label: 'Bounce Reduction', value: '-44%', description: 'Reflects instant brand authority' },
      { label: 'AOV Increase', value: '+31%', description: 'Driven by smart upsell recommendations' },
      { label: 'Page Load Speed', value: '0.4s', description: 'Fully interactive collection grid' }
    ],
    testimonial: {
      quote: "The visual polish of our new store is incredible, but the 31% boost in Average Order Value is the real game-changer. WhizwayDigit delivered a masterpiece.",
      author: "Sarah Jenkins",
      role: "E-Commerce Lead",
      company: "GRIPJOY Apparel"
    },
    liveUrl: 'https://gripjoy.com',
    imageColor: 'from-amber-700 to-stone-900',
    imageUrl: 'https://res.cloudinary.com/h4ihjmt1/image/upload/v1786647094/Gemini_Generated_Image_403qtn403qtn403q_1_doolqa.png'
  },
  {
    id: 'p1',
    title: 'FreshMills — Organic & Specialty E-Commerce',
    slug: 'freshmills',
    category: 'e-commerce',
    client: 'FreshMills Global',
    year: '2026',
    platformBadge: 'Shopify & Custom Liquid',
    metricBadge: '+115% Conversions',
    keyMetricText: '+115% net mobile transaction increase',
    tagline: 'Custom organic food & lifestyle Shopify architecture with high-speed cart drawer.',
    description: 'High-converting Shopify storefront with custom liquid theme architecture, intuitive product matrix, and sub-second page loading speeds optimized for mobile transactions.',
    problem: 'Their previous store failed to communicate product value effectively, leading to low repeat order rates and confusing custom selections on mobile screens.',
    solution: 'We designed a modern, vibrant storefront highlighting product features, integrated intuitive single-click item selectors, and optimized checkout pathways with specialized fast-cart slideouts.',
    results: [
      'Designed an intuitive custom product selection and variant matrix.',
      'Boosted repeat customer rates by 42% through interactive store features.',
      'Improved mobile cart conversion rate by 115% in the first 30 days.'
    ],
    metrics: [
      { label: 'Conversion Lift', value: '+115%', description: 'Net mobile transaction increase' },
      { label: 'Page Load Speed', value: '0.4s', description: 'Fully painted visual elements' },
      { label: 'Repeat Orders', value: '+42%', description: 'Driven by seamless custom UX' }
    ],
    testimonial: {
      quote: "Samson B and the WhizwayDigit team transformed our digital store. The aesthetics, fast cart slideout, and intuitive product selection make buying an absolute pleasure.",
      author: "Rahul Sharma",
      role: "Founder",
      company: "FreshMills"
    },
    liveUrl: 'https://FreshMills.com',
    imageColor: 'from-emerald-600 to-teal-900',
    imageUrl: 'https://res.cloudinary.com/h4ihjmt1/image/upload/v1786712110/Shopify_ecommerce_website_svskla.jpg'
  }
];
