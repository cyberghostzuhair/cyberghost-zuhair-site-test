export interface PricingTier {
  id: string;
  name: string;
  price: string; // Editable placeholder — do NOT invent real prices
  note: string;
  includes: string[];
  highlighted?: boolean;
  ctaLabel: string;
}

export interface PricingCategory {
  id: string;
  title: string;
  brand: 'SkyGhost Zuhair' | 'Cyberghost Zuhair' | 'Both Brands';
  subtitle: string;
  tiers: PricingTier[];
}

export const PRICING_NOTICE =
  'Pricing placeholders are shown below because official public rates were not listed on Instagram. Edit src/data/brand/pricing.ts anytime to insert your real rates and deliverables.';

export const PRICING_CATEGORIES: PricingCategory[] = [
  {
    id: 'drone-photography',
    title: 'Drone Photography Packages',
    brand: 'SkyGhost Zuhair',
    subtitle: 'High-resolution aerial stills captured with the DJI Mini 5 Pro.',
    tiers: [
      {
        id: 'dp-basic',
        name: 'Basic Package',
        price: '[Price]',
        note: 'Ideal for quick location highlights.',
        includes: ['Single location aerial session', 'Edited high-res aerial photos', 'Standard delivery format', 'Editable flight duration placeholder'],
        ctaLabel: 'Request Quote',
      },
      {
        id: 'dp-standard',
        name: 'Standard Package',
        price: '[Price]',
        note: 'Balanced coverage for brands & properties.',
        includes: ['Multiple angles & elevations', 'Expanded edited photo gallery', 'Colour-corrected stills in DaVinci Resolve', 'Social & web crop exports'],
        highlighted: true,
        ctaLabel: 'Request Quote',
      },
      {
        id: 'dp-premium',
        name: 'Premium Package',
        price: '[Price]',
        note: 'Full golden-hour / multi-slot shoot.',
        includes: ['Extended aerial session (multiple passes)', 'Full edited stills collection', 'RAW backup option by agreement', 'Priority turnaround option'],
        ctaLabel: 'Request Quote',
      },
    ],
  },
  {
    id: 'drone-videography',
    title: 'Drone Videography Packages',
    brand: 'SkyGhost Zuhair',
    subtitle: 'Smooth aerial cinema sequences and colour-graded clips.',
    tiers: [
      {
        id: 'dv-basic',
        name: 'Basic Package',
        price: '[Price]',
        note: 'Short aerial reel capture.',
        includes: ['Single location flight', 'Selected graded aerial clips', 'Vertical or horizontal export', 'Music sync optional'],
        ctaLabel: 'Request Quote',
      },
      {
        id: 'dv-standard',
        name: 'Standard Package',
        price: '[Price]',
        note: 'Cinematic showcase cut.',
        includes: ['Multi-angle cinematic passes', 'Edited highlight sequence', 'DaVinci Resolve colour grading', 'Social-ready reel export'],
        highlighted: true,
        ctaLabel: 'Request Quote',
      },
      {
        id: 'dv-premium',
        name: 'Premium Package',
        price: '[Price]',
        note: 'Full aerial film delivery.',
        includes: ['Extended shoot window', 'Full cinematic film + teaser reel', 'Advanced colour grade & sound polish', 'Raw clips by prior agreement'],
        ctaLabel: 'Request Quote',
      },
    ],
  },
  {
    id: 'weddings',
    title: 'Wedding Packages',
    brand: 'SkyGhost Zuhair',
    subtitle: 'Wedding, engagement and walimah aerial drone coverage.',
    tiers: [
      {
        id: 'wed-basic',
        name: 'Basic Package',
        price: '[Price]',
        note: 'Venue & key arrival aerials.',
        includes: ['Aerial venue establishing shots', 'Short highlight clip', 'Colour grading included', 'Coordination with main team'],
        ctaLabel: 'Request Quote',
      },
      {
        id: 'wed-standard',
        name: 'Standard Package',
        price: '[Price]',
        note: 'Engagement / Walimah / Ceremony coverage.',
        includes: ['Extended aerial session', 'Edited wedding aerial highlight', 'Aerial photography stills', 'Vertical teaser for Instagram'],
        highlighted: true,
        ctaLabel: 'Request Quote',
      },
      {
        id: 'wed-premium',
        name: 'Premium Package',
        price: '[Price]',
        note: 'Full-day celebration coverage.',
        includes: ['Multiple ceremony/event windows', 'Full cinematic aerial edit + photos', 'Custom colour grade & music pacing', 'Travel terms confirmed per venue'],
        ctaLabel: 'Request Quote',
      },
    ],
  },
  {
    id: 'events',
    title: 'Event Coverage Packages',
    brand: 'SkyGhost Zuhair',
    subtitle: 'Aerial stills and recap reels for outdoor & brand events.',
    tiers: [
      {
        id: 'ev-basic',
        name: 'Basic Package',
        price: '[Price]',
        note: 'Single-slot aerial overview.',
        includes: ['Establishing crowd & venue shots', 'Short recap clip', 'Edited stills set'],
        ctaLabel: 'Request Quote',
      },
      {
        id: 'ev-standard',
        name: 'Standard Package',
        price: '[Price]',
        note: 'Multi-slot event coverage.',
        includes: ['Key moment aerial windows', 'Graded event recap reel', 'Photo & video bundle'],
        highlighted: true,
        ctaLabel: 'Request Quote',
      },
      {
        id: 'ev-custom',
        name: 'Custom Package',
        price: 'Contact for a quote',
        note: 'Multi-day festivals & custom briefs.',
        includes: ['Custom schedule & flight plan', 'Optional on-ground editing add-on', 'Tailored deliverables'],
        ctaLabel: 'Request Custom Quote',
      },
    ],
  },
  {
    id: 'real-estate',
    title: 'Real Estate & Property Packages',
    brand: 'SkyGhost Zuhair',
    subtitle: 'Resorts, villas, land plots, hotels and property showcases.',
    tiers: [
      {
        id: 're-basic',
        name: 'Basic Package',
        price: '[Price]',
        note: 'Single property aerial stills.',
        includes: ['Exterior elevated angles', 'Surrounding context shots', 'Colour-corrected photo set'],
        ctaLabel: 'Request Quote',
      },
      {
        id: 're-standard',
        name: 'Standard Package',
        price: '[Price]',
        note: 'Listing photos + showcase video.',
        includes: ['Aerial stills gallery', 'Smooth property flyover video', 'DaVinci Resolve colour grade', 'Web & Instagram formats'],
        highlighted: true,
        ctaLabel: 'Request Quote',
      },
      {
        id: 're-premium',
        name: 'Premium Package',
        price: '[Price]',
        note: 'Resort & commercial showcase.',
        includes: ['Golden-hour & daylight passes', 'Full promotional aerial film', 'Short vertical reels for ads', 'Location map callout options'],
        ctaLabel: 'Request Quote',
      },
    ],
  },
  {
    id: 'video-editing',
    title: 'Video Editing Packages',
    brand: 'SkyGhost Zuhair',
    subtitle: 'DaVinci Resolve editing, pacing, sound and colour grading.',
    tiers: [
      {
        id: 've-basic',
        name: 'Basic Package',
        price: '[Price]',
        note: 'Clean cut & colour balance.',
        includes: ['Story cut from supplied footage', 'Basic audio balancing', 'Colour correction pass', 'Editable revision count'],
        ctaLabel: 'Request Quote',
      },
      {
        id: 've-standard',
        name: 'Standard Package',
        price: '[Price]',
        note: 'Cinematic edit & grade.',
        includes: ['Pacing, transitions & sound design', 'DaVinci Resolve look & grade', 'Titles / subtle motion graphics', 'Revisions included by scope'],
        highlighted: true,
        ctaLabel: 'Request Quote',
      },
      {
        id: 've-premium',
        name: 'Premium Package',
        price: '[Price]',
        note: 'Flagship YouTube, wedding or brand film.',
        includes: ['Full narrative edit & sound mix', 'Bespoke cinematic colour grade', 'Multi-format cutdowns', 'Priority delivery option'],
        ctaLabel: 'Request Quote',
      },
    ],
  },
  {
    id: 'reels-social',
    title: 'Reels & Social Media Packages',
    brand: 'Both Brands',
    subtitle: 'Scroll-stopping vertical content edited for Instagram & TikTok.',
    tiers: [
      {
        id: 'rs-single',
        name: 'Basic Package',
        price: '[Price]',
        note: 'Single edited reel.',
        includes: ['Dynamic pacing & hooks', 'Clean captions & grade', '9:16 export ready to post'],
        ctaLabel: 'Request Quote',
      },
      {
        id: 'rs-pack',
        name: 'Standard Package',
        price: '[Price]',
        note: 'Batch of short-form reels.',
        includes: ['Multi-reel editing bundle', 'Consistent visual colour look', 'Optimised vertical pacing'],
        highlighted: true,
        ctaLabel: 'Request Quote',
      },
      {
        id: 'rs-monthly',
        name: 'Premium Package',
        price: '[Price]',
        note: 'Ongoing monthly content retainer.',
        includes: ['Agreed monthly reel output', 'Creative direction & formats', 'Direct 1:1 collaboration'],
        ctaLabel: 'Request Quote',
      },
    ],
  },
  {
    id: 'business-promotions',
    title: 'Business Promotional Packages',
    brand: 'Both Brands',
    subtitle: 'Product showcases, resort promos and brand campaign reels.',
    tiers: [
      {
        id: 'bp-basic',
        name: 'Basic Package',
        price: '[Price]',
        note: 'Compact promotional reel.',
        includes: ['Brief & shot concept', 'Edited promotional reel', 'Brand typography & grade'],
        ctaLabel: 'Request Quote',
      },
      {
        id: 'bp-standard',
        name: 'Standard Package',
        price: '[Price]',
        note: 'Aerial + edited promo bundle.',
        includes: ['Drone capture (SkyGhost Zuhair)', 'Cinematic promo edit + vertical cut', 'Colour grading & sound design'],
        highlighted: true,
        ctaLabel: 'Request Quote',
      },
      {
        id: 'bp-custom',
        name: 'Custom Package',
        price: 'Contact for a quote',
        note: 'Full digital campaign & web presence.',
        includes: ['Custom creative production', 'Landing page / web add-on option', 'Tailored deliverables & timeline'],
        ctaLabel: 'Request Custom Quote',
      },
    ],
  },
  {
    id: 'custom-creative',
    title: 'Custom Creative Projects',
    brand: 'Cyberghost Zuhair',
    subtitle: 'Web development, AI-assisted workflows & bespoke digital projects.',
    tiers: [
      {
        id: 'cc-custom',
        name: 'Custom Project Scope',
        price: 'Contact for a quote',
        note: 'Every digital or creative technology brief is scoped individually.',
        includes: [
          'Personal or business website builds',
          'Creative digital & interactive projects',
          'AI-powered creative workflow experiments',
          'Direct 1:1 scoping & timeline agreement',
        ],
        highlighted: true,
        ctaLabel: 'Request a Custom Quote',
      },
    ],
  },
];
