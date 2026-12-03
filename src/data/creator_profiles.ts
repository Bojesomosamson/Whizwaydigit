export interface PlatformProfile {
  id: string;
  name: string;
  category: 'freelance' | 'social';
  url: string;
  handle: string;
  badge: string;
  description: string;
  color: string;
  iconType: string;
}

export const FREELANCE_PLATFORMS: PlatformProfile[] = [
  {
    id: 'contra',
    name: 'Contra',
    category: 'freelance',
    url: 'https://contra.com/bojesomosamson_7r8j3ji9/work?r=bojesomosamson_7r8j3ji9&redirectTo=%2Fbojesomosamson_7r8j3ji9%3FstartInquiry%3Dtrue',
    handle: '@bojesomosamson_7r8j3ji9',
    badge: '5.0 Rating',
    description: 'Commission-free Shopify contracts, milestone protection, and direct project inquiries.',
    color: 'from-[#041A54] to-[#08246E]',
    iconType: 'contra'
  },
  {
    id: 'upwork',
    name: 'Upwork',
    category: 'freelance',
    url: 'https://www.upwork.com/freelancers/~014763bef730442a8f?mp_source=share',
    handle: 'Samson Bojesomo',
    badge: '5-Star Reviews',
    description: 'Shopify store builds, CRO audits, and speed improvements.',
    color: 'from-[#041A54] to-[#08246E]',
    iconType: 'upwork'
  },
  {
    id: 'behance',
    name: 'Behance',
    category: 'freelance',
    url: 'https://www.behance.net/samsonboj',
    handle: '@samsonboj',
    badge: 'Portfolio Showcase',
    description: 'Shopify storefront design case studies and concepts.',
    color: 'from-[#041A54] to-[#08246E]',
    iconType: 'behance'
  }
];

export const SOCIAL_PROFILES: PlatformProfile[] = [
  {
    id: 'linkedin',
    name: 'LinkedIn',
    category: 'social',
    url: 'https://www.linkedin.com/in/samsonwhizwaydigitshopifycroexpert',
    handle: 'Samson Bojesomo',
    badge: 'Shopify & CRO',
    description: 'Shopify store notes, conversion breakdowns, and client updates.',
    color: 'from-[#041A54] to-[#08246E]',
    iconType: 'linkedin'
  },
  {
    id: 'instagram',
    name: 'Instagram',
    category: 'social',
    url: 'https://www.instagram.com/whizwaydigit',
    handle: '@whizwaydigit',
    badge: 'Shopify Visuals',
    description: 'Shopify design previews, layout notes, and conversion updates.',
    color: 'from-[#041A54] to-[#08246E]',
    iconType: 'instagram'
  },
  {
    id: 'x',
    name: 'X',
    category: 'social',
    url: 'https://x.com/bojesomo_samson',
    handle: '@bojesomo_samson',
    badge: 'Daily Notes',
    description: 'Shopify speed, layout, and conversion notes.',
    color: 'from-[#041A54] to-[#08246E]',
    iconType: 'x'
  }
];

export const OWNER_CONTACT = {
  name: 'Samson Bojesomo',
  brand: 'WhizwayDigit',
  email: 'info@whizwaydigit.com',
  whatsappNumber: '2348115288446',
  whatsappUrl: 'https://wa.me/2348115288446',
  instagramUrl: 'https://www.instagram.com/whizwaydigit',
  calendlyUrl: 'https://calendly.com/bojesomosamson/30min',
  logoUrl: 'https://res.cloudinary.com/h4ihjmt1/image/upload/f_auto,q_auto,w_160/v1793628798/My_New_Logo_branded_one_fduvvp.jpg'
};

export const SCHEMA_SAME_AS = [
  'https://contra.com/bojesomosamson_7r8j3ji9/work',
  'https://www.behance.net/samsonboj',
  'https://www.linkedin.com/in/samsonwhizwaydigitshopifycroexpert',
  'https://www.upwork.com/freelancers/~014763bef730442a8f',
  'https://www.instagram.com/whizwaydigit'
];
