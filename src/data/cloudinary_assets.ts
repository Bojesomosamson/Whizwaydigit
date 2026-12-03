export interface CloudinaryPortfolioItem {
  id: string;
  url: string;
  title: string;
  category: 'shopify-store' | 'cro' | 'replo-landing' | 'audit';
  statusLabel: 'Client work' | 'Concept' | 'Audit';
}

export interface CroProofItem {
  id: string;
  url: string;
  title: string;
  description: string;
}

export interface ClientVideoTestimonial {
  id: string;
  url: string;
  clientName: string;
  role: string;
  description: string;
}

export interface FreelanceReviewScreenshot {
  id: string;
  url: string;
  title: string;
  platform: 'upwork' | 'contra' | 'gmb';
  clientName?: string;
  rating?: number;
}

export interface SalesProofItem {
  id: string;
  url: string;
  title: string;
  description: string;
}

import { optimizeCloudinaryImage } from '../utils/media';

export const founderImages = {
  avatar1: optimizeCloudinaryImage('https://res.cloudinary.com/h4ihjmt1/image/upload/v1784636295/Untitled_design_3_ckt2uc.jpg', 800),
  avatar2: optimizeCloudinaryImage('https://res.cloudinary.com/h4ihjmt1/image/upload/v1796249286/portrait_no_bg_yvtgj1.png', 800),
  preloaderPassport:
    'https://res.cloudinary.com/h4ihjmt1/image/upload/c_fill,g_face,w_560,h_560,f_auto,q_auto/v1784636736/ff87bc9e-2b0e-49f7-ba4c-fbca57b7934e_p5glte.jpg'
};

const rawCloudinaryPortfolioData: CloudinaryPortfolioItem[] = [
  {
    id: 'cp-xparts-auto',
    url: 'https://res.cloudinary.com/h4ihjmt1/image/upload/v1784636570/Shopify_CRO_Skin_Care_Store_Redesign_1_adawt2.jpg',
    title: 'X-Parts Auto Accessories Storefront',
    category: 'shopify-store',
    statusLabel: 'Concept'
  },
  {
    id: 'cp-jewelry',
    url: 'https://res.cloudinary.com/h4ihjmt1/image/upload/v1784636953/Shopiy_website_design_for_jewelry_store_jlkuio.jpg',
    title: 'Shopify Jewelry Storefront Design',
    category: 'shopify-store',
    statusLabel: 'Client work'
  },
  {
    id: 'cp-redesign-2',
    url: 'https://res.cloudinary.com/h4ihjmt1/image/upload/v1784636978/Shopify_Website_Redesign_and_CRO_2_pkmtob.jpg',
    title: 'Shopify Storefront Rebuild & Product Grid',
    category: 'shopify-store',
    statusLabel: 'Client work'
  },
  {
    id: 'cp-beauty-pod',
    url: 'https://res.cloudinary.com/h4ihjmt1/image/upload/v1784636774/Shopify_website_design_for_beauty_store_pod_xwzdnh.jpg',
    title: 'Beauty Store Shopify Design',
    category: 'shopify-store',
    statusLabel: 'Concept'
  },
  {
    id: 'cp-fashion',
    url: 'https://res.cloudinary.com/h4ihjmt1/image/upload/v1784637199/fashion_eCommerce_2_rnyhpb.png',
    title: 'Fashion Shopify Storefront Redesign',
    category: 'shopify-store',
    statusLabel: 'Concept'
  },
  {
    id: 'cp-lifebrand-audit',
    url: 'https://res.cloudinary.com/h4ihjmt1/image/upload/v1784637213/bombas_store_fgblex.jpg',
    title: 'Life Brand Outdoor & Drinkware Audit',
    category: 'audit',
    statusLabel: 'Audit'
  },
  {
    id: 'cp-beauty-redesign',
    url: 'https://res.cloudinary.com/h4ihjmt1/image/upload/v1784636932/shopify_website_redesign_for_beauty_store_wigagm.jpg',
    title: 'Beauty & Lash Store Redesign Concept',
    category: 'shopify-store',
    statusLabel: 'Concept'
  },
  {
    id: 'cp-books',
    url: 'https://res.cloudinary.com/h4ihjmt1/image/upload/v1784637205/Books_eCommerce_dba3u4.png',
    title: 'Digital & Physical Storefront Layout',
    category: 'replo-landing',
    statusLabel: 'Concept'
  }
];

export const cloudinaryPortfolioData: CloudinaryPortfolioItem[] = rawCloudinaryPortfolioData.map(
  (item) => ({ ...item, url: optimizeCloudinaryImage(item.url, 960) })
);

export const croProofsData: CroProofItem[] = [
  {
    id: 'cro-rumbiro-compare',
    url: 'https://res.cloudinary.com/h4ihjmt1/image/upload/f_auto,q_auto,w_1200/v1784822865/Rumbiro_store_CRO_h8onnf.jpg',
    title: 'Rumbiro Skincare Before & After CRO',
    description: 'Before-and-after skincare product page restructuring for stronger mobile CTA contrast and ingredient trust.'
  },
  {
    id: 'cro-happyfloow-compare',
    url: 'https://res.cloudinary.com/h4ihjmt1/image/upload/f_auto,q_auto,w_1200/v1784822870/Happyfloow_rebuild_and_CO_1_izcqqr.jpg',
    title: 'Happyfloow Before & After Store Rebuild',
    description: 'Before-and-after Shopify store rebuild showing clearer collection cards, mobile spacing, and checkout path.'
  },
  {
    id: 'cro-candleness-compare',
    url: 'https://res.cloudinary.com/h4ihjmt1/image/upload/f_auto,q_auto,w_1200/v1784636726/thecandleness_CRO_y44kwg.png',
    title: 'The Candleness Before vs After Layout',
    description: 'Cleaner mobile spacing, clearer cart drawer totals, and legible product labels with single-line badge formatting.'
  }
];

export const salesProofsData: SalesProofItem[] = [
  {
    id: 'sp2',
    url: optimizeCloudinaryImage('https://res.cloudinary.com/h4ihjmt1/image/upload/v1784637317/Screenshot_2026-07-18_231226_fotx4c.png', 1000),
    title: 'Shopify Store Analytics Snapshot',
    description: 'Client dashboard snapshot. Private store details stay hidden until full client permission is confirmed.'
  }
];

export const clientVideosData: ClientVideoTestimonial[] = [
  {
    id: 'v1',
    url: 'https://res.cloudinary.com/h4ihjmt1/video/upload/v1784642305/Video_feedback_from_Afolake_Amorevibes_store_CEO_ruh4ct.mp4',
    clientName: 'Afolake',
    role: 'CEO, Amorevibes Store',
    description: 'Shares feedback on the store redesign speed, communication, and finished layout.'
  },
  {
    id: 'v2',
    url: 'https://res.cloudinary.com/h4ihjmt1/video/upload/v1784644416/testimonial_UK_buyer_pykdjg.mp4',
    clientName: 'Sarah',
    role: 'UK Shopify Store Owner',
    description: 'Explains how the updated Shopify storefront fixed layout issues and improved shopper trust.'
  },
  {
    id: 'v3',
    url: 'https://res.cloudinary.com/h4ihjmt1/video/upload/v1784644419/video_2026-07-21_15-26-59_ijpcsb.mp4',
    clientName: 'Kyriakos',
    role: 'Brand Owner, Greece',
    description: 'Reviews the store speed audit upgrades and clearer product page layout.'
  },
  {
    id: 'v4',
    url: 'https://res.cloudinary.com/h4ihjmt1/video/upload/v1784644432/testimonial_for_buyer_from_Philippine_q12dl0.mp4',
    clientName: 'Cedric',
    role: 'Online Store Founder',
    description: 'Shares feedback on clear communication, project handoff, and store design quality.'
  },
  {
    id: 'v5',
    url: 'https://res.cloudinary.com/h4ihjmt1/video/upload/v1784644495/testimonial_sovania_buyer_lhqa5o.mp4',
    clientName: 'Gasper',
    role: 'Brand Founder, Slovenia',
    description: 'Describes moving to a faster custom Shopify layout without store downtime.'
  }
];

const rawFreelanceReviewsScreenshots: FreelanceReviewScreenshot[] = [
  {
    id: 'rev-up1',
    url: 'https://res.cloudinary.com/h4ihjmt1/image/upload/v1784648028/Screenshot_2026-07-21_161922_iwrqvr.png',
    title: 'Upwork 5-Star Store Rebuild Review',
    platform: 'upwork',
    rating: 5
  },
  {
    id: 'rev-up2',
    url: 'https://res.cloudinary.com/h4ihjmt1/image/upload/v1784648028/Screenshot_2026-07-21_161838_ficqvi.png',
    title: 'Upwork Speed Improvement Feedback',
    platform: 'upwork',
    rating: 5
  },
  {
    id: 'rev-up3',
    url: 'https://res.cloudinary.com/h4ihjmt1/image/upload/v1784648028/Screenshot_2026-07-21_161644_mqkyli.png',
    title: 'Upwork Shopify Redesign Review',
    platform: 'upwork',
    rating: 5
  },
  {
    id: 'rev-up4',
    url: 'https://res.cloudinary.com/h4ihjmt1/image/upload/v1784648029/Screenshot_2026-07-21_161715_ffdy9e.png',
    title: 'Upwork Landing Page Review',
    platform: 'upwork',
    rating: 5
  },
  {
    id: 'rev-up5',
    url: 'https://res.cloudinary.com/h4ihjmt1/image/upload/v1784648029/Screenshot_2026-07-21_162114_w8jkis.png',
    title: 'Upwork Store Project Review',
    platform: 'upwork',
    rating: 5
  },
  {
    id: 'rev-up6',
    url: 'https://res.cloudinary.com/h4ihjmt1/image/upload/v1784648029/Screenshot_2026-07-21_162233_mkzrhy.png',
    title: 'Upwork CRO Review',
    platform: 'upwork',
    rating: 5
  },
  {
    id: 'rev-up7',
    url: 'https://res.cloudinary.com/h4ihjmt1/image/upload/v1784648029/Screenshot_2026-07-21_162018_nem8pt.png',
    title: 'Upwork Storefront Technical Review',
    platform: 'upwork',
    rating: 5
  },
  {
    id: 'rev-up8',
    url: 'https://res.cloudinary.com/h4ihjmt1/image/upload/v1784648028/Screenshot_2026-07-21_162150_zcvq63.png',
    title: 'Upwork CRO Audit Feedback',
    platform: 'upwork',
    rating: 5
  },
  {
    id: 'rev-fiv1',
    url: 'https://res.cloudinary.com/h4ihjmt1/image/upload/v1784648688/photo_2026-07-21_16-36-35_vxpfmh.jpg',
    title: 'Mobile Layout Fix Review',
    platform: 'contra',
    rating: 5
  },
  {
    id: 'rev-fiv2',
    url: 'https://res.cloudinary.com/h4ihjmt1/image/upload/v1784648688/photo_2026-07-21_16-36-32_gqdzgs.jpg',
    title: 'Shopify Store Redesign Review',
    platform: 'contra',
    rating: 5
  },
  {
    id: 'rev-fiv3',
    url: 'https://res.cloudinary.com/h4ihjmt1/image/upload/v1784648689/photo_2026-07-21_16-36-38_jhzwhk.jpg',
    title: 'Store Integration Review',
    platform: 'contra',
    rating: 5
  },
  {
    id: 'rev-fiv4',
    url: 'https://res.cloudinary.com/h4ihjmt1/image/upload/v1784648689/photo_2026-07-21_16-36-27_hznbuw.jpg',
    title: '5-Star Shopify Build Review',
    platform: 'contra',
    rating: 5
  },
  {
    id: 'rev-gmb1',
    url: 'https://res.cloudinary.com/h4ihjmt1/image/upload/v1784812792/photo_2026-07-23_14-19-25_hzccem.jpg',
    title: 'Google Business Profile Review',
    platform: 'gmb',
    rating: 5
  },
  {
    id: 'rev-gmb2',
    url: 'https://res.cloudinary.com/h4ihjmt1/image/upload/v1784812877/photo_2026-07-23_14-20-41_kecrew.jpg',
    title: 'Google Business Profile Client Feedback',
    platform: 'gmb',
    rating: 5
  }
];

export const freelanceReviewsScreenshots: FreelanceReviewScreenshot[] = rawFreelanceReviewsScreenshots.map(
  (item) => ({ ...item, url: optimizeCloudinaryImage(item.url, 900) })
);
