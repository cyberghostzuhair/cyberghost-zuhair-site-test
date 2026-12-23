export interface BrandInfo {
  id: 'cyberghost' | 'skyghost';
  name: string;
  shortName: string;
  handle: string;
  instagramUrl: string;
  websiteUrl?: string;
  role: string;
  summary: string;
  focusAreas: string[];
  accent: string;
  route: string;
}

export const BRANDS: Record<'cyberghost' | 'skyghost', BrandInfo> = {
  cyberghost: {
    id: 'cyberghost',
    name: 'Cyberghost Zuhair',
    shortName: 'CGZ',
    handle: '@cyberghost.zuhair',
    instagramUrl: 'https://www.instagram.com/cyberghost.zuhair/',
    websiteUrl: 'https://cyberghostzuhair.netlify.app',
    role: 'Main Personal Brand & Digital Creator Identity',
    summary:
      'Digital creator, software developer, creative professional and technology enthusiast exploring web development, AI, cybersecurity, travel storytelling and visual media.',
    focusAreas: [
      'Digital content creation',
      'Web development & creative digital projects',
      'Technology, computers, AI & cybersecurity',
      'Photography, travel & editing',
    ],
    accent: '#FB2629',
    route: '/about/',
  },
  skyghost: {
    id: 'skyghost',
    name: 'SkyGhost Zuhair',
    shortName: 'SGZ',
    handle: '@skyghost.zuhair',
    instagramUrl: 'https://www.instagram.com/skyghost.zuhair/',
    websiteUrl: 'https://skyghostzuhair.unaux.com',
    role: 'Dedicated Aerial Cinematography, Drone & Creative Media Brand',
    summary:
      'Owned and operated by @cyberghost.zuhair. Focused on drone cinematography, wedding, engagement & walimah coverage, events, resorts, real estate, travel, tourism and creative promotions using the DJI Mini 5 Pro and DaVinci Resolve.',
    focusAreas: [
      'Wedding · Engagement · Walimah drone coverage',
      'Events · Resorts · Real Estate aerial shoots',
      'Travel · Tourism cinematography',
      'Video editing · Colour grading · Promotions',
    ],
    accent: '#f75817',
    route: '/drone-services/',
  },
};

export const BRAND_RELATIONSHIP_COPY = {
  eyebrow: 'Two Identities · One Creative Vision',
  title: 'Cyberghost Zuhair & SkyGhost Zuhair.',
  lead: 'Cyberghost Zuhair is my main personal and digital creator identity. SkyGhost Zuhair is my dedicated drone photography, aerial cinematography, video editing and creative promotions service brand.',
  connectionNote:
    'Both brands work directly together — uniting creative technology, visual storytelling and aerial media production under one founder.',
};
