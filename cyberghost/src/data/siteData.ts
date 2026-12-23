export interface HeroTile {
  slug: string;
  ar: string;
  image: string;
  width: number;
  height: number;
  video: string | null;
  title: string;
  subtitle?: string;
  note: string | null;
  isPhone: boolean;
}

export interface HeroColumn {
  direction: 'up' | 'down';
  speed: number;
  hover: number;
  items: HeroTile[];
}

export interface ProjectDetail {
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  description: string;
  image: string;
  video: string | null;
  ar: string;
  note: string | null;
}

export interface FaqItem {
  id: number;
  question: string;
  answer: string;
}

export interface RingCard {
  slug: string;
  title: string;
  image: string;
}

export const NAV_ITEMS = [
  { label: 'Home', href: '#hero', sectionId: 'hero' },
  { label: 'Who We Are', href: '#founder-teaser', sectionId: 'founder-teaser' },
  { label: 'What We Create', href: '#services', sectionId: 'services' },
  { label: 'Our Approach', href: '#agency', sectionId: 'agency' },
  { label: 'The Work', href: '#work-gallery', sectionId: 'work-gallery' },
  { label: 'Client Stories', href: '#believe', sectionId: 'believe' },
];

export const HERO_PILL_PHRASES = [
  'Creativity meets functionality.',
  'We make complex things feel simple.',
  'Simple for people. Powerful for business.',
  'Creative technology, made to explore.',
];

export const HERO_MARQUEE_ITEMS = [
  'Web Design',
  'Development',
  'Branding',
  'Digital Marketing',
  'Social Media',
  'SEO / AEO / GEO',
  'AI & Automation',
  'XR',
  'Innovation',
];

export const HERO_COLUMNS: HeroColumn[] = [
  {
    "direction": "down",
    "speed": 25,
    "hover": 0.8,
    "items": [
      {
        "slug": "derlin-haus",
        "ar": "4/3",
        "image": "/assets/media/derlin-haus/gallery-01-1280.webp",
        "width": 1280,
        "height": 800,
        "video": null,
        "title": "Demonstration 04",
        "note": null,
        "isPhone": false,
        "subtitle": "Demonstration \u00b7 Content pending"
      },
      {
        "slug": "velune",
        "ar": "3/2",
        "image": "/assets/media/velune/8-tile-640.webp",
        "width": 640,
        "height": 360,
        "video": "/assets/media/velune/6-tile-640.mp4",
        "title": "Demonstration 17",
        "note": null,
        "isPhone": false,
        "subtitle": "Demonstration \u00b7 Content pending"
      },
      {
        "slug": "siaara",
        "ar": "4/5",
        "image": "/assets/media/siaara/gallery-09-1170.webp",
        "width": 1170,
        "height": 2532,
        "video": null,
        "title": "Demonstration 06",
        "note": null,
        "isPhone": false,
        "subtitle": "Demonstration \u00b7 Content pending"
      },
      {
        "slug": "finsmith",
        "ar": "16/9",
        "image": "/assets/media/finsmith/13-tile-640.webp",
        "width": 640,
        "height": 360,
        "video": "/assets/media/finsmith/11-tile-640.mp4",
        "title": "Demonstration 18",
        "note": null,
        "isPhone": false,
        "subtitle": "Demonstration \u00b7 Content pending"
      },
      {
        "slug": "vyrn",
        "ar": "1/1",
        "image": "/assets/media/vyrn/gallery-03-1280.webp",
        "width": 1280,
        "height": 800,
        "video": null,
        "title": "Demonstration 23",
        "note": null,
        "isPhone": false,
        "subtitle": "Demonstration \u00b7 Content pending"
      },
      {
        "slug": "tidings",
        "ar": "16/9",
        "image": "/assets/media/tidings/18-tile-640.webp",
        "width": 640,
        "height": 360,
        "video": "/assets/media/tidings/16-tile-640.mp4",
        "title": "Demonstration 13",
        "note": "Not affiliated with WhatsApp or Meta",
        "isPhone": false,
        "subtitle": "Demonstration \u00b7 Content pending (not affiliated with WhatsApp or Meta)"
      },
      {
        "slug": "hidden-stories",
        "ar": "1/1",
        "image": "/assets/media/hidden-stories/gallery-01-1280.webp",
        "width": 1280,
        "height": 800,
        "video": null,
        "title": "Demonstration 09",
        "note": null,
        "isPhone": false,
        "subtitle": "Demonstration \u00b7 Content pending"
      },
      {
        "slug": "sagewell",
        "ar": "4/3",
        "image": "/assets/media/sagewell/23-tile-640.webp",
        "width": 640,
        "height": 360,
        "video": "/assets/media/sagewell/21-tile-640.mp4",
        "title": "Demonstration 11",
        "note": null,
        "isPhone": false,
        "subtitle": "Demonstration \u00b7 Content pending"
      },
      {
        "slug": "velora",
        "ar": "5/4",
        "image": "/assets/media/velora/gallery-01-1280.webp",
        "width": 1280,
        "height": 720,
        "video": null,
        "title": "Demonstration 19",
        "note": null,
        "isPhone": false,
        "subtitle": "Demonstration \u00b7 Content pending"
      },
      {
        "slug": "aivinci",
        "ar": "4/3",
        "image": "/assets/media/aivinci/48-tiger-640.webp",
        "width": 640,
        "height": 360,
        "video": "/assets/media/aivinci/46-tiger-640.mp4",
        "title": "Divine Tattoo",
        "note": null,
        "isPhone": false,
        "subtitle": "Studio website \u00b7 Content management"
      }
    ]
  },
  {
    "direction": "up",
    "speed": 34,
    "hover": 0.9,
    "items": [
      {
        "slug": "aeroskys",
        "ar": "1/1",
        "image": "/assets/media/aeroskys/gallery-01-1280.webp",
        "width": 1280,
        "height": 800,
        "video": null,
        "title": "Demonstration 02",
        "note": null,
        "isPhone": false,
        "subtitle": "Demonstration \u00b7 Content pending"
      },
      {
        "slug": "vantline",
        "ar": "16/9",
        "image": "/assets/media/vantline/28-tile-640.webp",
        "width": 640,
        "height": 360,
        "video": "/assets/media/vantline/26-tile-640.mp4",
        "title": "Demonstration 12",
        "note": null,
        "isPhone": false,
        "subtitle": "Demonstration \u00b7 Content pending"
      },
      {
        "slug": "livecv",
        "ar": "4/5",
        "image": "/assets/media/livecv/gallery-10-1170.webp",
        "width": 1170,
        "height": 2532,
        "video": null,
        "title": "Demonstration 08",
        "note": null,
        "isPhone": true,
        "subtitle": "Demonstration \u00b7 Content pending"
      },
      {
        "slug": "maren-holt",
        "ar": "16/9",
        "image": "/assets/media/maren-holt/33-tile-640.webp",
        "width": 640,
        "height": 360,
        "video": "/assets/media/maren-holt/31-tile-640.mp4",
        "title": "Demonstration 16",
        "note": null,
        "isPhone": false,
        "subtitle": "Demonstration \u00b7 Content pending"
      },
      {
        "slug": "san-media",
        "ar": "4/5",
        "image": "/assets/media/san-media/gallery-10-1170.webp",
        "width": 1170,
        "height": 2532,
        "video": null,
        "title": "Demonstration 05",
        "note": null,
        "isPhone": true,
        "subtitle": "Demonstration \u00b7 Content pending"
      },
      {
        "slug": "emberpost",
        "ar": "16/9",
        "image": "/assets/media/emberpost/38-tile-640.webp",
        "width": 640,
        "height": 360,
        "video": "/assets/media/emberpost/36-tile-640.mp4",
        "title": "Demonstration 14",
        "note": null,
        "isPhone": false,
        "subtitle": "Demonstration \u00b7 Content pending"
      },
      {
        "slug": "mahira-select",
        "ar": "7/5",
        "image": "/assets/media/mahira-select/gallery-01-1280.webp",
        "width": 1280,
        "height": 800,
        "video": null,
        "title": "Demonstration 03",
        "note": null,
        "isPhone": false,
        "subtitle": "Demonstration \u00b7 Content pending"
      },
      {
        "slug": "ines-morrow",
        "ar": "16/9",
        "image": "/assets/media/ines-morrow/43-tile-640.webp",
        "width": 640,
        "height": 360,
        "video": "/assets/media/ines-morrow/41-tile-640.mp4",
        "title": "Demonstration 15",
        "note": null,
        "isPhone": false,
        "subtitle": "Demonstration \u00b7 Content pending"
      },
      {
        "slug": "vynk",
        "ar": "4/5",
        "image": "/assets/media/vynk/gallery-10-1170.webp",
        "width": 1170,
        "height": 2532,
        "video": null,
        "title": "Demonstration 07",
        "note": null,
        "isPhone": true,
        "subtitle": "Demonstration \u00b7 Content pending"
      },
      {
        "slug": "vesper",
        "ar": "1/1",
        "image": "/assets/media/vesper/gallery-01-1280.webp",
        "width": 1280,
        "height": 800,
        "video": null,
        "title": "Demonstration 25",
        "note": null,
        "isPhone": false,
        "subtitle": "Demonstration \u00b7 Content pending"
      }
    ]
  },
  {
    "direction": "down",
    "speed": 30,
    "hover": 0.9,
    "items": [
      {
        "slug": "mahira-select",
        "ar": "7/5",
        "image": "/assets/media/mahira-select/gallery-01-1280.webp",
        "width": 1280,
        "height": 800,
        "video": null,
        "title": "Demonstration 03",
        "note": null,
        "isPhone": false,
        "subtitle": "Demonstration \u00b7 Content pending"
      },
      {
        "slug": "san-media",
        "ar": "4/5",
        "image": "/assets/media/san-media/gallery-10-1170.webp",
        "width": 1170,
        "height": 2532,
        "video": null,
        "title": "Demonstration 05",
        "note": null,
        "isPhone": true,
        "subtitle": "Demonstration \u00b7 Content pending"
      },
      {
        "slug": "emberpost",
        "ar": "16/9",
        "image": "/assets/media/emberpost/38-tile-640.webp",
        "width": 640,
        "height": 360,
        "video": "/assets/media/emberpost/36-tile-640.mp4",
        "title": "Demonstration 14",
        "note": null,
        "isPhone": false,
        "subtitle": "Demonstration \u00b7 Content pending"
      },
      {
        "slug": "vynk",
        "ar": "4/5",
        "image": "/assets/media/vynk/gallery-10-1170.webp",
        "width": 1170,
        "height": 2532,
        "video": null,
        "title": "Demonstration 07",
        "note": null,
        "isPhone": true,
        "subtitle": "Demonstration \u00b7 Content pending"
      },
      {
        "slug": "ines-morrow",
        "ar": "16/9",
        "image": "/assets/media/ines-morrow/43-tile-640.webp",
        "width": 640,
        "height": 360,
        "video": "/assets/media/ines-morrow/41-tile-640.mp4",
        "title": "Demonstration 15",
        "note": null,
        "isPhone": false,
        "subtitle": "Demonstration \u00b7 Content pending"
      },
      {
        "slug": "vyrn",
        "ar": "1/1",
        "image": "/assets/media/vyrn/gallery-03-1280.webp",
        "width": 1280,
        "height": 800,
        "video": null,
        "title": "Demonstration 23",
        "note": null,
        "isPhone": false,
        "subtitle": "Demonstration \u00b7 Content pending"
      },
      {
        "slug": "finsmith",
        "ar": "16/9",
        "image": "/assets/media/finsmith/13-tile-640.webp",
        "width": 640,
        "height": 360,
        "video": "/assets/media/finsmith/11-tile-640.mp4",
        "title": "Demonstration 18",
        "note": null,
        "isPhone": false,
        "subtitle": "Demonstration \u00b7 Content pending"
      }
    ]
  },
  {
    "direction": "up",
    "speed": 25,
    "hover": 0.8,
    "items": [
      {
        "slug": "sagewell",
        "ar": "4/3",
        "image": "/assets/media/sagewell/23-tile-640.webp",
        "width": 640,
        "height": 360,
        "video": "/assets/media/sagewell/21-tile-640.mp4",
        "title": "Demonstration 11",
        "note": null,
        "isPhone": false,
        "subtitle": "Demonstration \u00b7 Content pending"
      },
      {
        "slug": "vynk",
        "ar": "4/5",
        "image": "/assets/media/vynk/gallery-10-1170.webp",
        "width": 1170,
        "height": 2532,
        "video": null,
        "title": "Demonstration 07",
        "note": null,
        "isPhone": true,
        "subtitle": "Demonstration \u00b7 Content pending"
      },
      {
        "slug": "ines-morrow",
        "ar": "16/9",
        "image": "/assets/media/ines-morrow/43-tile-640.webp",
        "width": 640,
        "height": 360,
        "video": "/assets/media/ines-morrow/41-tile-640.mp4",
        "title": "Demonstration 15",
        "note": null,
        "isPhone": false,
        "subtitle": "Demonstration \u00b7 Content pending"
      },
      {
        "slug": "velora",
        "ar": "5/4",
        "image": "/assets/media/velora/gallery-01-1280.webp",
        "width": 1280,
        "height": 720,
        "video": null,
        "title": "Demonstration 19",
        "note": null,
        "isPhone": false,
        "subtitle": "Demonstration \u00b7 Content pending"
      },
      {
        "slug": "velune",
        "ar": "3/2",
        "image": "/assets/media/velune/8-tile-640.webp",
        "width": 640,
        "height": 360,
        "video": "/assets/media/velune/6-tile-640.mp4",
        "title": "Demonstration 17",
        "note": null,
        "isPhone": false,
        "subtitle": "Demonstration \u00b7 Content pending"
      }
    ]
  }
];

export const PROJECTS: Record<string, ProjectDetail> = {
  "derlin-haus": {
    "slug": "derlin-haus",
    "title": "Demonstration 04",
    "subtitle": "Demonstration \u00b7 Content pending",
    "category": "Brand & Digital Flagship",
    "description": "Editorial commerce and architectural brand direction designed around calm typography, tactile photography, and responsive product discovery.",
    "image": "/assets/media/derlin-haus/gallery-01-1280.webp",
    "video": null,
    "ar": "4/3",
    "note": null
  },
  "velune": {
    "slug": "velune",
    "title": "Demonstration 17",
    "subtitle": "Demonstration \u00b7 Content pending",
    "category": "Motion & Product Experience",
    "description": "Atmospheric digital storytelling built with fluid transitions, looping motion tiles, and focused conversion hierarchy.",
    "image": "/assets/media/velune/8-tile-640.webp",
    "video": "/assets/media/velune/6-tile-640.mp4",
    "ar": "3/2",
    "note": null
  },
  "siaara": {
    "slug": "siaara",
    "title": "Demonstration 06",
    "subtitle": "Demonstration \u00b7 Content pending",
    "category": "E-Commerce & Growth",
    "description": "Luxury digital storefront experience with structured collection discovery, editorial imagery, and campaign-ready landing flows.",
    "image": "/assets/media/siaara/gallery-09-1170.webp",
    "video": null,
    "ar": "4/5",
    "note": null
  },
  "finsmith": {
    "slug": "finsmith",
    "title": "Demonstration 18",
    "subtitle": "Demonstration \u00b7 Content pending",
    "category": "Fintech Web System",
    "description": "Clear financial tooling and product presentation making complex workflows feel approachable and effortless to navigate.",
    "image": "/assets/media/finsmith/13-tile-640.webp",
    "video": "/assets/media/finsmith/11-tile-640.mp4",
    "ar": "16/9",
    "note": null
  },
  "vyrn": {
    "slug": "vyrn",
    "title": "Demonstration 23",
    "subtitle": "Demonstration \u00b7 Content pending",
    "category": "Product Showcase & Film",
    "description": "Category-driven product experience paired with a cinematic launch film and responsive interactive browsing.",
    "image": "/assets/media/vyrn/gallery-03-1280.webp",
    "video": null,
    "ar": "1/1",
    "note": null
  },
  "tidings": {
    "slug": "tidings",
    "title": "Demonstration 13",
    "subtitle": "Demonstration \u00b7 Content pending (not affiliated with WhatsApp or Meta)",
    "category": "Messaging & Web Concept",
    "description": "Independent communication platform exploration focused on clarity, real-time flow, and clean responsive architecture. Not affiliated with WhatsApp or Meta.",
    "image": "/assets/media/tidings/18-tile-640.webp",
    "video": "/assets/media/tidings/16-tile-640.mp4",
    "ar": "16/9",
    "note": "Not affiliated with WhatsApp or Meta"
  },
  "hidden-stories": {
    "slug": "hidden-stories",
    "title": "Demonstration 09",
    "subtitle": "Demonstration \u00b7 Content pending",
    "category": "Editorial & Storytelling",
    "description": "Narrative-first digital archive balancing visual rhythm, long-form readability, and atmospheric pacing.",
    "image": "/assets/media/hidden-stories/gallery-01-1280.webp",
    "video": null,
    "ar": "1/1",
    "note": null
  },
  "sagewell": {
    "slug": "sagewell",
    "title": "Demonstration 11",
    "subtitle": "Demonstration \u00b7 Content pending",
    "category": "AI & Wellness Interface",
    "description": "Guided assistant and calm digital platform exploring structured automation with human-centered visual feedback.",
    "image": "/assets/media/sagewell/23-tile-640.webp",
    "video": "/assets/media/sagewell/21-tile-640.mp4",
    "ar": "4/3",
    "note": null
  },
  "velora": {
    "slug": "velora",
    "title": "Demonstration 19",
    "subtitle": "Demonstration \u00b7 Content pending",
    "category": "Interactive Brand Site",
    "description": "High-contrast digital identity crafted for strong first impressions, crisp hierarchy, and seamless motion.",
    "image": "/assets/media/velora/gallery-01-1280.webp",
    "video": null,
    "ar": "5/4",
    "note": null
  },
  "aivinci": {
    "slug": "aivinci",
    "title": "Divine Tattoo",
    "subtitle": "Studio website \u00b7 Content management",
    "category": "Creative Direction & Motion",
    "description": "Bold visual concept pairing cinematic motion imagery with focused typographic framing and sharp dark-mode contrast.",
    "image": "/assets/media/aivinci/48-tiger-640.webp",
    "video": "/assets/media/aivinci/46-tiger-640.mp4",
    "ar": "4/3",
    "note": null
  },
  "aeroskys": {
    "slug": "aeroskys",
    "title": "Demonstration 02",
    "subtitle": "Demonstration \u00b7 Content pending",
    "category": "Travel & Booking Concept",
    "description": "Destination discovery and trip-planning experience structured for fast visual scanning and effortless booking paths.",
    "image": "/assets/media/aeroskys/gallery-01-1280.webp",
    "video": null,
    "ar": "1/1",
    "note": null
  },
  "vantline": {
    "slug": "vantline",
    "title": "Demonstration 12",
    "subtitle": "Demonstration \u00b7 Content pending",
    "category": "AI & Operations Concept",
    "description": "Intelligent business system presentation combining dark-mode data clarity with pragmatic automation workflows.",
    "image": "/assets/media/vantline/28-tile-640.webp",
    "video": "/assets/media/vantline/26-tile-640.mp4",
    "ar": "16/9",
    "note": null
  },
  "livecv": {
    "slug": "livecv",
    "title": "Demonstration 08",
    "subtitle": "Demonstration \u00b7 Content pending",
    "category": "Mobile-First Web App",
    "description": "Interactive digital resume and career profile experience designed specifically for crisp mobile ergonomics and instant sharing.",
    "image": "/assets/media/livecv/gallery-10-1170.webp",
    "video": null,
    "ar": "4/5",
    "note": null
  },
  "maren-holt": {
    "slug": "maren-holt",
    "title": "Demonstration 16",
    "subtitle": "Demonstration \u00b7 Content pending",
    "category": "Portfolio & Motion",
    "description": "Minimal editorial showcase highlighting visual craft through quiet framing, intentional pacing, and looping film previews.",
    "image": "/assets/media/maren-holt/33-tile-640.webp",
    "video": "/assets/media/maren-holt/31-tile-640.mp4",
    "ar": "16/9",
    "note": null
  },
  "san-media": {
    "slug": "san-media",
    "title": "Demonstration 05",
    "subtitle": "Demonstration \u00b7 Content pending",
    "category": "Social & Media Experience",
    "description": "Mobile-native content presentation crafted for high-energy visual campaigns and fast audience engagement.",
    "image": "/assets/media/san-media/gallery-10-1170.webp",
    "video": null,
    "ar": "4/5",
    "note": null
  },
  "emberpost": {
    "slug": "emberpost",
    "title": "Demonstration 14",
    "subtitle": "Demonstration \u00b7 Content pending",
    "category": "Editorial Platform",
    "description": "Modern publishing and newsletter concept structured for visual clarity, motion accents, and effortless reading.",
    "image": "/assets/media/emberpost/38-tile-640.webp",
    "video": "/assets/media/emberpost/36-tile-640.mp4",
    "ar": "16/9",
    "note": null
  },
  "mahira-select": {
    "slug": "mahira-select",
    "title": "Demonstration 03",
    "subtitle": "Demonstration \u00b7 Content pending",
    "category": "Curated Commerce",
    "description": "Boutique digital catalogue balancing restrained luxury aesthetics with straightforward product browsing.",
    "image": "/assets/media/mahira-select/gallery-01-1280.webp",
    "video": null,
    "ar": "7/5",
    "note": null
  },
  "ines-morrow": {
    "slug": "ines-morrow",
    "title": "Demonstration 15",
    "subtitle": "Demonstration \u00b7 Content pending",
    "category": "Creative Studio Concept",
    "description": "Art-directed digital showcase emphasizing tonal balance, fluid movement, and purposeful negative space.",
    "image": "/assets/media/ines-morrow/43-tile-640.webp",
    "video": "/assets/media/ines-morrow/41-tile-640.mp4",
    "ar": "16/9",
    "note": null
  },
  "vynk": {
    "slug": "vynk",
    "title": "Demonstration 07",
    "subtitle": "Demonstration \u00b7 Content pending",
    "category": "Mobile Social Concept",
    "description": "App-first visual experience engineered around thumb-friendly navigation, bold typography, and rapid discovery.",
    "image": "/assets/media/vynk/gallery-10-1170.webp",
    "video": null,
    "ar": "4/5",
    "note": null
  },
  "vesper": {
    "slug": "vesper",
    "title": "Demonstration 25",
    "subtitle": "Demonstration \u00b7 Content pending",
    "category": "Digital Product Flagship",
    "description": "Sleek dark-mode interface exploration blending ambient lighting, crisp contrast, and modern engineering.",
    "image": "/assets/media/vesper/gallery-01-1280.webp",
    "video": null,
    "ar": "1/1",
    "note": null
  },
  "tavra": {
    "slug": "tavra",
    "title": "Demonstration 20",
    "subtitle": "Demonstration \u00b7 Content pending",
    "category": "Creative Lab Experiment",
    "description": "Experimental visual system exploring real-time composition, interactive framing, and playful motion.",
    "image": "/assets/media/tavra/gallery-01-640.webp",
    "video": null,
    "ar": "16/10",
    "note": null
  },
  "one-piece": {
    "slug": "one-piece",
    "title": "Demonstration 21",
    "subtitle": "Demonstration \u00b7 Content pending",
    "category": "Interactive Archive",
    "description": "Playful themed web experience showcasing structured visual cataloging and bold editorial composition.",
    "image": "/assets/media/one-piece/gallery-01-640.webp",
    "video": null,
    "ar": "16/10",
    "note": null
  },
  "aeroskys-careers": {
    "slug": "aeroskys-careers",
    "title": "Demonstration 22",
    "subtitle": "Demonstration \u00b7 Content pending",
    "category": "Careers & Culture Portal",
    "description": "Focused recruitment experience designed to communicate roles, culture, and application steps clearly.",
    "image": "/assets/media/aeroskys-careers/gallery-01-640.webp",
    "video": null,
    "ar": "16/10",
    "note": null
  },
  "saanjh": {
    "slug": "saanjh",
    "title": "Demonstration 10",
    "subtitle": "Demonstration \u00b7 Content pending",
    "category": "Brand Identity & Web",
    "description": "Warm editorial web experience pairing heritage tone with modern responsive layout geometry.",
    "image": "/assets/media/saanjh/gallery-01-640.webp",
    "video": null,
    "ar": "16/10",
    "note": null
  },
  "aaradhya": {
    "slug": "aaradhya",
    "title": "Demonstration 24",
    "subtitle": "Demonstration \u00b7 Content pending",
    "category": "Boutique Brand Showcase",
    "description": "Elegant digital presentation centered on craftsmanship, visual storytelling, and clear navigation.",
    "image": "/assets/media/aaradhya/gallery-01-640.webp",
    "video": null,
    "ar": "16/10",
    "note": null
  }
};

export const BELIEVE_TILES = [
  {
    src: '/assets/believe/believe-ai-agent-monitor-640.webp',
    alt: 'Desktop display featuring an AI agent interface',
    caption: 'Intuitive experiences',
    width: 640,
    height: 640,
    className: 'bel__fig--1',
  },
  {
    src: '/assets/believe/believe-orange-visor-640.webp',
    alt: 'Black-clad figure wearing an illuminated orange visor',
    caption: 'Thoughtful design',
    width: 640,
    height: 850,
    className: 'bel__fig--2',
  },
  {
    src: '/assets/believe/believe-people-first-poster-1086.webp',
    alt: 'Monochrome people-first poster with two groups arranged on opposing surfaces',
    caption: 'People first',
    width: 1086,
    height: 1448,
    className: 'bel__fig--3',
  },
  {
    src: '/assets/believe/believe-overload-poster-600.webp',
    alt: 'Information overload artwork with a shadowed face surrounded by news imagery',
    caption: 'Complex made simple',
    width: 600,
    height: 848,
    className: 'bel__fig--4',
  },
  {
    src: '/assets/believe/believe-puppet-screens-640.webp',
    alt: 'Hand controlling floating glitching browser windows using red strings',
    caption: 'Purposeful technology',
    width: 640,
    height: 1138,
    className: 'bel__fig--5',
  },
  {
    src: '/assets/believe/believe-exhibition-screens-960.webp',
    alt: 'Silhouette in an immersive gallery of illuminated digital displays',
    caption: 'The right idea',
    width: 960,
    height: 540,
    className: 'bel__fig--6',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    "id": 1,
    "question": "What does Zyberlane do?",
    "answer": "Zyberlane brings together creative design, digital experiences, web development and AI business automation. We also explore immersive technology and a long-term vision in Physical AI, robotics and industrial systems integration. Future engineering capabilities are not currently offered commercially."
  },
  {
    "id": 2,
    "question": "How do I get a quotation?",
    "answer": "Tell us about your business, what you need and any requirements. Email contact@zyberlane.com so we can review the scope and provide a quotation."
  },
  {
    "id": 3,
    "question": "Where do you work?",
    "answer": "Zyberlane is based in Sri Lanka and works remotely with businesses worldwide."
  },
  {
    "id": 4,
    "question": "Do I need a complete brief?",
    "answer": "Share your goals and requirements. We can discuss what fits and define a realistic scope."
  },
  {
    "id": 5,
    "question": "How much does a project cost?",
    "answer": "Pricing depends on scope, functionality, design requirements and complexity. A quotation follows review."
  },
  {
    "id": 6,
    "question": "What services are available?",
    "answer": "Our six client enquiry areas are Web Design & Development, Branding & Creative (including logo and motion design), Digital Marketing, Social Media & Content, Search & AI Visibility, and AI & Business Automation. Delivery depends on agreed scope and readiness. XR and Creative Lab are separate innovation areas."
  },
  {
    "id": 7,
    "question": "Can you add e-commerce or",
    "answer": "Yes, depending on requirements and feasibility. Complex systems receive a custom quotation."
  },
  {
    "id": 8,
    "question": "Can you create an interactive experience?",
    "answer": "Yes. We explore interactive web experiences, XR software, real-time visuals and creative coding. Client requests are reviewed for feasibility, scope, device compatibility and testing before commitments are made."
  },
  {
    "id": 9,
    "question": "Do you build web applications?",
    "answer": "Yes. We develop original software experiments and take on suitable client web applications and custom digital tools, with requirements and feasibility agreed before development."
  },
  {
    "id": 10,
    "question": "How is a project scoped?",
    "answer": "We discuss goals, users, requirements and constraints before agreeing the work."
  },
  {
    "id": 11,
    "question": "Can you redesign a website?",
    "answer": "We can assess the current site and discuss whether improving it or rebuilding parts makes sense."
  },
  {
    "id": 12,
    "question": "Can you work internationally?",
    "answer": "Yes. Scope, communication, payment arrangements and requirements are agreed before work begins."
  },
  {
    "id": 13,
    "question": "How does a project work?",
    "answer": "Discover the requirements, plan and design, develop and review, then test and arrange the agreed handover."
  },
  {
    "id": 14,
    "question": "What happens after launch?",
    "answer": "Maintenance and support options are available. Significant new functionality may need a separate quotation."
  },
  {
    "id": 15,
    "question": "Who coordinates the work?",
    "answer": "Dilukshan (Dilux), founder of Zyberlane, coordinates project direction and communication, with project-based collaborators involved as agreed."
  },
  {
    "id": 16,
    "question": "What is Zyberlane?",
    "answer": "Zyberlane is a founder-led Technology & Innovation Company based in Sri Lanka, open to international collaboration. We help businesses evolve through suitable digital, creative and AI technologies, with a long-term vision for intelligent physical systems."
  },
  {
    "id": 17,
    "question": "Do you currently offer robotics or industrial engineering services?",
    "answer": "Physical AI, robotics and industrial systems integration are part of our future vision, not currently offered commercial engineering services."
  }
];

export const FOOTER_RING_CARDS: RingCard[] = [
  {
    "slug": "aivinci",
    "title": "Divine Tattoo",
    "image": "/assets/media/aivinci/gallery-01-640.webp"
  },
  {
    "slug": "tidings",
    "title": "Demonstration 13",
    "image": "/assets/media/tidings/gallery-01-640.webp"
  },
  {
    "slug": "aeroskys",
    "title": "Demonstration 02",
    "image": "/assets/media/aeroskys/gallery-01-640.webp"
  },
  {
    "slug": "emberpost",
    "title": "Demonstration 14",
    "image": "/assets/media/emberpost/gallery-01-640.webp"
  },
  {
    "slug": "mahira-select",
    "title": "Demonstration 03",
    "image": "/assets/media/mahira-select/gallery-01-640.webp"
  },
  {
    "slug": "ines-morrow",
    "title": "Demonstration 15",
    "image": "/assets/media/ines-morrow/gallery-01-640.webp"
  },
  {
    "slug": "derlin-haus",
    "title": "Demonstration 04",
    "image": "/assets/media/derlin-haus/gallery-01-640.webp"
  },
  {
    "slug": "maren-holt",
    "title": "Demonstration 16",
    "image": "/assets/media/maren-holt/gallery-01-640.webp"
  },
  {
    "slug": "san-media",
    "title": "Demonstration 05",
    "image": "/assets/media/san-media/gallery-01-640.webp"
  },
  {
    "slug": "velune",
    "title": "Demonstration 17",
    "image": "/assets/media/velune/gallery-01-640.webp"
  },
  {
    "slug": "siaara",
    "title": "Demonstration 06",
    "image": "/assets/media/siaara/gallery-01-640.webp"
  },
  {
    "slug": "finsmith",
    "title": "Demonstration 18",
    "image": "/assets/media/finsmith/gallery-01-640.webp"
  },
  {
    "slug": "vynk",
    "title": "Demonstration 07",
    "image": "/assets/media/vynk/gallery-01-640.webp"
  },
  {
    "slug": "velora",
    "title": "Demonstration 19",
    "image": "/assets/media/velora/gallery-01-640.webp"
  },
  {
    "slug": "livecv",
    "title": "Demonstration 08",
    "image": "/assets/media/livecv/gallery-01-640.webp"
  },
  {
    "slug": "tavra",
    "title": "Demonstration 20",
    "image": "/assets/media/tavra/gallery-01-640.webp"
  },
  {
    "slug": "hidden-stories",
    "title": "Demonstration 09",
    "image": "/assets/media/hidden-stories/gallery-01-640.webp"
  },
  {
    "slug": "one-piece",
    "title": "Demonstration 21",
    "image": "/assets/media/one-piece/gallery-01-640.webp"
  },
  {
    "slug": "aeroskys-careers",
    "title": "Demonstration 22",
    "image": "/assets/media/aeroskys-careers/gallery-01-640.webp"
  },
  {
    "slug": "saanjh",
    "title": "Demonstration 10",
    "image": "/assets/media/saanjh/gallery-01-640.webp"
  },
  {
    "slug": "sagewell",
    "title": "Demonstration 11",
    "image": "/assets/media/sagewell/gallery-01-640.webp"
  },
  {
    "slug": "vyrn",
    "title": "Demonstration 23",
    "image": "/assets/media/vyrn/gallery-03-640.webp"
  },
  {
    "slug": "vantline",
    "title": "Demonstration 12",
    "image": "/assets/media/vantline/gallery-01-640.webp"
  },
  {
    "slug": "aaradhya",
    "title": "Demonstration 24",
    "image": "/assets/media/aaradhya/gallery-01-640.webp"
  }
];

export const FOOTER_SERVICES = [
  { label: 'Web Design', href: '#services' },
  { label: 'Development', href: '#services' },
  { label: 'Branding', href: '#services' },
  { label: 'Digital Marketing', href: '#services' },
  { label: 'Social Media', href: '#services' },
  { label: 'SEO', href: '#services' },
  { label: 'AEO', href: '#services' },
  { label: 'GEO', href: '#services' },
  { label: 'AI & Automation', href: '#services' },
];

export const FOOTER_SOCIALS = [
  { label: 'Email', href: 'mailto:contact@zyberlane.com', external: false },
  { label: 'WhatsApp', href: 'https://wa.me/94711524659', external: true },
  { label: 'Instagram', href: 'https://www.instagram.com/zyber.ln/', external: true },
  { label: 'TikTok', href: 'https://www.tiktok.com/@zyber.ln', external: true },
  { label: 'GitHub', href: 'https://github.com/Zyberlane', external: true },
];

export const ASSISTANT_GREETINGS = [
  "Hi, I'm the ZYBERLANE assistant. Ask me about our Technology & Innovation Company.",
  'Planning a website? Ask me how we work.',
  'Curious what we build? Ask me.',
  'Selling online? Ask me about online stores.',
  'Want to know how a project runs? Ask me.',
  'I answer from this website. Anything else goes to Zyberlane.',
];
