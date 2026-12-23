export interface EquipmentItem {
  id: string;
  category: string;
  name: string;
  role: string;
  description: string;
  status: 'Confirmed Workflow' | 'Editable Slot';
  image: string;
}

export interface WorkflowStep {
  number: string;
  title: string;
  description: string;
  details: string[];
}

export const EQUIPMENT_ITEMS: EquipmentItem[] = [
  {
    id: 'dji-mini-5-pro',
    category: 'Aerial Capture',
    name: 'DJI Mini 5 Pro',
    role: 'Primary Cinema Drone',
    description:
      'Used across SkyGhost Zuhair for aerial photography, smooth cinematic drone shots, weddings, events, resorts, travel and real estate coverage.',
    status: 'Confirmed Workflow',
    image: '/images/drone/dji-mini-5-pro-hero.jpg',
  },
  {
    id: 'davinci-resolve',
    category: 'Post-Production',
    name: 'DaVinci Resolve',
    role: 'Editing & Colour Grading Suite',
    description:
      'Professional timeline editing, pacing, sound balancing, cinematic colour grading and vertical/horizontal delivery for reels, promos and films.',
    status: 'Confirmed Workflow',
    image: '/images/editing/davinci-resolve-suite.svg',
  },
  {
    id: 'dev-stack',
    category: 'Digital & Web',
    name: 'Modern Web & AI Tooling',
    role: 'Creative Technology Stack',
    description:
      'Frontend web development, interactive creative experiences, AI-assisted workflows and cybersecurity-aware technical foundations.',
    status: 'Confirmed Workflow',
    image: '/images/portfolio/cyber-tech-workspace.svg',
  },
  {
    id: 'behind-the-controls',
    category: 'Field Operations',
    name: 'Handheld Flight Control',
    role: 'On-Location Aerial Piloting',
    description:
      'Real-time monitoring, smooth manual gimbal moves and golden-hour location scouting for cinematic aerial storytelling.',
    status: 'Confirmed Workflow',
    image: '/images/profile/zuhair-drone-sunset.jpeg',
  },
];

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    number: '01',
    title: 'Brief & Direction',
    description:
      'We clarify your goal, location, date, audience and content format — whether a drone shoot, reel edit, promo or digital project.',
    details: ['Confirm scope & deliverables', 'Check flight location & timing', 'Agree timeline & quotation'],
  },
  {
    number: '02',
    title: 'Capture & Creation',
    description:
      'Aerial cinematography with the DJI Mini 5 Pro, creative visual direction, or web/digital project production.',
    details: ['Intentional aerial framing', 'Lighting & weather awareness', 'Clean multi-angle coverage'],
  },
  {
    number: '03',
    title: 'Edit & Colour Grade',
    description:
      'Footage moves into DaVinci Resolve for story pacing, crisp cuts, audio shaping and cohesive cinematic colour grading.',
    details: ['Story-first pacing', 'DaVinci Resolve colour grade', 'Music & sound balancing'],
  },
  {
    number: '04',
    title: 'Review & Delivery',
    description:
      'You review the draft, request agreed refinements, and receive ready-to-publish vertical and horizontal exports.',
    details: ['Revisions per agreed scope', 'Social & high-res exports', 'Direct 1:1 handover'],
  },
];
