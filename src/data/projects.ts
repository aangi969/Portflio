export type ProjectCategory = 'Web' | 'Mobile' | 'Branding';

export interface PortfolioProject {
  id: string;
  slug: string;
  index: string;
  name: string;
  note: string;
  type: string;
  category: ProjectCategory;
  accentHex: string;
  why: string;
  how: string;
  solution: string;
  screens: string[];
  featured?: boolean;
}

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'scholarflex',
    slug: 'scholarflex',
    index: '01',
    name: 'Scholarflex',
    note: 'Student platform',
    type: 'Web app and landing page',
    category: 'Web',
    accentHex: '#2B4D7D',
    featured: true,
    why: 'Students needed one place for learning videos, internship applications, and official documents such as NOC letters, instead of scattered tools.',
    how: 'Started with a landing page, then mapped the student journey into screens: dashboard, playlists, activity, internship, profile, and video analytics. Shared components kept 40+ screens consistent.',
    solution:
      'A learning and internship dashboard where students watch playlists, track activity, apply for internships, and request an NOC letter, with analytics showing their progress.',
    screens: [
      'Landing page',
      'Dashboard',
      'Playlists',
      'NOC letter',
      'Internship',
      'Video analytics',
      'My profile',
    ],
  },
  {
    id: 'vezgo',
    slug: 'vezgo',
    index: '02',
    name: 'VezGo app',
    note: 'Rider mobile app',
    type: 'Mobile app, 100+ screens',
    category: 'Mobile',
    accentHex: '#C6174D',
    featured: true,
    why: 'Riders needed a simple mobile way to buy insurance and handle packing and pricing without confusing forms.',
    how: 'Designed on the iPhone 13/14 frame in two flows: rider insurance and packing prize. Built step-by-step journeys, reusable cards, and a bottom navigation bar so each task takes few taps.',
    solution:
      'A mobile app with clear insurance and packing flows, from sign-in to confirmation, built from one consistent component set.',
    screens: [
      'Onboarding and login',
      'Rider insurance flow',
      'Packing prize flow',
      'Cards and bottom nav',
      'Confirmation states',
    ],
  },
  {
    id: 'product',
    slug: 'product',
    index: '03',
    name: 'Product system',
    note: 'Task and project management',
    type: 'Web app, 3 user roles',
    category: 'Web',
    accentHex: '#924E87',
    featured: true,
    why: 'Teams needed to see who is doing what. Admins, project admins, and team members each need different views of the same projects.',
    how: 'Defined three roles (Admin, Project-Admin, User) and designed a matching screen set for each: dashboards, project lists, task and sub-task views, kanban boards, a worklog calendar, and performance reports with sub-task timers.',
    solution:
      'A role-based project tool where admins create projects, tasks, and users, and team members track work on kanban or list views, log time, and review performance.',
    screens: [
      'Login',
      'Dashboards',
      'Projects',
      'Kanban boards',
      'Tasks and sub-tasks',
      'Worklog',
      'Performance report',
      'Create and edit forms',
    ],
  },
  {
    id: 'vezgo-admin',
    slug: 'vezgo-admin',
    index: '04',
    name: 'VezGo Admin',
    note: 'Super admin and admin dashboards',
    type: 'Desktop and mobile dashboards',
    category: 'Web',
    accentHex: '#74859D',
    why: 'The VezGo team needed a back office to manage the app — orders, users, and settings — across different permission levels.',
    how: 'Designed two layers: a mobile Super Admin with its own login and bottom navigation, and a 27-screen desktop VezGo Admin sharing side navigation, top app bar, and controls.',
    solution:
      'Admin tools that let staff manage the platform on desktop, paired with a mobile super-admin view for quick operational checks.',
    screens: [
      'Admin login',
      'Dashboard',
      'Side navigation',
      '27 desktop screens',
      'Super admin mobile',
    ],
  },
  {
    id: 'exotic',
    slug: 'exotic',
    index: '05',
    name: 'Exotic website',
    note: 'Digital marketing agency',
    type: 'Website design and redesign',
    category: 'Web',
    accentHex: '#84CFD1',
    why: "The agency's website needed to look more structured and make its services easier to find and understand.",
    how: 'Designed the original marketing site (14 sections plus footer), then redesigned it as a fuller multi-page architecture with a mega navigation menu, brochure, and Exotic360 logo system.',
    solution:
      'A structured agency website with a mega menu, an Exotic360 brand logo set in multiple colorways, and a matching printed brochure.',
    screens: [
      'Original website',
      'Redesign pages',
      'Mega navigation menu',
      'Exotic360 logos',
      'Brochure',
    ],
  },
  {
    id: 'exostock',
    slug: 'exostock',
    index: '06',
    name: 'ExoStock redesign',
    note: 'Website redesign',
    type: 'Website redesign',
    category: 'Web',
    accentHex: '#74606C',
    why: 'The existing ExoStock site felt dated and was hard to scan.',
    how: 'Explored two design directions (Design 1 and Design 2), then built a full website page plus five detailed long page designs (d to d4) based on the chosen direction.',
    solution:
      'A redesigned ExoStock website delivered as a full landing page and five detailed inner page designs ready for development.',
    screens: ['Design 1', 'Design 2', 'Website page', 'Pages d to d4'],
  },
  {
    id: 'branding',
    slug: 'branding',
    index: '07',
    name: 'Branding',
    note: 'Logos and identity',
    type: 'Brand identity',
    category: 'Branding',
    accentHex: '#D28FAF',
    why: 'New businesses needed visual identities that look credible across digital and print touchpoints from day one.',
    how: 'Created identity systems for VezGo (logo variations), Nirvani, and EloraDesigns — including tiles, wordmarks, and dividers across black, cream, deep navy, midnight, royal navy, and white.',
    solution:
      'Ready-to-use logo systems and color sets that remain consistent across web, mobile apps, and print collateral.',
    screens: ['VezGo logo', 'Nirvani branding', 'EloraDesigns branding'],
  },
  {
    id: 'arunika',
    slug: 'arunika',
    index: '08',
    name: 'Arunika Studio',
    note: 'Design collective identity',
    type: 'Brand identity and web design',
    category: 'Branding',
    accentHex: '#924E87',
    why: 'An independent creative collective needed a disciplined visual language anchored in geometric alignment.',
    how: 'Constructed a concentric-circle AS monogram paired with Instrument Serif, Plus Jakarta Sans, and stationery applications.',
    solution:
      'A cohesive visual identity system spanning wordmark guidelines, color tokens, business cards, and studio web pages.',
    screens: ['AS Monogram', 'Typography pairing', 'Color system', 'Stationery'],
  },
];

export function getProjectBySlug(slug: string): PortfolioProject | undefined {
  return PORTFOLIO_PROJECTS.find((p) => p.slug === slug);
}
