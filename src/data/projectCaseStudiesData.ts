import type { LucideIcon } from 'lucide-react';
import {
  Activity,
  AlertTriangle,
  BarChart3,
  Bell,
  Bookmark,
  Building2,
  CalendarCheck,
  Compass,
  Cpu,
  CreditCard,
  Database,
  Filter,
  Flame,
  Gauge,
  Heart,
  Home,
  LayoutDashboard,
  Mail,
  MapPin,
  Megaphone,
  MessageCircle,
  Phone,
  Search,
  Server,
  Settings,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Terminal,
  TrendingUp,
  UserCheck,
  Users,
} from 'lucide-react';
import type { ProjectBrandId } from '../components/ProjectLogoMark';

export interface DesignSwatch {
  name: string;
  token: string;
  hex: string;
  rgb: string;
  role: string;
  lightText: boolean;
}

export interface TypeScaleRow {
  role: string;
  spec: string;
  tracking: string;
  sample: string;
  weight: number;
  sizeClass: string;
  uppercase?: boolean;
}

export interface IconGroup {
  group: string;
  items: { label: string; Icon: LucideIcon }[];
}

export interface ProjectMockup {
  src: string;
  title: string;
  caption: string;
  badge: string;
}

export type FlowNodeType = 'entry' | 'screen' | 'decision' | 'action' | 'outcome';

export interface FlowTab {
  id: string;
  label: string;
}

export interface FlowStage {
  stage: number;
  title: string;
  subtitle: string;
  accent: string;
}

export interface FlowNode {
  id: string;
  stage: number;
  label: string;
  sublabel: string;
  type: FlowNodeType;
  pathways: string[];
  purpose: string;
  interactions: string[];
  next: string[];
}

export interface ProductCaseStudySpec {
  id: ProjectBrandId;
  accent: string;
  secondaryAccent: string;
  fontName: string;
  fontFamily: string;
  fontSubtitle: string;
  fontNote: string;
  typeScale: TypeScaleRow[];
  brandPalette: DesignSwatch[];
  uiPalette: DesignSwatch[];
  contrastPairs: { fg: string; bg: string; label: string; ratio: string; grade: string }[];
  iconSpecNote: string;
  iconGroups: IconGroup[];
  logo: {
    wordmark: string;
    tagline: string;
    iconBg: string;
    clearSpace: string;
    minDigital: string;
    minPrint: string;
    construction: string;
    dos: string[];
    donts: string[];
  };
  mockups: ProjectMockup[];
  userFlow: {
    subtitle: string;
    tabs: FlowTab[];
    stages: FlowStage[];
    nodes: FlowNode[];
    defaultNodeId: string;
  };
}

export const PRODUCT_CASE_STUDIES: Record<ProjectBrandId, ProductCaseStudySpec> = {
  focult: {
    id: 'focult',
    accent: '#00A3FE',
    secondaryAccent: '#10B981',
    fontName: 'Inter',
    fontFamily: "'Inter', sans-serif",
    fontSubtitle: 'Primary UI Sans · Weights 400 / 500 / 600 / 700 / 800',
    fontNote:
      'Chosen for optical legibility at compact table densities, crisp tabular numerals in live telemetry cards, and zero eye fatigue during long dark-mode ops shifts.',
    typeScale: [
      { role: 'Hero KPI Metric', spec: '40px / 2.5rem · 800 ExtraBold · Tabular', tracking: '-0.02em', sample: '99.98% UPTIME', weight: 800, sizeClass: 'text-2xl sm:text-3xl', uppercase: true },
      { role: 'Page Header (H1)', spec: '28px / 1.75rem · 700 Bold · LH 1.2', tracking: '-0.015em', sample: 'System Activity Overview', weight: 700, sizeClass: 'text-xl sm:text-2xl' },
      { role: 'Panel Title (H2)', spec: '18px / 1.125rem · 600 SemiBold · LH 1.3', tracking: '0em', sample: 'Global Traffic & Latency', weight: 600, sizeClass: 'text-lg' },
      { role: 'Card Subtitle', spec: '14px / 0.875rem · 500 Medium · LH 1.4', tracking: '0em', sample: 'Cluster DB-CLUS-02 · 14ms avg', weight: 500, sizeClass: 'text-sm text-[#D4D4D8]' },
      { role: 'Table / Body Copy', spec: '13px / 0.8125rem · 400 Regular · LH 1.5', tracking: '0em', sample: 'CPU utilization steady across 12 active nodes.', weight: 400, sizeClass: 'text-[13px] text-[#A1A1AA]' },
      { role: 'Alert Badge Label', spec: '11px / 0.6875rem · 700 Bold · LH 1.2', tracking: '0.08em', sample: 'CRITICAL · DISK HIGH', weight: 700, sizeClass: 'text-[11px]', uppercase: true },
    ],
    brandPalette: [
      { name: 'Telemetry Cyan', token: 'brand.primary', hex: '#00A3FE', rgb: '0, 163, 254', role: 'Primary graph series, active nav & focal highlights', lightText: false },
      { name: 'Signal Emerald', token: 'brand.healthy', hex: '#10B981', rgb: '16, 185, 129', role: 'Healthy nodes, operational status & uptime KPIs', lightText: false },
      { name: 'Ops Obsidian', token: 'brand.surface', hex: '#0B1220', rgb: '11, 18, 32', role: 'Elevated widget cards, sidebar rail & panels', lightText: true },
      { name: 'Crisp Ice', token: 'brand.text', hex: '#F1F5F9', rgb: '241, 245, 249', role: 'Primary metrics, headings & table row identifiers', lightText: false },
    ],
    uiPalette: [
      { name: 'Deep Void', token: 'ui.canvas', hex: '#05080F', rgb: '5, 8, 15', role: 'Root dashboard canvas background', lightText: true },
      { name: 'Slate Stroke', token: 'ui.border', hex: '#1E293B', rgb: '30, 41, 59', role: 'Card borders, gridlines & row dividers', lightText: true },
      { name: 'Warn Amber', token: 'status.warn', hex: '#F59E0B', rgb: '245, 158, 11', role: 'Warning thresholds & elevated latency cues', lightText: false },
      { name: 'Critical Red', token: 'status.error', hex: '#EF4444', rgb: '239, 68, 68', role: 'Service incidents & outage alerts', lightText: true },
    ],
    contrastPairs: [
      { fg: '#F1F5F9', bg: '#0B1220', label: 'Ice on Obsidian', ratio: '16.5 : 1', grade: 'AAA' },
      { fg: '#00A3FE', bg: '#05080F', label: 'Cyan on Void', ratio: '7.6 : 1', grade: 'AAA' },
      { fg: '#10B981', bg: '#05080F', label: 'Emerald on Void', ratio: '8.2 : 1', grade: 'AAA' },
      { fg: '#05080F', bg: '#F59E0B', label: 'Dark on Amber', ratio: '10.4 : 1', grade: 'AAA' },
    ],
    iconSpecNote:
      'Sharp 20px–24px monoline icons built on a 24px optical grid (1.75px stroke). Severity icons pair distinct silhouettes with status color so color-blind operators recognize alerts instantly.',
    iconGroups: [
      {
        group: 'Monitoring & Live',
        items: [
          { label: 'Activity', Icon: Activity },
          { label: 'Gauge', Icon: Gauge },
          { label: 'CPU', Icon: Cpu },
          { label: 'Server', Icon: Server },
        ],
      },
      {
        group: 'Alerts & Logs',
        items: [
          { label: 'Incident', Icon: AlertTriangle },
          { label: 'Terminal', Icon: Terminal },
          { label: 'Alerts', Icon: Bell },
          { label: 'Health', Icon: ShieldCheck },
        ],
      },
      {
        group: 'Data & Storage',
        items: [
          { label: 'Database', Icon: Database },
          { label: 'Trends', Icon: TrendingUp },
          { label: 'Charts', Icon: BarChart3 },
          { label: 'Dashboard', Icon: LayoutDashboard },
        ],
      },
      {
        group: 'Controls',
        items: [
          { label: 'Search', Icon: Search },
          { label: 'Filter', Icon: Filter },
          { label: 'Tune', Icon: SlidersHorizontal },
          { label: 'Settings', Icon: Settings },
        ],
      },
    ],
    logo: {
      wordmark: 'FOCULT',
      tagline: 'Real-Time Infrastructure Monitoring',
      iconBg: '#0B1220',
      clearSpace: '1× stroke square height (X)',
      minDigital: '24px mark · 92px lockup',
      minPrint: '10mm mark · 32mm lockup',
      construction:
        'A precision rounded monitor frame housing a continuous heartbeat telemetry line — uniting focus ("Foc-") with live pulse tracking.',
      dos: [
        'Display cyan/emerald dual-tone mark on dark obsidian dashboards.',
        'Use monochrome white mark over dark hero banners or reports.',
        'Maintain clear margin around the outer rounded square frame.',
      ],
      donts: [
        'Never distort the telemetry pulse wave inside the frame.',
        'Avoid placing glowing cyan edges on bright white prints.',
        'Do not swap emerald pulse tones for red outside error states.',
      ],
    },
    mockups: [
      {
        src: '/src/assets/images/focult_dashboard_mockup_1797836571446.jpg',
        title: 'Multi-Panel Monitoring Workspace',
        caption: 'Live system overview combining server node matrix, traffic area charts, latency sparklines, and severity alert logs.',
        badge: 'Primary UI Mockup',
      },
      {
        src: '/src/assets/images/project_focult_1797774569037.jpg',
        title: 'Executive Status Card System',
        caption: 'High-contrast KPI tiles, dark-mode data hierarchy, and consistent component spacing designed in Figma.',
        badge: 'Design System View',
      },
    ],
    userFlow: {
      subtitle: 'Operator workflow spanning login, live telemetry triage, alert escalation, and incident resolution.',
      tabs: [
        { id: 'all', label: 'All Pathways' },
        { id: 'triage', label: 'Live Triage' },
        { id: 'alerts', label: 'Alert Resolution' },
        { id: 'reports', label: 'Analytics & Config' },
      ],
      stages: [
        { stage: 1, title: '01 · Entry & Scope', subtitle: 'Workspace authentication', accent: '#00A3FE' },
        { stage: 2, title: '02 · Command Center', subtitle: 'Primary sidebar modules', accent: '#10B981' },
        { stage: 3, title: '03 · Triage & Decision', subtitle: 'Diagnostic pathways', accent: '#F59E0B' },
        { stage: 4, title: '04 · Resolution & Logs', subtitle: 'Post-incident loop', accent: '#22C55E' },
      ],
      defaultNodeId: 'overview',
      nodes: [
        {
          id: 'sso',
          stage: 1,
          label: 'SSO / Login',
          sublabel: 'Role-based workspace',
          type: 'entry',
          pathways: ['triage', 'alerts', 'reports'],
          purpose: 'Authenticates SREs, engineers, and viewers into scoped cluster environments.',
          interactions: ['Select organization', 'Enable live refresh token'],
          next: ['overview'],
        },
        {
          id: 'cluster-pick',
          stage: 1,
          label: 'Environment Filter',
          sublabel: 'Prod · Staging · Region',
          type: 'screen',
          pathways: ['triage', 'reports'],
          purpose: 'Scopes every dashboard widget to a specific production cluster or region.',
          interactions: ['Toggle prod vs staging', 'Set 15m / 1h / 24h range'],
          next: ['overview'],
        },
        {
          id: 'overview',
          stage: 2,
          label: 'System Overview',
          sublabel: 'KPIs & live pulse',
          type: 'screen',
          pathways: ['triage', 'alerts', 'reports'],
          purpose: 'Central landing screen pairing uptime %, active sessions, CPU, and traffic trends.',
          interactions: ['Inspect live anomaly spike', 'Click active alert counter'],
          next: ['node-matrix', 'alert-queue', 'metrics-hub'],
        },
        {
          id: 'node-matrix',
          stage: 2,
          label: 'Node Matrix',
          sublabel: 'Server health grid',
          type: 'screen',
          pathways: ['triage'],
          purpose: 'Color-coded server tile grid highlighting healthy, warning, and offline hosts.',
          interactions: ['Hover host tooltip', 'Open single-node detail drawer'],
          next: ['severity-gate'],
        },
        {
          id: 'alert-queue',
          stage: 2,
          label: 'Alert Queue',
          sublabel: 'Live incident feed',
          type: 'screen',
          pathways: ['alerts'],
          purpose: 'Prioritized incident list sorted by severity (Critical, Warning, Info) and timestamp.',
          interactions: ['Filter by severity', 'Mute duplicate noise'],
          next: ['severity-gate'],
        },
        {
          id: 'metrics-hub',
          stage: 2,
          label: 'Metrics & Reports',
          sublabel: 'Historical SLA charts',
          type: 'screen',
          pathways: ['reports'],
          purpose: 'Long-range performance comparison and downloadable compliance uptime exports.',
          interactions: ['Compare week-over-week', 'Export CSV / PDF report'],
          next: ['rule-config'],
        },
        {
          id: 'severity-gate',
          stage: 3,
          label: 'Critical Incident?',
          sublabel: 'Severity decision gate',
          type: 'decision',
          pathways: ['triage', 'alerts'],
          purpose: 'Routes critical outages to immediate runbooks while warnings log to triage.',
          interactions: ['Critical → Acknowledge & Escalate', 'Warning → Assign Review'],
          next: ['ack-action'],
        },
        {
          id: 'ack-action',
          stage: 3,
          label: 'Acknowledge & Trace',
          sublabel: 'Logs · Owner · Slack',
          type: 'action',
          pathways: ['alerts'],
          purpose: 'Assigns incident ownership, surfaces tail logs, and posts live status updates.',
          interactions: ['Assign on-call engineer', 'Inspect raw error stack'],
          next: ['resolved'],
        },
        {
          id: 'rule-config',
          stage: 3,
          label: 'Threshold Tuning',
          sublabel: 'CPU · Memory · Latency',
          type: 'action',
          pathways: ['reports'],
          purpose: 'Adjusts alert triggers to minimize false-positive operator fatigue.',
          interactions: ['Update threshold slider', 'Preview past 7d matches'],
          next: ['audit-saved'],
        },
        {
          id: 'resolved',
          stage: 4,
          label: 'Incident Resolved',
          sublabel: 'Status green · MTTR logged',
          type: 'outcome',
          pathways: ['triage', 'alerts'],
          purpose: 'Closes incident ticket, logs mean-time-to-resolve, and appends post-mortem notes.',
          interactions: ['View MTTR summary', 'Return to System Overview'],
          next: ['overview'],
        },
        {
          id: 'audit-saved',
          stage: 4,
          label: 'SLA Report & Audit',
          sublabel: 'Rules synced across team',
          type: 'outcome',
          pathways: ['reports'],
          purpose: 'Confirms tuned monitoring policy and stores historical SLA snapshot.',
          interactions: ['Share report link', 'Schedule weekly digest'],
          next: ['overview'],
        },
      ],
    },
  },

  nexlif: {
    id: 'nexlif',
    accent: '#F43F5E',
    secondaryAccent: '#F59E0B',
    fontName: 'Plus Jakarta Sans',
    fontFamily: "'Plus Jakarta Sans', sans-serif",
    fontSubtitle: 'Geometric Display & UI · Weights 400 / 500 / 600 / 700 / 800',
    fontNote:
      'Balances warm architectural hospitality with crisp numeric clarity on property pricing, square footage, bedroom specs, and interactive map pins.',
    typeScale: [
      { role: 'Hero Headline', spec: '44px / 2.75rem · 800 ExtraBold · LH 1.1', tracking: '-0.025em', sample: 'The Modern Home Awaits', weight: 800, sizeClass: 'text-2xl sm:text-3xl' },
      { role: 'Property Price', spec: '28px / 1.75rem · 700 Bold · Tabular', tracking: '-0.015em', sample: '$1,250,000', weight: 700, sizeClass: 'text-xl sm:text-2xl' },
      { role: 'Section Title (H2)', spec: '20px / 1.25rem · 700 Bold · LH 1.3', tracking: '-0.01em', sample: 'Featured Neighborhood Listings', weight: 700, sizeClass: 'text-lg' },
      { role: 'Card Title (H3)', spec: '15px / 0.9375rem · 600 SemiBold · LH 1.35', tracking: '0em', sample: 'The Glass House · Sonoma, CA', weight: 600, sizeClass: 'text-[15px]' },
      { role: 'Body Description', spec: '14px / 0.875rem · 400 Regular · LH 1.6', tracking: '0em', sample: '4 beds · 4.5 baths · 4,850 sq ft with twilight terrace.', weight: 400, sizeClass: 'text-sm text-[#D4D4D8]' },
      { role: 'Map Pin / Filter Tag', spec: '11px / 0.6875rem · 700 Bold · LH 1.1', tracking: '0.04em', sample: '$875K · OPEN HOUSE', weight: 700, sizeClass: 'text-[11px]', uppercase: true },
    ],
    brandPalette: [
      { name: 'Coral Key', token: 'brand.primary', hex: '#F43F5E', rgb: '244, 63, 94', role: 'Active map pins, Request Tour CTAs & saved hearts', lightText: true },
      { name: 'Warm Brass', token: 'brand.accent', hex: '#F59E0B', rgb: '245, 158, 11', role: 'Verified badges, featured homes & star ratings', lightText: false },
      { name: 'Evening Slate', token: 'brand.surface', hex: '#0F172A', rgb: '15, 23, 42', role: 'Split-screen drawer, cards & sticky search header', lightText: true },
      { name: 'Gallery White', token: 'brand.light', hex: '#F8FAFC', rgb: '248, 250, 252', role: 'Headlines, pricing figures & primary property info', lightText: false },
    ],
    uiPalette: [
      { name: 'Night Sky', token: 'ui.canvas', hex: '#0B101A', rgb: '11, 16, 26', role: 'Root web app dark backdrop', lightText: true },
      { name: 'Divider Slate', token: 'ui.border', hex: '#1E293B', rgb: '30, 41, 59', role: 'Filter borders, floor-plan frames & cards', lightText: true },
      { name: 'Verified Sage', token: 'status.verified', hex: '#10B981', rgb: '16, 185, 129', role: 'Verified ownership & available tour slots', lightText: false },
      { name: 'Muted Stone', token: 'ui.muted', hex: '#94A3B8', rgb: '148, 163, 184', role: 'Neighborhood metadata, distances & specs', lightText: false },
    ],
    contrastPairs: [
      { fg: '#F8FAFC', bg: '#0F172A', label: 'White on Slate', ratio: '17.1 : 1', grade: 'AAA' },
      { fg: '#FFFFFF', bg: '#F43F5E', label: 'White on Coral', ratio: '4.6 : 1', grade: 'AA' },
      { fg: '#F59E0B', bg: '#0B101A', label: 'Brass on Night', ratio: '9.8 : 1', grade: 'AAA' },
      { fg: '#94A3B8', bg: '#0F172A', label: 'Stone on Slate', ratio: '6.3 : 1', grade: 'AA+' },
    ],
    iconSpecNote:
      'Clean architectural 24px outline icons (1.75px stroke) pairing clear silhouette shapes for property specs, map landmarks, amenities, and tour scheduling.',
    iconGroups: [
      {
        group: 'Discovery & Map',
        items: [
          { label: 'Home', Icon: Home },
          { label: 'Map Pin', Icon: MapPin },
          { label: 'Compass', Icon: Compass },
          { label: 'Search', Icon: Search },
        ],
      },
      {
        group: 'Filters & Sorting',
        items: [
          { label: 'Filters', Icon: Filter },
          { label: 'Sliders', Icon: SlidersHorizontal },
          { label: 'Property', Icon: Building2 },
          { label: 'Featured', Icon: Sparkles },
        ],
      },
      {
        group: 'Saving & Alerts',
        items: [
          { label: 'Favorite', Icon: Heart },
          { label: 'Bookmark', Icon: Bookmark },
          { label: 'Alerts', Icon: Bell },
          { label: 'Verified', Icon: ShieldCheck },
        ],
      },
      {
        group: 'Agent & Inquiry',
        items: [
          { label: 'Schedule', Icon: CalendarCheck },
          { label: 'Chat', Icon: MessageCircle },
          { label: 'Call', Icon: Phone },
          { label: 'Email', Icon: Mail },
        ],
      },
    ],
    logo: {
      wordmark: 'NEXLIF',
      tagline: 'Modern Real Estate Discovery',
      iconBg: '#0F172A',
      clearSpace: '1× roofline height (X)',
      minDigital: '24px mark · 96px lockup',
      minPrint: '12mm mark · 36mm lockup',
      construction:
        'A minimal gabled residence silhouette enclosing a bold monogram “N” — bridging shelter, architecture, and frictionless home search.',
      dos: [
        'Pair coral roofline with warm brass “N” on dark slate surfaces.',
        'Use monochrome white mark over full-bleed architectural twilight photography.',
        'Reserve generous negative space around listing cards and headers.',
      ],
      donts: [
        'Never stretch the roofline angle or clip the bottom corners.',
        'Avoid unapproved neon shadows or clashing green gradients.',
        'Do not place small low-contrast text directly over bright interiors.',
      ],
    },
    mockups: [
      {
        src: '/src/assets/images/nexlif_discovery_mockup_1797836571372.jpg',
        title: 'Split-Screen Map & Listings Experience',
        caption: 'Synchronized property grid and interactive map with glowing coral price pins, smart filters, and instant saved bookmarks.',
        badge: 'Web Discovery UI',
      },
      {
        src: '/src/assets/images/nexlif_tablet_detail_1797836575023.jpg',
        title: 'Property Detail & Floor Plan View',
        caption: 'Editorial tablet view uniting twilight hero photography, interactive floor plan, amenity icons, and prominent Request Showing CTA.',
        badge: 'Detail Screen Mockup',
      },
    ],
    userFlow: {
      subtitle: 'Property seeker pathway from initial search and smart filtering through map comparison and booking a showing.',
      tabs: [
        { id: 'all', label: 'All Pathways' },
        { id: 'discover', label: 'Map Discovery' },
        { id: 'detail', label: 'Listing Evaluation' },
        { id: 'enquiry', label: 'Tour Booking' },
      ],
      stages: [
        { stage: 1, title: '01 · Search Entry', subtitle: 'Location & intent', accent: '#F43F5E' },
        { stage: 2, title: '02 · Browse & Map', subtitle: 'Synchronized exploration', accent: '#F59E0B' },
        { stage: 3, title: '03 · Detail & Decide', subtitle: 'Specs & shortlist', accent: '#00A3FE' },
        { stage: 4, title: '04 · Inquiry & Tour', subtitle: 'Lead conversion', accent: '#10B981' },
      ],
      defaultNodeId: 'split-map',
      nodes: [
        {
          id: 'home-search',
          stage: 1,
          label: 'Home & Quick Search',
          sublabel: 'City · Buy/Rent · Budget',
          type: 'entry',
          pathways: ['discover', 'detail', 'enquiry'],
          purpose: 'Immediate search entry surfacing featured homes and popular neighborhoods.',
          interactions: ['Type city or ZIP', 'Choose Buy / Rent toggle'],
          next: ['smart-filters'],
        },
        {
          id: 'smart-filters',
          stage: 1,
          label: 'Smart Filters',
          sublabel: 'Beds · Price · Amenities',
          type: 'screen',
          pathways: ['discover'],
          purpose: 'Refines search results dynamically without jarring full-page reloads.',
          interactions: ['Adjust price slider', 'Pick property type & parking'],
          next: ['split-map'],
        },
        {
          id: 'split-map',
          stage: 2,
          label: 'Split-Screen Map',
          sublabel: 'Cards + coral price pins',
          type: 'screen',
          pathways: ['discover', 'detail'],
          purpose: 'Connects listing cards directly with neighborhood price pins as users pan.',
          interactions: ['Hover card to glow pin', 'Zoom area to refresh results'],
          next: ['detail-page', 'save-shortlist'],
        },
        {
          id: 'save-shortlist',
          stage: 2,
          label: 'Saved Shortlist',
          sublabel: 'Compare favorites',
          type: 'screen',
          pathways: ['discover', 'detail'],
          purpose: 'Stores shortlisted homes side-by-side for household review and price tracking.',
          interactions: ['Toggle favorite heart', 'Enable price-drop alert'],
          next: ['detail-page'],
        },
        {
          id: 'detail-page',
          stage: 3,
          label: 'Property Detail',
          sublabel: 'Photos · Specs · Plan',
          type: 'screen',
          pathways: ['detail', 'enquiry'],
          purpose: 'Structured gallery, floor plan card, neighborhood insights, and key specs.',
          interactions: ['Browse photo carousel', 'Expand floor plan view'],
          next: ['tour-gate'],
        },
        {
          id: 'tour-gate',
          stage: 3,
          label: 'Ready to Visit?',
          sublabel: 'Tour vs. agent message',
          type: 'decision',
          pathways: ['detail', 'enquiry'],
          purpose: 'Branches confident buyers to calendar booking and curious users to quick Q&A.',
          interactions: ['Book Tour → Slot Picker', 'Ask Question → Quick Enquiry'],
          next: ['enquiry-form'],
        },
        {
          id: 'enquiry-form',
          stage: 3,
          label: 'Enquiry & Slot Picker',
          sublabel: 'In-person or virtual',
          type: 'action',
          pathways: ['enquiry'],
          purpose: 'Lightweight form capturing preferred date, visit mode, and contact number.',
          interactions: ['Pick morning / evening slot', 'Confirm contact info'],
          next: ['tour-confirmed'],
        },
        {
          id: 'tour-confirmed',
          stage: 4,
          label: 'Tour Confirmed',
          sublabel: 'Agent match & reminder',
          type: 'outcome',
          pathways: ['enquiry'],
          purpose: 'Shares assigned agent contact card, calendar invite, and driving directions.',
          interactions: ['Add to calendar', 'Open WhatsApp / Call agent'],
          next: ['split-map'],
        },
      ],
    },
  },

  zmm: {
    id: 'zmm',
    accent: '#3B82F6',
    secondaryAccent: '#8B5CF6',
    fontName: 'DM Sans',
    fontFamily: "'DM Sans', sans-serif",
    fontSubtitle: 'Enterprise Product Sans · Weights 400 / 500 / 700 / 800',
    fontNote:
      'Pairs authoritative executive headings with calm, compact legibility across dense multi-column CRM tables, pipeline Kanban boards, and mobile reminders.',
    typeScale: [
      { role: 'Revenue KPI', spec: '36px / 2.25rem · 800 ExtraBold · Tabular', tracking: '-0.02em', sample: '$1,742,800', weight: 800, sizeClass: 'text-2xl sm:text-3xl' },
      { role: 'Module Header (H1)', spec: '26px / 1.625rem · 700 Bold · LH 1.2', tracking: '-0.015em', sample: 'Executive CRM Dashboard', weight: 700, sizeClass: 'text-xl sm:text-2xl' },
      { role: 'Pipeline Column', spec: '14px / 0.875rem · 700 Bold · Uppercase', tracking: '0.06em', sample: 'QUALIFIED LEADS (24)', weight: 700, sizeClass: 'text-sm', uppercase: true },
      { role: 'Table Record', spec: '13px / 0.8125rem · 500 Medium · LH 1.4', tracking: '0em', sample: 'Acme Corp · High Priority · $65K', weight: 500, sizeClass: 'text-[13px] text-[#E4E4E7]' },
      { role: 'Activity Copy', spec: '13px / 0.8125rem · 400 Regular · LH 1.55', tracking: '0em', sample: 'Follow-up scheduled with buyer lead at 2:00 PM.', weight: 400, sizeClass: 'text-[13px] text-[#A1A1AA]' },
      { role: 'Stage Chip', spec: '10px / 0.625rem · 700 Bold · LH 1.1', tracking: '0.08em', sample: 'ENGAGED · NEGOTIATION', weight: 700, sizeClass: 'text-[10px]', uppercase: true },
    ],
    brandPalette: [
      { name: 'Electric Sapphire', token: 'brand.primary', hex: '#3B82F6', rgb: '59, 130, 246', role: 'Primary buttons, active tabs & pipeline revenue line', lightText: true },
      { name: 'Royal Indigo', token: 'brand.secondary', hex: '#8B5CF6', rgb: '139, 92, 246', role: 'Forecast trends, secondary series & campaign cues', lightText: true },
      { name: 'Midnight Panel', token: 'brand.surface', hex: '#0F172A', rgb: '15, 23, 42', role: 'Kanban columns, analytics cards & table headers', lightText: true },
      { name: 'Cloud White', token: 'brand.light', hex: '#F8FAFC', rgb: '248, 250, 252', role: 'Executive KPIs, headings & primary cell labels', lightText: false },
    ],
    uiPalette: [
      { name: 'Deep Navy', token: 'ui.canvas', hex: '#080C16', rgb: '8, 12, 22', role: 'Root enterprise workspace backdrop', lightText: true },
      { name: 'Graphite Line', token: 'ui.border', hex: '#1E293B', rgb: '30, 41, 59', role: 'Data table borders & sidebar dividers', lightText: true },
      { name: 'Closed Won', token: 'status.won', hex: '#10B981', rgb: '16, 185, 129', role: 'Positive YoY delta & closed-won deal stage', lightText: false },
      { name: 'Follow-Up Amber', token: 'status.pending', hex: '#F59E0B', rgb: '245, 158, 11', role: 'Pending reminder & overdue call badge', lightText: false },
    ],
    contrastPairs: [
      { fg: '#F8FAFC', bg: '#0F172A', label: 'White on Panel', ratio: '17.1 : 1', grade: 'AAA' },
      { fg: '#FFFFFF', bg: '#3B82F6', label: 'White on Sapphire', ratio: '4.5 : 1', grade: 'AA' },
      { fg: '#A78BFA', bg: '#080C16', label: 'Indigo on Navy', ratio: '7.1 : 1', grade: 'AAA' },
      { fg: '#10B981', bg: '#0F172A', label: 'Won on Panel', ratio: '7.4 : 1', grade: 'AAA' },
    ],
    iconSpecNote:
      'Uniform 20px enterprise line icons designed for compact navigation rails, Kanban drag handles, CRM communication channels, and status pills.',
    iconGroups: [
      {
        group: 'Sales & Pipeline',
        items: [
          { label: 'Dashboard', Icon: LayoutDashboard },
          { label: 'Leads', Icon: Users },
          { label: 'Verified', Icon: UserCheck },
          { label: 'Revenue', Icon: TrendingUp },
        ],
      },
      {
        group: 'Communication',
        items: [
          { label: 'SMS / Chat', Icon: MessageCircle },
          { label: 'Call', Icon: Phone },
          { label: 'Email', Icon: Mail },
          { label: 'Campaign', Icon: Megaphone },
        ],
      },
      {
        group: 'Schedule & Ops',
        items: [
          { label: 'Meetings', Icon: CalendarCheck },
          { label: 'Reminders', Icon: Bell },
          { label: 'Billing', Icon: CreditCard },
          { label: 'Analytics', Icon: BarChart3 },
        ],
      },
      {
        group: 'Workspace',
        items: [
          { label: 'Search', Icon: Search },
          { label: 'Filter', Icon: Filter },
          { label: 'Records', Icon: Database },
          { label: 'Settings', Icon: Settings },
        ],
      },
    ],
    logo: {
      wordmark: 'ZMM · TELZUP',
      tagline: 'Centralized Sales & CRM Platform',
      iconBg: '#0F172A',
      clearSpace: '1× node diameter (X)',
      minDigital: '24px mark · 110px lockup',
      minPrint: '12mm mark · 38mm lockup',
      construction:
        'An interconnected “Z” pipeline path anchored by three glowing data nodes — symbolizing unified leads, buyers, and sellers in one CRM.',
      dos: [
        'Use sapphire-to-indigo node mark across web sidebar and mobile icons.',
        'Lock horizontal wordmark next to the mark in headers and pitch decks.',
        'Ensure crisp legibility against deep navy enterprise themes.',
      ],
      donts: [
        'Never separate the three pipeline nodes from the diagonal stroke.',
        'Avoid harsh neon pink overlays on formal enterprise exports.',
        'Do not crowd table headers with full-width oversized marks.',
      ],
    },
    mockups: [
      {
        src: '/src/assets/images/zmm_crm_mockup_1797836572378.jpg',
        title: 'Sales Pipeline, Executive Dashboard & Lead Table',
        caption: 'Centralized multi-screen CRM layout combining Kanban deal stages, dual-series revenue trend charts, and filterable lead rows.',
        badge: 'Enterprise Suite',
      },
      {
        src: '/src/assets/images/zmm_workflow_devices_1797836575056.jpg',
        title: 'Cross-Device Meetings & Notifications',
        caption: 'Responsive desktop and mobile companion views syncing incoming lead alerts, calendar demos, and activity progress rings.',
        badge: 'Desktop + Mobile',
      },
    ],
    userFlow: {
      subtitle: 'End-to-end CRM operations spanning lead capture, buyer/seller tracking, outreach, meetings, and executive reporting.',
      tabs: [
        { id: 'all', label: 'All Pathways' },
        { id: 'leads', label: 'Lead Pipeline' },
        { id: 'outreach', label: 'Outreach & Meetings' },
        { id: 'analytics', label: 'Reports & Campaigns' },
      ],
      stages: [
        { stage: 1, title: '01 · Capture & Entry', subtitle: 'Inbound & team access', accent: '#3B82F6' },
        { stage: 2, title: '02 · Core CRM Modules', subtitle: '8 interconnected views', accent: '#8B5CF6' },
        { stage: 3, title: '03 · Qualify & Engage', subtitle: 'Follow-ups & stages', accent: '#F59E0B' },
        { stage: 4, title: '04 · Close & Report', subtitle: 'KPI feedback loop', accent: '#10B981' },
      ],
      defaultNodeId: 'crm-dashboard',
      nodes: [
        {
          id: 'lead-capture',
          stage: 1,
          label: 'Lead Capture',
          sublabel: 'Web · SMS · Manual',
          type: 'entry',
          pathways: ['leads', 'outreach'],
          purpose: 'Unifies incoming buyer/seller enquiries from campaigns, calls, and imports.',
          interactions: ['Auto-tag source campaign', 'Detect duplicate phone/email'],
          next: ['crm-dashboard'],
        },
        {
          id: 'crm-dashboard',
          stage: 2,
          label: 'Executive Dashboard',
          sublabel: 'KPIs & quick search',
          type: 'screen',
          pathways: ['leads', 'outreach', 'analytics'],
          purpose: 'Overview of pipeline value, conversion %, daily follow-ups, and team velocity.',
          interactions: ['Filter by date or owner', 'Jump straight to overdue tasks'],
          next: ['lead-table', 'comm-hub', 'reports-view'],
        },
        {
          id: 'lead-table',
          stage: 2,
          label: 'Leads · Buyers · Sellers',
          sublabel: 'Kanban & structured table',
          type: 'screen',
          pathways: ['leads'],
          purpose: 'Dedicated management tables and stage trackers for all active accounts.',
          interactions: ['Drag card across stages', 'Bulk assign sales owners'],
          next: ['qualify-gate'],
        },
        {
          id: 'comm-hub',
          stage: 2,
          label: 'SMS · Calls · Visits',
          sublabel: 'Unified outreach log',
          type: 'screen',
          pathways: ['outreach'],
          purpose: 'Triggers direct SMS, call notes, and site visit scheduling from one record.',
          interactions: ['Send template SMS', 'Book client meeting slot'],
          next: ['followup-action'],
        },
        {
          id: 'reports-view',
          stage: 2,
          label: 'Campaigns & Reports',
          sublabel: 'Conversion analytics',
          type: 'screen',
          pathways: ['analytics'],
          purpose: 'Compares campaign ROI, agent win rates, and monthly pipeline forecasts.',
          interactions: ['Slice by region/owner', 'Export executive report'],
          next: ['kpi-sync'],
        },
        {
          id: 'qualify-gate',
          stage: 3,
          label: 'Lead Qualified?',
          sublabel: 'Stage decision check',
          type: 'decision',
          pathways: ['leads'],
          purpose: 'Determines whether a prospect moves into proposal/visit or nurture drip.',
          interactions: ['Qualified → Proposal Stage', 'Cold → Automated Nurture'],
          next: ['followup-action', 'deal-won'],
        },
        {
          id: 'followup-action',
          stage: 3,
          label: 'Schedule Follow-Up',
          sublabel: 'Reminder & push alert',
          type: 'action',
          pathways: ['leads', 'outreach'],
          purpose: 'Creates timed alerts synced across desktop and mobile companion apps.',
          interactions: ['Set due date & owner', 'Attach visit location notes'],
          next: ['deal-won'],
        },
        {
          id: 'deal-won',
          stage: 4,
          label: 'Deal Closed / Won',
          sublabel: 'Account archive & sync',
          type: 'outcome',
          pathways: ['leads', 'outreach'],
          purpose: 'Updates revenue KPIs immediately and triggers onboarding handoff alerts.',
          interactions: ['Update monthly revenue', 'Notify ops & billing'],
          next: ['crm-dashboard'],
        },
        {
          id: 'kpi-sync',
          stage: 4,
          label: 'Executive Summary',
          sublabel: 'Automated team digest',
          type: 'outcome',
          pathways: ['analytics'],
          purpose: 'Delivers clear weekly conversion insights back to leadership stakeholders.',
          interactions: ['Share snapshot PDF', 'Tune active campaign spend'],
          next: ['crm-dashboard'],
        },
      ],
    },
  },

  pairbirds: {
    id: 'pairbirds',
    accent: '#FC1D95',
    secondaryAccent: '#FB7185',
    fontName: 'Plus Jakarta Sans',
    fontFamily: "'Plus Jakarta Sans', sans-serif",
    fontSubtitle: 'Expressive Rounded Sans · Weights 400 / 500 / 600 / 700 / 800',
    fontNote:
      'Friendly, expressive letterforms designed for playful mobile discovery cards, legible chat bubbles, and high-contrast evening dark mode.',
    typeScale: [
      { role: 'Match Celebration', spec: '32px / 2rem · 800 ExtraBold · LH 1.1', tracking: '-0.02em', sample: 'It’s a Mutual Match!', weight: 800, sizeClass: 'text-2xl sm:text-3xl' },
      { role: 'Profile Name & Age', spec: '26px / 1.625rem · 700 Bold · LH 1.15', tracking: '-0.015em', sample: 'Maya, 26 · Nearby', weight: 700, sizeClass: 'text-xl sm:text-2xl' },
      { role: 'Screen Title', spec: '18px / 1.125rem · 700 Bold · LH 1.3', tracking: '0em', sample: 'Discover Your Vibe', weight: 700, sizeClass: 'text-lg' },
      { role: 'Chat Message', spec: '14px / 0.875rem · 500 Medium · LH 1.45', tracking: '0em', sample: 'Hey there! Coffee this weekend?', weight: 500, sizeClass: 'text-sm text-[#F4F4F5]' },
      { role: 'Bio & Prompts', spec: '13px / 0.8125rem · 400 Regular · LH 1.55', tracking: '0em', sample: 'Weekend hiker, vinyl collector & espresso enthusiast.', weight: 400, sizeClass: 'text-[13px] text-[#D4D4D8]' },
      { role: 'Interest Pill', spec: '11px / 0.6875rem · 700 Bold · LH 1.1', tracking: '0.05em', sample: 'MUSIC · TRAVEL · ART', weight: 700, sizeClass: 'text-[11px]', uppercase: true },
    ],
    brandPalette: [
      { name: 'Neon Rose', token: 'brand.primary', hex: '#FC1D95', rgb: '252, 29, 149', role: 'Primary match button, active chat & brand glow', lightText: true },
      { name: 'Sunset Coral', token: 'brand.secondary', hex: '#FB7185', rgb: '251, 113, 133', role: 'Mutual match gradients, super-like & warm accents', lightText: false },
      { name: 'Plum Obsidian', token: 'brand.surface', hex: '#181020', rgb: '24, 16, 32', role: 'Profile cards, chat sheets & bottom tab bar', lightText: true },
      { name: 'Soft Pearl', token: 'brand.text', hex: '#FFF1F7', rgb: '255, 241, 247', role: 'Primary names, bio copy & readable message text', lightText: false },
    ],
    uiPalette: [
      { name: 'Velvet Night', token: 'ui.canvas', hex: '#0E0814', rgb: '14, 8, 20', role: 'Root dark-mode app background', lightText: true },
      { name: 'Dusk Border', token: 'ui.border', hex: '#2D1F38', rgb: '45, 31, 56', role: 'Subtle card outlines & pill containers', lightText: true },
      { name: 'Active Now', token: 'status.online', hex: '#22C55E', rgb: '34, 197, 94', role: 'Live presence dot in chat header', lightText: false },
      { name: 'Warm Gold', token: 'status.boost', hex: '#F59E0B', rgb: '245, 158, 11', role: 'Profile boost & super-interest accent', lightText: false },
    ],
    contrastPairs: [
      { fg: '#FFF1F7', bg: '#181020', label: 'Pearl on Plum', ratio: '16.8 : 1', grade: 'AAA' },
      { fg: '#FFFFFF', bg: '#FC1D95', label: 'White on Rose', ratio: '4.5 : 1', grade: 'AA' },
      { fg: '#0E0814', bg: '#FB7185', label: 'Night on Coral', ratio: '7.5 : 1', grade: 'AAA' },
      { fg: '#22C55E', bg: '#0E0814', label: 'Online on Night', ratio: '8.7 : 1', grade: 'AAA' },
    ],
    iconSpecNote:
      'Soft rounded 24px gesture icons prioritizing thumb-friendly hit areas (min 48×48dp) for comfortable one-handed mobile discovery.',
    iconGroups: [
      {
        group: 'Discovery Actions',
        items: [
          { label: 'Like', Icon: Heart },
          { label: 'Spark', Icon: Sparkles },
          { label: 'Hot Pick', Icon: Flame },
          { label: 'Verified', Icon: ShieldCheck },
        ],
      },
      {
        group: 'Connections',
        items: [
          { label: 'Chat', Icon: MessageCircle },
          { label: 'Alerts', Icon: Bell },
          { label: 'Matches', Icon: Users },
          { label: 'Saved', Icon: Bookmark },
        ],
      },
      {
        group: 'Location & Vibe',
        items: [
          { label: 'Nearby', Icon: MapPin },
          { label: 'Explore', Icon: Compass },
          { label: 'Filter', Icon: SlidersHorizontal },
          { label: 'Search', Icon: Search },
        ],
      },
      {
        group: 'Account',
        items: [
          { label: 'Home', Icon: Home },
          { label: 'Identity', Icon: UserCheck },
          { label: 'Perks', Icon: CreditCard },
          { label: 'Settings', Icon: Settings },
        ],
      },
    ],
    logo: {
      wordmark: 'PAIRBIRDS',
      tagline: 'Meaningful Modern Connections',
      iconBg: '#181020',
      clearSpace: '1× stem width of the “p” / “b” (X)',
      minDigital: '28px height · 96px lockup',
      minPrint: '12mm height · 34mm lockup',
      construction:
        'A bold crimson-red lowercase “pb” monogram enclosing twin soaring birds within each counter — capturing harmony, warmth, and modern connection.',
      dos: [
        'Keep the official PB monogram intact over dark plum, obsidian, or pure white surfaces.',
        'Use solid monochrome black or white variants for single-color print and embossed stamps.',
        'Preserve the natural 125:91 aspect ratio so both birds remain crisp and balanced.',
      ],
      donts: [
        'Never stretch, compress, rotate, or crop the soaring birds inside either counter.',
        'Avoid placing the crimson mark on bright red or clashing orange backgrounds.',
        'Do not recolor only one letter or apply heavy drop shadows over the monogram.',
      ],
    },
    mockups: [
      {
        src: '/src/assets/images/pairbirds_mobile_mockup_1797836573542.jpg',
        title: 'Discovery, Mutual Match & Chat Flow',
        caption: 'Three core dark-mode mobile screens showcasing card-based discovery, mutual match celebration, and responsive chat bubbles.',
        badge: '3-Phone UI Showcase',
      },
      {
        src: '/src/assets/images/project_pairbirds_1797774566954.jpg',
        title: 'Visual Identity & App Card Preview',
        caption: 'High-contrast card framing with thumb-friendly action hierarchy designed for effortless one-handed interaction.',
        badge: 'Mobile Design Preview',
      },
    ],
    userFlow: {
      subtitle: 'Mobile-first journey from guided onboarding and card discovery through mutual matching and real-time chat.',
      tabs: [
        { id: 'all', label: 'All Pathways' },
        { id: 'onboarding', label: 'Onboarding' },
        { id: 'matching', label: 'Swipe & Match' },
        { id: 'messaging', label: 'Chat & Safety' },
      ],
      stages: [
        { stage: 1, title: '01 · Onboarding', subtitle: 'Trust & profile setup', accent: '#FC1D95' },
        { stage: 2, title: '02 · Discovery Feed', subtitle: 'One-handed navigation', accent: '#FB7185' },
        { stage: 3, title: '03 · Match Decision', subtitle: 'Mutual chemistry gate', accent: '#F59E0B' },
        { stage: 4, title: '04 · Chat & Retention', subtitle: 'Conversation & settings', accent: '#22C55E' },
      ],
      defaultNodeId: 'discovery-feed',
      nodes: [
        {
          id: 'welcome',
          stage: 1,
          label: 'Splash & Sign Up',
          sublabel: 'Phone OTP · Social',
          type: 'entry',
          pathways: ['onboarding'],
          purpose: 'Warm plum-black entry establishing privacy and instant authentication.',
          interactions: ['Verify OTP code', 'Set privacy preference'],
          next: ['profile-setup'],
        },
        {
          id: 'profile-setup',
          stage: 1,
          label: 'Profile Creation',
          sublabel: 'Photos · Bio · Interests',
          type: 'screen',
          pathways: ['onboarding'],
          purpose: 'Guided step-by-step setup minimizing drop-off while capturing rich cues.',
          interactions: ['Upload 3+ photos', 'Select vibe & interest pills'],
          next: ['discovery-feed'],
        },
        {
          id: 'discovery-feed',
          stage: 2,
          label: 'Discovery Feed',
          sublabel: 'Card stack · Quick cues',
          type: 'screen',
          pathways: ['onboarding', 'matching'],
          purpose: 'Clean full-bleed profile cards showing age, distance, and key interests.',
          interactions: ['Swipe Right (Like) / Left (Pass)', 'Tap card for full bio'],
          next: ['profile-sheet', 'match-gate'],
        },
        {
          id: 'profile-sheet',
          stage: 2,
          label: 'Profile Details',
          sublabel: 'Prompts & gallery',
          type: 'screen',
          pathways: ['matching'],
          purpose: 'Expanded bottom sheet revealing personality prompts, lifestyle tags, and mutual picks.',
          interactions: ['Scroll gallery', 'Tap Super Interest star'],
          next: ['match-gate'],
        },
        {
          id: 'chat-list',
          stage: 2,
          label: 'Matches & Alerts',
          sublabel: 'Active conversations',
          type: 'screen',
          pathways: ['messaging'],
          purpose: 'Unifies brand-new mutual matches, typing previews, and online indicators.',
          interactions: ['Filter unread chats', 'Open recent match thread'],
          next: ['chat-thread'],
        },
        {
          id: 'match-gate',
          stage: 3,
          label: 'Mutual Like?',
          sublabel: 'Instant match check',
          type: 'decision',
          pathways: ['matching'],
          purpose: 'Triggers a celebratory overlay when both users express interest.',
          interactions: ['Yes → Match Celebration', 'No → Next Discovery Card'],
          next: ['match-celebration'],
        },
        {
          id: 'match-celebration',
          stage: 3,
          label: 'It’s a Mutual Match!',
          sublabel: 'Icebreaker quick-send',
          type: 'action',
          pathways: ['matching', 'messaging'],
          purpose: 'Channels excitement straight into an effortless first message with smart prompts.',
          interactions: ['Tap suggested opener', 'Keep discovering'],
          next: ['chat-thread'],
        },
        {
          id: 'chat-thread',
          stage: 4,
          label: 'Messaging & Chat',
          sublabel: 'Live status & safety',
          type: 'outcome',
          pathways: ['messaging'],
          purpose: 'Clean rose/charcoal conversation thread with instant report/unmatch safeguards.',
          interactions: ['Send message / emoji', 'Schedule date or voice note'],
          next: ['discovery-feed'],
        },
        {
          id: 'prefs',
          stage: 4,
          label: 'Discovery Settings',
          sublabel: 'Distance · Safety · Pause',
          type: 'outcome',
          pathways: ['onboarding', 'messaging'],
          purpose: 'Full control over match radius, notifications, blocked users, and profile visibility.',
          interactions: ['Adjust distance slider', 'Toggle incognito mode'],
          next: ['discovery-feed'],
        },
      ],
    },
  },
};
