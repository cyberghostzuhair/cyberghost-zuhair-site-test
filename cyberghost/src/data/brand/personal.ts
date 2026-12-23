export interface PersonalProfile {
  brandName: string;
  fullName: string;
  handle: string;
  instagramUrl: string;
  tagline: string;
  roleLine: string;
  heroKicker: string;
  heroHeadline: string;
  heroLead: string;
  heroBody: string;
  heroPortrait: string;
  portraitSecondary: string;
  portraitPlaceholder: {
    label: string;
    note: string;
    src: string;
  };
  bioShort: string;
  bioParagraphs: string[];
  interests: string[];
  storyHighlights: string[];
  verifiedStatsNote: string;
}

export const PERSONAL_PROFILE: PersonalProfile = {
  brandName: 'Cyberghost Zuhair',
  fullName: 'Mohamed Wazeer Mohamed Zuhair',
  handle: '@cyberghost.zuhair',
  instagramUrl: 'https://www.instagram.com/cyberghost.zuhair/',
  tagline: 'Digital Creator. Creative Technologist. Aerial Storyteller.',
  roleLine:
    'Drone Pilot · Cinematographer · Photographer · Editor · Traveler · Software Developer · Video Creator',
  heroKicker: 'CYBERGHOST ZUHAIR · DIGITAL CREATOR & TECHNOLOGIST',
  heroHeadline: 'Built Beyond Boundaries.',
  heroLead:
    'Digital creator, creative professional and technology enthusiast crafting visual stories, aerial cinematography, edited video experiences and modern digital projects.',
  heroBody:
    'From technology, cybersecurity, AI and web development to aerial media and creative promotions via SkyGhost Zuhair — built around clarity, craft and real-world storytelling.',
  heroPortrait: '/images/profile/zuhair-drone-sunset.jpeg',
  portraitSecondary: '/images/profile/zuhair-portrait-closeup.jpeg',
  portraitPlaceholder: {
    label: 'Cyberghost Zuhair',
    note: 'Real portrait of Mohamed Wazeer Mohamed Zuhair flying the DJI Mini 5 Pro at golden hour.',
    src: '/images/profile/zuhair-drone-sunset.jpeg',
  },
  bioShort:
    'Cyberghost Zuhair is the personal brand of Mohamed Wazeer Mohamed Zuhair — uniting digital creation, technology, software development, travel storytelling and visual media.',
  bioParagraphs: [
    'I am a digital creator and technology enthusiast passionate about computers, cybersecurity, artificial intelligence, web development and visual storytelling. Across my personal identity, Cyberghost Zuhair, I explore creative digital projects, document travel experiences and share practical tech and editing work.',
    'Alongside my personal creator brand, I operate SkyGhost Zuhair — a dedicated drone photography, aerial cinematography, video editing and creative promotions service brand built around the DJI Mini 5 Pro and DaVinci Resolve.',
    'Whether it is capturing elevated aerial perspectives for weddings, events, resorts and real estate, grading cinematic short-form reels, or crafting digital web experiences, every project focuses on intentional pacing, clean visual design and direct collaboration.',
  ],
  interests: [
    'Digital Content Creation',
    'Technology & Computers',
    'Cybersecurity',
    'Artificial Intelligence',
    'Web Development',
    'Creative Digital Projects',
    'Photography & Videography',
    'Travel Content',
    'Aerial Cinematography',
    'Professional Video Editing',
    'Creative Promotions',
  ],
  storyHighlights: [
    'Sgz',
    'Late night edit',
    'Drones',
    'Travel Germany',
    'Travel haputale',
    'Achievement',
    'gaming',
    'Life…..',
    'Home',
  ],
  verifiedStatsNote:
    'All photos, drone aerials, brand poster and WhatsApp contact (+94 78 540 1673) come directly from your real project files and verified public profiles.',
};
