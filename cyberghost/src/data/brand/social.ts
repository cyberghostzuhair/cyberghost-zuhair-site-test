export interface SocialLinkItem {
  id: string;
  label: string;
  handle: string;
  url: string;
  brand: 'Cyberghost Zuhair' | 'SkyGhost Zuhair';
  description: string;
  primary?: boolean;
}

export const SOCIAL_LINKS: SocialLinkItem[] = [
  {
    id: 'ig-cyberghost',
    label: 'Instagram — Personal Brand',
    handle: '@cyberghost.zuhair',
    url: 'https://www.instagram.com/cyberghost.zuhair/',
    brand: 'Cyberghost Zuhair',
    description: 'Digital creation, tech, travel highlights, reels and creative updates.',
    primary: true,
  },
  {
    id: 'ig-skyghost',
    label: 'Instagram — Drone & Media Brand',
    handle: '@skyghost.zuhair',
    url: 'https://www.instagram.com/skyghost.zuhair/',
    brand: 'SkyGhost Zuhair',
    description: 'Drone cinematography, weddings, events, resorts, real estate and promotions.',
    primary: true,
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp — Drone Bookings',
    handle: '+94 78 540 1673',
    url: 'https://wa.me/94785401673',
    brand: 'SkyGhost Zuhair',
    description: 'Direct WhatsApp booking number featured on the official SkyGhost Zuhair poster.',
    primary: true,
  },
  {
    id: 'github',
    label: 'GitHub',
    handle: 'cyberghostzuhair',
    url: 'https://github.com/cyberghostzuhair',
    brand: 'Cyberghost Zuhair',
    description: 'Public software development & creative tech repositories.',
  },
  {
    id: 'site-cgz',
    label: 'Cyberghost Web Link',
    handle: 'cyberghostzuhair.netlify.app',
    url: 'https://cyberghostzuhair.netlify.app',
    brand: 'Cyberghost Zuhair',
    description: 'Existing personal website link listed on Instagram bio.',
  },
  {
    id: 'site-sgz-drone',
    label: 'Drone Booking Link',
    handle: 'cyberghostzuhairdrone.netlify.app',
    url: 'https://cyberghostzuhairdrone.netlify.app',
    brand: 'SkyGhost Zuhair',
    description: 'Existing drone shoot booking link listed on Instagram bio.',
  },
  {
    id: 'spotify',
    label: 'Spotify Playlist',
    handle: 'Creator Edit Playlist',
    url: 'https://open.spotify.com/playlist/0En7pmh5AS5gsW0BTDjWOB?si=KTIOJYXdThunW2Fyzrro_g',
    brand: 'Cyberghost Zuhair',
    description: 'Public playlist linked from @cyberghost.zuhair.',
  },
];

export const CURATED_INSTAGRAM_POSTS = [
  {
    title: 'Misty Hills Dawn Panorama',
    handle: '@skyghost.zuhair',
    date: 'Real DJI Aerial',
    type: 'Aerial Photo',
    url: 'https://www.instagram.com/skyghost.zuhair/',
    image: '/images/drone/aerial-misty-hills-dawn.jpg',
  },
  {
    title: 'SkyGhost Official Drone Poster',
    handle: '@skyghost.zuhair',
    date: 'Nov 2026',
    type: 'Promo Visual',
    url: 'https://www.instagram.com/skyghost.zuhair/',
    image: '/images/promotions/skyghost-drone-shoot-poster.jpg',
  },
  {
    title: 'Ocean Horizon Reel',
    handle: '@cyberghost.zuhair',
    date: 'Dec 21, 2026',
    type: 'Reel',
    url: 'https://www.instagram.com/cyberghost.zuhair/reel/DhNKmCcBRxD/',
    image: '/images/drone/aerial-golden-sunrise.jpg',
  },
  {
    title: 'Tech & Hardware Creative Reel',
    handle: '@cyberghost.zuhair × @skyghost.zuhair',
    date: 'Dec 10, 2026',
    type: 'Collab Reel',
    url: 'https://www.instagram.com/cyberghost.zuhair/reel/DgyVnzPS9LW/',
    image: '/images/drone/dji-mini-5-pro-hero.jpg',
  },
];
