export interface ServiceCategory {
  id: string;
  number: string;
  title: string;
  brand: 'cyberghost' | 'skyghost' | 'both';
  route: string;
  summary: string;
  description: string;
  image: string;
  imageNote: string;
  offerings: string[];
  status: string;
}

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: 'drone-services',
    number: '01',
    title: 'Drone Services',
    brand: 'skyghost',
    route: '/drone-services/',
    summary:
      'Dedicated aerial photography and cinematic drone videography operated under SkyGhost Zuhair with the DJI Mini 5 Pro.',
    description:
      'Elevated perspectives tailored for weddings, engagements, walimahs, events, resorts, real estate properties, travel destinations and promotional campaigns. Captured on the DJI Mini 5 Pro with careful flight planning and location awareness.',
    image: '/images/drone/aerial-misty-hills-dawn.jpg',
    imageNote: 'Real DJI aerial photograph captured by SkyGhost Zuhair',
    offerings: [
      'Aerial photography',
      'Cinematic drone videography',
      'Wedding drone coverage',
      'Event drone coverage',
      'Property & real estate aerial shoots',
      'Travel & tourism cinematography',
      'Business promotional footage',
    ],
    status: 'SkyGhost Zuhair · Booking by scope & date',
  },
  {
    id: 'video-editing',
    number: '02',
    title: 'Video Editing',
    brand: 'skyghost',
    route: '/video-editing/',
    summary:
      'Cinematic cuts, storytelling pacing, audio shaping and DaVinci Resolve colour grading for short-form and long-form content.',
    description:
      'Raw footage turned into polished films, vertical Instagram Reels, YouTube edits, wedding highlights and business promos — built around clean visual rhythm and intentional colour grading.',
    image: '/images/editing/davinci-resolve-suite.svg',
    imageNote: 'Editorial DaVinci Resolve colour-grading visual — real edit preview below',
    offerings: [
      'Professional video editing',
      'Cinematic editing',
      'Colour grading (DaVinci Resolve)',
      'Instagram Reels editing',
      'YouTube video editing',
      'Wedding & event editing',
      'Promotional video editing',
      'Social media content editing',
    ],
    status: 'Remote & local post-production available',
  },
  {
    id: 'promotions',
    number: '03',
    title: 'Promotions & Digital Content',
    brand: 'both',
    route: '/promotions/',
    summary:
      'Creative reels, brand showcases and promotional content built to present businesses clearly on modern social platforms.',
    description:
      'Concept, visual capture and editing aligned around your product, resort, event or service — designed for social feeds, campaign launches and clear audience communication.',
    image: '/images/promotions/skyghost-drone-shoot-poster.jpg',
    imageNote: 'Official SkyGhost Zuhair promotional poster',
    offerings: [
      'Brand promotions',
      'Business promotions',
      'Social media promotions',
      'Promotional reels',
      'Creative advertisements',
      'Content creation for businesses',
      'Product & service showcases',
      'Digital marketing content',
    ],
    status: 'Custom campaign scope',
  },
  {
    id: 'digital-creative',
    number: '04',
    title: 'Digital & Creative Services',
    brand: 'cyberghost',
    route: '/services/#digital-creative',
    summary:
      'Modern websites, creative digital projects, tech explorations and AI-assisted workflows led under Cyberghost Zuhair.',
    description:
      'Connecting software development and technology awareness with strong visual design — from personal portfolios and landing pages to creative experiments and practical AI creative tooling.',
    image: '/images/portfolio/cyber-tech-workspace.svg',
    imageNote: 'Editorial technology & cybersecurity visual',
    offerings: [
      'Creative digital projects',
      'Website development',
      'Technology-related projects',
      'AI-powered creative solutions',
      'Digital branding & visual content',
    ],
    status: 'Available by project scope',
  },
];
