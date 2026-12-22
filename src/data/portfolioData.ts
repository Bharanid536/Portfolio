export type ProjectFilter = 'All' | 'UI/UX & SaaS' | 'Web & Mobile Apps' | 'Graphic Design';

export interface ProjectCaseStudy {
  id: string;
  title: string;
  subtitle: string;
  tag: string;
  accent: 'blue' | 'rose';
  categories: Exclude<ProjectFilter, 'All'>[];
  image?: string;
  customVisual?: 'juicry';
  scope: string;
  role: string;
  timeline: string;
  platform: string;
  tools: string[];
  overview: string;
  challenge: string;
  solution: string[];
  outcomes: string[];
  highlights: { label: string; value: string }[];
  roleSummary?: string;
  modulesLabel?: string;
  modules?: string[];
  contributionHeading?: string;
  contributionSummary?: string;
  contributions?: string[];
}

// Prefix public and copied asset paths with Vite's configured base URL.
// Local: "/" | GitHub Pages project site: "/Portfolio/"
const withBase = (assetPath: string): string =>
  `${import.meta.env.BASE_URL}${assetPath.replace(/^\/+/, '')}`;


export const PROFILE = {
  monogram: 'BG',
  name: 'Bharanidharan G',
  badge: 'UI/UX, Product & Graphic Designer',
  heroSubtitle:
    'UI/UX, Product & Graphic Designer with 1.7 years of experience crafting intuitive web & mobile apps, SaaS platforms, and digital visuals.',
  location: 'Chennai, India',
  email: 'dbharani536@gmail.com',
  phone: '+91 6385331811',
  phoneHref: 'tel:+916385331811',
  linkedinLabel: 'linkedin.com/in/bharanidharan-g-42068925b',
  linkedinUrl: 'https://www.linkedin.com/in/bharanidharan-g-42068925b',
  behanceLabel: 'behance.net/Bharani',
  behanceUrl: 'https://www.behance.net/Bharani',
  portrait: withBase('assets/aistudio/WhatsApp_Image_2026-12-20_at_7.15.54_PM_232e807a.jpeg'),
  resumeUrl: withBase('assets/aistudio/Bharanidharan_G_.pdf_e0a29568.pdf'),
  resumeFilename: 'Bharanidharan G .pdf.pdf',
};

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
] as const;

export const STATS = [
  {
    value: '1.5+',
    label: 'Years of Experience',
    accent: 'blue' as const,
    icon: 'briefcase' as const,
  },
  {
    value: '4+',
    label: 'Projects Completed',
    accent: 'rose' as const,
    icon: 'layers' as const,
  },
  {
    value: '100%',
    label: 'Client Satisfaction',
    accent: 'blue' as const,
    icon: 'award' as const,
  },
  {
    value: 'End-to-End',
    label: 'UI/UX & Dev Solutions',
    accent: 'rose' as const,
    icon: 'code' as const,
  },
];

export const FILTER_TABS: ProjectFilter[] = [
  'All',
  'UI/UX & SaaS',
  'Web & Mobile Apps',
  'Graphic Design',
];

export const PROJECTS: ProjectCaseStudy[] = [
  {
    id: 'focult',
    title: 'Focult',
    subtitle: 'Real-Time Monitoring Dashboard',
    tag: 'Dashboard',
    accent: 'blue',
    categories: ['UI/UX & SaaS'],
    image: withBase('src/assets/images/project_focult_1797774569037.jpg'),
    scope: '~50% Product Scope',
    role: 'UI/UX Designer',
    roleSummary:
      'Owned user flows, wireframes, high-fidelity Figma UI, reusable components, interactive prototypes, and structured developer handoff.',
    timeline: '2025',
    platform: 'Web SaaS Platform',
    tools: ['Figma', 'Reusable Components', 'Prototyping', 'Photoshop', 'Illustrator'],
    overview:
      'A centralized real-time monitoring dashboard built to surface system activity, live status, performance metrics, and critical alerts in one calm, scannable operational workspace.',
    modulesLabel: 'Key Dashboard Components',
    modules: [
      'System Activity Feed',
      'Live Status Indicators',
      'Performance Charts',
      'Alert & Incident Queue',
      'KPI Summary Cards',
      'Structured Data Tables',
      'Multi-Criteria Filters',
      'Clear Sidebar Navigation',
    ],
    challenge:
      'Real-time monitoring dashboards frequently overload operators with dense, competing telemetry and noisy alerts, making it slow to distinguish routine fluctuations from urgent system issues.',
    solution: [
      'Established crisp visual hierarchy pairing top-level KPI summary cards with focused performance trend charts.',
      'Structured dense telemetry into clean cards, tables, and high-contrast status indicators for rapid scanning.',
      'Added targeted filters and simplified navigation so teams isolate affected systems without losing live context.',
      'Built reusable dark-mode Figma components and tokens to keep charts, badges, and tables consistent across modules.',
    ],
    contributionHeading: 'What was your contribution?',
    contributionSummary:
      'I worked as the UI/UX Designer across roughly 50% of the Focult product scope — translating complex monitoring needs into clear user flows, wireframes, high-fidelity dark-mode screens, reusable Figma components, interactive prototypes, and clean Inspect handoff specs.',
    contributions: [
      'Mapped core monitoring flows and designed wireframes for activity, status, and alert workflows.',
      'Created reusable KPI cards, chart styles, severity badges, and responsive data tables in Figma.',
      'Built interactive prototypes for team review and handed off specs with Figma Inspect.',
      'Produced supporting dashboard iconography and brand visuals in Photoshop and Illustrator.',
    ],
    outcomes: [
      'Delivered approximately 50% of core dashboard views, alert panels, and monitoring widgets.',
      'Reduced visual clutter across real-time system views through consistent hierarchy and status cues.',
      'Enabled faster frontend execution via scalable reusable components and clear handoff documentation.',
    ],
    highlights: [
      { label: 'Scope Owned', value: '~50%' },
      { label: 'Primary Tools', value: 'Figma · PS · AI' },
      { label: 'Focus', value: 'Live Monitoring' },
    ],
  },
  {
    id: 'nexlif',
    title: 'Nexlif',
    subtitle: 'Real Estate Discovery Platform',
    tag: 'Web App',
    accent: 'rose',
    categories: ['UI/UX & SaaS', 'Web & Mobile Apps'],
    image: withBase('src/assets/images/project_nexlif_1797774566510.jpg'),
    scope: 'Discovery & Map UX',
    role: 'UI/UX Designer',
    roleSummary:
      'Designed user flows, wireframes, high-fidelity UI screens, interactive Figma prototypes, and developer handoff specifications.',
    timeline: '2025',
    platform: 'Responsive Web App',
    tools: ['Figma', 'User Flows', 'Wireframing', 'Interactive Prototyping', 'Design Systems'],
    overview:
      'A real estate discovery platform crafted to simplify browsing, comparing, and enquiring on properties through clean search, map exploration, and structured listing detail views.',
    modulesLabel: 'Key Screens Designed',
    modules: [
      'Home & Featured Discovery',
      'Property Listings Grid',
      'Search & Smart Filters',
      'Property Detail Page',
      'Interactive Map View',
      'Enquiry & Contact Flow',
    ],
    challenge:
      'Property seekers experience search fatigue bouncing between cluttered listing grids, inconsistent specs, and disconnected maps — struggling to compare location, pricing, and amenities confidently.',
    solution: [
      'Designed scannable listing cards highlighting photography, pricing, location, and essential specs at a glance.',
      'Added intuitive sorting, multi-criteria filtering, and split-screen map browsing to connect price pins directly with listings.',
      'Structured Property Detail pages cleanly around photo galleries, price breakdown, location context, amenities, specs, and clear enquiry CTAs.',
    ],
    contributionHeading: 'What was your contribution?',
    contributionSummary:
      'I led the UI/UX design for Nexlif from user flows and wireframes to high-fidelity web screens and clickable Figma prototypes — focusing on cutting property-search fatigue and streamlining the path from discovery to enquiry.',
    contributions: [
      'Mapped the full property discovery journey across Home, Listings, Filters, Details, Map, and Enquiry.',
      'Crafted scannable property card systems and balanced split-screen map browsing interactions.',
      'Built structured detail page templates covering photos, price, location, amenities, specs, and CTAs.',
      'Delivered interactive Figma prototypes and developer-ready handoff specs.',
    ],
    outcomes: [
      'Eliminated friction between browsing listings and evaluating neighborhood context on the map.',
      'Produced a reusable Figma library of listing cards, filter ribbons, and enquiry components.',
    ],
    highlights: [
      { label: 'Screens', value: '6 Core Flows' },
      { label: 'Core UX', value: 'Map Discovery' },
      { label: 'Deliverables', value: 'UI + Prototypes' },
    ],
  },
  {
    id: 'zmm',
    title: 'ZMM / Telzup',
    subtitle: 'Centralized CRM Platform',
    tag: 'Dashboard',
    accent: 'blue',
    categories: ['UI/UX & SaaS'],
    image: withBase('src/assets/images/project_zmm_1797774567311.jpg'),
    scope: '~55% Platform Scope',
    role: 'UI/UX Designer',
    roleSummary:
      'Led requirements understanding, user flows, wireframes, high-fidelity Figma UI, interactive prototypes, and developer handoff.',
    timeline: '2025 – 2026',
    platform: 'Enterprise Web CRM',
    tools: ['Figma', 'User Flows', 'Wireframing', 'Design Systems', 'Figma Inspect'],
    overview:
      'A centralized CRM platform unifying sales pipelines, buyer and seller management, follow-ups, campaigns, reporting, and communication tools inside one streamlined workspace.',
    modulesLabel: 'Core CRM Modules',
    modules: [
      'Lead Management',
      'Buyer & Seller Management',
      'Follow-up Reminders',
      'SMS & Communication',
      'Reports & Analytics',
      'Campaigns',
      'Meetings & Visits',
      'Notifications',
    ],
    challenge:
      'Managing dense sales, customer, and property data across eight interconnected CRM modules can quickly create clutter, slow navigation, and missed follow-ups for busy teams.',
    solution: [
      'Established clear information hierarchy grouping high-density CRM data into balanced cards, structured tables, and focused pipeline views.',
      'Integrated fast global search, status filters, and consistent navigation across every operational module.',
      'Designed unified communication, reminder, and meeting flows so teams take action directly from lead and buyer/seller profiles.',
    ],
    contributionHeading: 'What did you design?',
    contributionSummary:
      'I designed approximately 55% of the ZMM / Telzup CRM platform — spanning the main executive dashboard, Lead/Buyer/Seller management screens, reports & analytics, campaign workflows, follow-up reminders, meetings & visits, notifications, and SMS/communication flows.',
    contributions: [
      'Executive CRM Dashboard with KPI cards, pipeline health charts, and activity feeds.',
      'Lead Management, Buyer Management, and Seller Management tables, filters, and stage trackers.',
      'Reports, Campaigns, and Meetings & Visits scheduling interfaces.',
      'Follow-up Reminders, Notifications center, and integrated SMS/Communication flows.',
    ],
    outcomes: [
      'Delivered approximately 55% of the centralized CRM UI from requirements through Figma Inspect handoff.',
      'Reduced clutter across dense sales workflows via reusable tables, filter bars, cards, and modals.',
      'Created consistent visual patterns that accelerated multi-module engineering implementation.',
    ],
    highlights: [
      { label: 'Scope Owned', value: '~55%' },
      { label: 'Modules', value: '8 CRM Modules' },
      { label: 'Platform', value: 'SaaS CRM' },
    ],
  },
  {
    id: 'pairbirds',
    title: 'Pairbirds',
    subtitle: 'Dating App',
    tag: 'Mobile App',
    accent: 'rose',
    categories: ['Web & Mobile Apps'],
    image: withBase('src/assets/images/project_pairbirds_1797774566954.jpg'),
    scope: 'End-to-End Mobile UX/UI',
    role: 'UI/UX Designer',
    roleSummary:
      'Owned user flows, wireframes, high-fidelity UI, interactive Figma prototypes, usability testing, and developer handoff.',
    timeline: '2025',
    platform: 'iOS & Android Mobile App',
    tools: ['Figma', 'Interactive Prototyping', 'Usability Testing', 'Illustrator'],
    overview:
      'A mobile-first dating application designed to balance engaging visual discovery with clear, decision-ready profile information and effortless mutual-match conversations.',
    modulesLabel: 'Key App Screens',
    modules: [
      'Onboarding',
      'Profile Creation',
      'Discovery Feed',
      'Swipe & Matching',
      'Profile Details',
      'Messaging & Chat',
      'Notifications',
      'Settings',
    ],
    challenge:
      'Dating apps often push either overly sparse photo cards with too little context or cluttered screens packed with intrusive prompts — making discovery feel tiring and actions ambiguous.',
    solution: [
      'Designed balanced card-based profiles pairing expressive photography with clear, decision-ready bio and interest cues.',
      'Created crisp visual hierarchy and thumb-friendly action controls (Like, Pass, Super Interest) for confident one-handed discovery.',
      'Streamlined mutual-match confirmation directly into clean, low-friction messaging, notifications, and settings flows.',
    ],
    contributionHeading: 'What was your contribution?',
    contributionSummary:
      'I handled the end-to-end UI/UX design for Pairbirds — covering user flows, wireframes, high-fidelity mobile screens, interactive Figma prototypes, iterative testing, and final developer handoff across all 8 core app flows.',
    contributions: [
      'Designed Onboarding and guided Profile Creation steps to minimize drop-off.',
      'Crafted card-based Discovery, Swipe/Matching feedback, and rich Profile Detail sheets.',
      'Built clean Messaging, Notifications, and Settings screens for complete post-match engagement.',
      'Validated key gestures and hierarchy via interactive Figma prototypes and handoff specs.',
    ],
    outcomes: [
      'Delivered an end-to-end interactive mobile prototype spanning onboarding through mutual-match messaging.',
      'Balanced playful visual identity with accessible touch targets and crisp dark-mode contrast.',
    ],
    highlights: [
      { label: 'Screens', value: '8 Core Flows' },
      { label: 'Platform', value: 'iOS & Android' },
      { label: 'Process', value: 'Flow → Test → UI' },
    ],
  },
  {
    id: 'vista',
    title: 'Vista Tours and Travels',
    subtitle: 'Travel Website',
    tag: 'Web App',
    accent: 'blue',
    categories: ['Web & Mobile Apps'],
    image: withBase('src/assets/images/project_vista_live_1797779261879.jpg'),
    scope: 'Figma UI + AI-Assisted Build',
    role: 'UI/UX Designer & Front-End Builder',
    timeline: '2026',
    platform: 'Responsive Web Experience',
    tools: ['Figma', 'React.js', 'Tailwind CSS', 'Claude', 'Lovable'],
    overview:
      'Live travel agency website for Vista Tours and Travels (Trichy, 4.9★ Google rating) featuring a Munnar hero search experience, 9 service lines, 4 Indian destination regions, downloadable PDF brochure, and WhatsApp/Call inquiry flows.',
    challenge:
      'Organizing extensive regional routes (Tamil Nadu, Kerala, Karnataka & North India), group services, ticketing, and rentals into a fast mobile-friendly discovery and inquiry journey.',
    solution: [
      'Designed a full-bleed Munnar hero with an inline 4-field trip search bar (Where to, When, Travellers, Trip type).',
      'Structured 4 scannable regional hubs, 9 service offerings, and an interactive brochure viewer with a 3.7 MB PDF download.',
      'Translated the Figma UI into a live React.js and Tailwind CSS deployment using AI-assisted workflows.',
    ],
    outcomes: [
      'Shipped to production at vista-website.vista-web.workers.dev with Call, WhatsApp, and Plan Your Trip actions.',
      'Paired Gloock editorial serif headings with Figtree body copy for warm storytelling and crisp mobile readability.',
    ],
    highlights: [
      { label: 'Rating', value: '4.9★ Google' },
      { label: 'Build', value: 'React + Tailwind' },
      { label: 'Coverage', value: '4 Regions' },
    ],
  },
  {
    id: 'juicry',
    title: 'JUICRY',
    subtitle: 'Fresh Juice Customisation App',
    tag: 'Mobile App',
    accent: 'rose',
    categories: ['Web & Mobile Apps'],
    image: withBase('assets/aistudio/Project_Card_Container_d3b3e6fd.jpg'),
    scope: '10-Screen Flow · UX/UI + AI Build',
    role: 'Product Designer & Builder',
    timeline: '2026',
    platform: 'Mobile App',
    tools: ['Figma', 'React.js', 'Tailwind CSS', 'Figma AI', 'Photoshop'],
    overview:
      'Fresh cold-pressed juice discovery and customisation tailored for busy office workers, households, and older adults who want control over sweetness, liquid base, and daily nutrition.',
    challenge:
      'Most beverage ordering apps force a trade-off between fast convenience and transparent ingredients, hiding sugar levels and lacking tailored controls for different household dietary needs.',
    solution: [
      'Designed an onboarding-to-loyalty 10-screen UI flow covering Menu & Nutrition, Product Detail, 2-step Blend Builder, Cart/Checkout, Live Tracking, and Profile.',
      'Added explicit sweetness (0% to Natural), liquid base, and functional boost selectors with real-time nutrition totals.',
      'Planned next-phase polish around studio photography, completed secondary cards, and high-contrast allergen/sugar warnings for elderly users.',
    ],
    outcomes: [
      'Delivered an end-to-end 10-screen mobile experience backed by clear personas and real-time scenarios.',
      'Demonstrated seamless handoff between visual branding, mobile UX craft, and modern AI-assisted development.',
    ],
    highlights: [
      { label: 'Flow', value: '10 Screens' },
      { label: 'Stack', value: 'Figma · AI Build' },
      { label: 'Focus', value: 'Dietary Control' },
    ],
  },
];

export const SKILLS_LEFT = [
  'User Research',
  'User Flow Creation',
  'Information Architecture',
  'Wireframing & Prototyping',
  'User Journey Mapping',
  'Usability Testing',
  'Interaction Design',
  'Dashboard UX',
  'Accessibility',
  'Competitor Analysis',
];

export const SKILLS_RIGHT = [
  'Visual Design',
  'Design Systems',
  'Reusable Components',
  'Responsive Design',
  'Data Visualization',
  'Branding & Logo Design',
  'Social Media & Posters',
  'Figma Inspect Handoff',
  'React.js & Tailwind CSS',
  'AI Tools: Claude, Lovable, Figma AI',
];

export const EXPERIENCE = {
  role: 'UX/UI Designer',
  company: 'Emayam Technology Private Limited, Chennai',
  period: 'Feb 2025 – Sep 2026',
  points: [
    'Collaborated with developers and stakeholders to create user-centric web and mobile interfaces.',
    'Designed wireframes, high-fidelity prototypes, and responsive UI systems in Figma for web and mobile applications.',
    'Built reusable UI components and design systems to improve design consistency and streamline developer implementation across multiple products.',
    'Improved usability and visual consistency across CRM, dashboard, e-commerce, delivery, and real estate applications.',
    'Conducted competitor analysis and translated business requirements into intuitive user experiences.',
    'Supported developer handoff using Figma Inspect and design specifications.',
  ],
};

export const EDUCATION = [
  {
    institution: 'IFET College of Engineering',
    degree: 'B.E. Electronics and Communication Engineering',
    period: 'Aug 2020 – May 2024',
    detail: 'Foundation in analytical problem-solving, systems thinking, and technical communication.',
    accent: 'blue' as const,
    icon: 'graduation' as const,
  },
  {
    institution: 'Pumo Technovation, Chennai',
    degree: 'UI/UX Designer Certification Course',
    period: 'Sep 2024 – Jan 2025',
    detail: 'Intensive hands-on training in user research, wireframing, Figma prototyping, and visual design systems.',
    accent: 'rose' as const,
    icon: 'award' as const,
  },
];
