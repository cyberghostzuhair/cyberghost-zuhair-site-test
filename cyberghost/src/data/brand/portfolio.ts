export type PortfolioCategory =
  | 'Drone Photography'
  | 'Aerial Cinematography'
  | 'Weddings'
  | 'Events'
  | 'Travel'
  | 'Real Estate'
  | 'Video Editing'
  | 'Promotional Videos'
  | 'Social Media Content'
  | 'Creative Digital Projects';

export interface PortfolioItem {
  slug: string;
  title: string;
  category: PortfolioCategory;
  brand: 'Cyberghost Zuhair' | 'SkyGhost Zuhair' | 'Collab';
  dateLabel: string;
  mediaType: 'Image' | 'Reel' | 'Project';
  status: 'Real Project Asset' | 'Verified Instagram Post' | 'Illustrative Showcase';
  summary: string;
  details: string[];
  image: string;
  video?: string;
  imageNote: string;
  instagramUrl?: string;
  externalUrl?: string;
  tools: string[];
}

export const PORTFOLIO_CATEGORIES: Array<'All' | PortfolioCategory> = [
  'All',
  'Drone Photography',
  'Aerial Cinematography',
  'Weddings',
  'Events',
  'Travel',
  'Real Estate',
  'Video Editing',
  'Promotional Videos',
  'Social Media Content',
  'Creative Digital Projects',
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    slug: 'misty-hills-dawn-aerial',
    title: 'Misty Hills at Dawn (Real Capture)',
    category: 'Drone Photography',
    brand: 'SkyGhost Zuhair',
    dateLabel: 'October 2026',
    mediaType: 'Image',
    status: 'Real Project Asset',
    summary:
      'Actual DJI aerial panorama capturing low clouds drifting over a green hillside valley at early sunrise.',
    details: [
      'Original real photograph sourced directly from your DJI folder (DJI_20261006061131_0017_D.JPG).',
      'Optimized for fast web loading while preserving full sunrise detail and atmospheric mist.',
      'Full-width panoramic master stored in /images/drone/dji-aerial-01.jpg.',
    ],
    image: '/images/drone/aerial-misty-hills-dawn.jpg',
    imageNote: 'Real aerial photograph captured with DJI Mini 5 Pro',
    instagramUrl: 'https://www.instagram.com/skyghost.zuhair/',
    tools: ['DJI Mini 5 Pro', 'Aerial Panorama'],
  },
  {
    slug: 'valley-clouds-aerial',
    title: 'Valley & Cloud Layer Panorama',
    category: 'Travel',
    brand: 'SkyGhost Zuhair',
    dateLabel: 'October 2026',
    mediaType: 'Image',
    status: 'Real Project Asset',
    summary:
      'Elevated wide-angle mountain valley capture showcasing layered cloud cover and crisp morning sunlight.',
    details: [
      'Original real photograph sourced directly from your DJI folder (DJI_20261006062541_0028_D.JPG).',
      'Ideal showcase for travel, tourism and destination aerial storytelling.',
    ],
    image: '/images/drone/aerial-valley-clouds.jpg',
    imageNote: 'Real aerial photograph captured with DJI Mini 5 Pro',
    instagramUrl: 'https://www.instagram.com/skyghost.zuhair/',
    tools: ['DJI Mini 5 Pro', 'Travel Cinematography'],
  },
  {
    slug: 'golden-sunrise-ridge',
    title: 'Golden Sunrise Ridge & River',
    category: 'Aerial Cinematography',
    brand: 'SkyGhost Zuhair',
    dateLabel: 'October 2026',
    mediaType: 'Image',
    status: 'Real Project Asset',
    summary:
      'Moody sunrise flare across misty hill silhouettes and winding valley river below.',
    details: [
      'Original real photograph sourced directly from your DJI folder (DJI_20261006062420_0027_D.JPG).',
      'Demonstrates dynamic range and golden-hour aerial framing.',
    ],
    image: '/images/drone/aerial-golden-sunrise.jpg',
    imageNote: 'Real aerial photograph captured with DJI Mini 5 Pro',
    instagramUrl: 'https://www.instagram.com/skyghost.zuhair/',
    tools: ['DJI Mini 5 Pro', 'Golden Hour'],
  },
  {
    slug: 'skyghost-official-reel',
    title: 'SkyGhost Zuhair Showcase Reel',
    category: 'Aerial Cinematography',
    brand: 'SkyGhost Zuhair',
    dateLabel: 'November 2026',
    mediaType: 'Reel',
    status: 'Real Project Asset',
    summary:
      'Real exported vertical showcase reel from your SkyGhost Zuhair brand folder, ready for direct playback.',
    details: [
      'Real video reel copied from your skyghost zuhair folder into /videos/drone/skyghost-reel-01.mp4.',
      'Links directly to the @skyghost.zuhair Instagram profile for additional reels.',
    ],
    image: '/images/drone/dji-mini-5-pro-hero.jpg',
    video: '/videos/drone/skyghost-reel-01.mp4',
    imageNote: 'Real SkyGhost Zuhair video reel',
    instagramUrl: 'https://www.instagram.com/skyghost.zuhair/',
    tools: ['DJI Mini 5 Pro', 'DaVinci Resolve'],
  },
  {
    slug: 'skyghost-drone-shoot-promo',
    title: 'SkyGhost Zuhair Official Promo Poster',
    category: 'Promotional Videos',
    brand: 'SkyGhost Zuhair',
    dateLabel: 'November 2026',
    mediaType: 'Image',
    status: 'Real Project Asset',
    summary:
      'Official black-and-orange SkyGhost Zuhair drone shoot promotional campaign visual featuring the SGZ mark and WhatsApp booking.',
    details: [
      'Original brand asset from your Desktop folder featuring your real portrait and DJI Mini 5 Pro.',
      'Displays verified booking handle @skyghost.zuhair and WhatsApp +94 78 540 1673.',
    ],
    image: '/images/promotions/skyghost-drone-shoot-poster.jpg',
    imageNote: 'Official SkyGhost Zuhair promotional campaign graphic',
    instagramUrl: 'https://www.instagram.com/skyghost.zuhair/',
    tools: ['Brand Design', 'SGZ Identity'],
  },
  {
    slug: 'dji-mini-5-pro-flight',
    title: 'DJI Mini 5 Pro In-Flight Feature',
    category: 'Drone Photography',
    brand: 'SkyGhost Zuhair',
    dateLabel: 'Core Equipment',
    mediaType: 'Image',
    status: 'Real Project Asset',
    summary:
      'Primary aerial cinema platform powering SkyGhost Zuhair weddings, events, resorts and real estate coverage.',
    details: [
      'Real DJI Mini 5 Pro photograph copied directly from your Desktop project assets.',
      'Paired with DaVinci Resolve post-production for crisp colour grading.',
    ],
    image: '/images/drone/dji-mini-5-pro-hero.jpg',
    imageNote: 'DJI Mini 5 Pro hero shot from your project files',
    instagramUrl: 'https://www.instagram.com/skyghost.zuhair/',
    tools: ['DJI Mini 5 Pro'],
  },
  {
    slug: 'davinci-timeline-edit',
    title: 'DaVinci Resolve Timeline Edit Preview',
    category: 'Video Editing',
    brand: 'Collab',
    dateLabel: 'November 2026',
    mediaType: 'Reel',
    status: 'Real Project Asset',
    summary:
      'Real exported editing preview clip from your Timeline 1 workflow demonstrating pacing and grading.',
    details: [
      'Sourced directly from your Timeline 1.mov export into /videos/editing/timeline-edit-preview.mov.',
      'Preview frame uses editorial DaVinci Resolve suite artwork.',
    ],
    image: '/images/editing/davinci-resolve-suite.svg',
    video: '/videos/editing/timeline-edit-preview.mov',
    imageNote: 'Real Timeline 1 edit video preview',
    instagramUrl: 'https://www.instagram.com/cyberghost.zuhair/reel/DgyVnzPS9LW/',
    tools: ['DaVinci Resolve', 'Colour Grading'],
  },
  {
    slug: 'zuhair-golden-hour-pilot',
    title: 'Behind the Controls — Golden Hour',
    category: 'Social Media Content',
    brand: 'Cyberghost Zuhair',
    dateLabel: 'November 2026',
    mediaType: 'Image',
    status: 'Real Project Asset',
    summary:
      'Real behind-the-scenes portrait of Cyberghost Zuhair flying the DJI Mini 5 Pro over hillside greenery at sunset.',
    details: [
      'Real personal photograph from your WhatsApp Image files.',
      'Featured across Home, About Me, and Contact brand sections.',
    ],
    image: '/images/profile/zuhair-drone-sunset.jpeg',
    imageNote: 'Real personal photograph of Mohamed Wazeer Mohamed Zuhair',
    instagramUrl: 'https://www.instagram.com/cyberghost.zuhair/',
    tools: ['DJI Mini 5 Pro', 'Personal Brand'],
  },
  {
    slug: 'skyghost-coastal-reel',
    title: 'Instagram Aerial Reel Link',
    category: 'Aerial Cinematography',
    brand: 'SkyGhost Zuhair',
    dateLabel: 'November 2026',
    mediaType: 'Reel',
    status: 'Verified Instagram Post',
    summary:
      'Verified public reel posted on @skyghost.zuhair (Nov 9, 2026) — tap to view directly on Instagram.',
    details: [
      'Original published reel on @skyghost.zuhair.',
      'Paired with your real DJI aerial valley photograph for preview clarity.',
    ],
    image: '/images/drone/aerial-valley-clouds.jpg',
    imageNote: 'Real DJI aerial still — open Instagram link for the full reel',
    instagramUrl: 'https://www.instagram.com/skyghost.zuhair/reel/DfiUO5_yGT-/',
    tools: ['DJI Mini 5 Pro', 'DaVinci Resolve'],
  },
  {
    slug: 'cyberghost-web-portfolio',
    title: 'Cyberghost Zuhair Web & Tech Projects',
    category: 'Creative Digital Projects',
    brand: 'Cyberghost Zuhair',
    dateLabel: 'Public Profile Link',
    mediaType: 'Project',
    status: 'Verified Instagram Post',
    summary:
      'Software development, web interfaces, AI experiments and creative digital builds linked publicly from @cyberghost.zuhair.',
    details: [
      'Public GitHub: github.com/cyberghostzuhair',
      'Public websites: cyberghostzuhair.netlify.app & cyberghostzuhairdrone.netlify.app',
    ],
    image: '/images/portfolio/cyber-tech-workspace.svg',
    imageNote: 'Editorial technology & cybersecurity visual',
    externalUrl: 'https://github.com/cyberghostzuhair',
    instagramUrl: 'https://www.instagram.com/cyberghost.zuhair/',
    tools: ['Web Development', 'AI Workflows', 'Cybersecurity'],
  },
  {
    slug: 'wedding-aerial-placeholder',
    title: 'Wedding & Walimah Coverage',
    category: 'Weddings',
    brand: 'SkyGhost Zuhair',
    dateLabel: 'Service Showcase',
    mediaType: 'Image',
    status: 'Illustrative Showcase',
    summary:
      'Dedicated showcase slot for SkyGhost Zuhair wedding, engagement and walimah aerial drone coverage.',
    details: [
      'Replace this illustrative visual with your approved real wedding photos/reels anytime in src/data/brand/portfolio.ts.',
    ],
    image: '/images/portfolio/wedding-aerial-placeholder.svg',
    imageNote: 'Illustrative placeholder — replace with real approved event footage',
    instagramUrl: 'https://www.instagram.com/skyghost.zuhair/',
    tools: ['DJI Mini 5 Pro', 'DaVinci Resolve'],
  },
  {
    slug: 'real-estate-aerial-showcase',
    title: 'Resorts & Real Estate Aerials',
    category: 'Real Estate',
    brand: 'SkyGhost Zuhair',
    dateLabel: 'Service Showcase',
    mediaType: 'Image',
    status: 'Real Project Asset',
    summary:
      'High-elevation landscape & property framing demonstrating wide surrounding terrain and road access.',
    details: [
      'Uses your real DJI aerial sunrise panorama crop (aerial-misty-hills-dawn.jpg).',
      'Swap in dedicated commercial villa or resort shoots as they are approved for display.',
    ],
    image: '/images/drone/aerial-misty-hills-dawn.jpg',
    imageNote: 'Real DJI aerial landscape capture',
    instagramUrl: 'https://www.instagram.com/skyghost.zuhair/',
    tools: ['DJI Mini 5 Pro', 'Real Estate'],
  },
];
