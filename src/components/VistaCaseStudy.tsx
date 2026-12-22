import React, { useState } from 'react';
import {
  Accessibility,
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Compass,
  ExternalLink,
  FileDown,
  Gauge,
  Globe,
  MapPin,
  MessageCircle,
  Monitor,
  Phone,
  Search,
  Smartphone,
  Star,
  Type,
  Users,
} from 'lucide-react';
import type { ProjectCaseStudy } from '../data/portfolioData';

const LIVE_URL = 'https://vista-website.vista-web.workers.dev/';

interface VistaCaseStudyProps {
  project: ProjectCaseStudy;
}

const REGIONS = [
  {
    name: 'Tamil Nadu',
    places: 'Ooty, Kodaikanal, Yercaud, Megamalai, Valparai, Kolli Hills & temple visits',
    accent: '#00A3FE',
  },
  {
    name: 'Kerala',
    places: 'Munnar, Kanthalloor, Vagamon, Kochi, Wayanad, Alleppey, Thekkady, Varkala',
    accent: '#FC1D95',
  },
  {
    name: 'Karnataka & Goa',
    places: 'Bangalore, Mysore, Coorg, Chikmagalur, Udupi, Gokarna, Dandeli, Goa',
    accent: '#00A3FE',
  },
  {
    name: 'North India',
    places: 'Delhi, Agra, Jaipur, Shimla, Kullu & Manali, Kashmir, Gangtok, Darjeeling, Meghalaya',
    accent: '#FC1D95',
  },
];

const JOURNEY_STEPS = [
  {
    step: '01',
    title: 'Hero & Search',
    detail: 'Munnar hero with Where, When, Travellers & Trip type filters',
    accent: '#00A3FE',
  },
  {
    step: '02',
    title: 'Services',
    detail: '9 offerings from IV, Corporate & Honeymoon to Tickets & Rentals',
    accent: '#FC1D95',
  },
  {
    step: '03',
    title: 'Destinations',
    detail: 'Explore 4 regions with curated highlights & temple routes',
    accent: '#00A3FE',
  },
  {
    step: '04',
    title: 'Brochure',
    detail: 'Interactive brochure preview + 3.7 MB PDF download',
    accent: '#FC1D95',
  },
  {
    step: '05',
    title: 'Inquiry',
    detail: 'Instant Call, WhatsApp & "Plan your trip" booking flow',
    accent: '#00A3FE',
  },
];

const TARGET_GROUPS = [
  'School, College & IV Groups',
  'Corporate & Team Retreats',
  'Honeymoon & Couple Trips',
  'Family Holidays',
  'Adventure Camping',
  'Devotional & Temple Tours',
];

const NEXT_STEPS = [
  {
    title: 'Performance & Media',
    metric: 'LCP < 2.2s · AVIF/WebP',
    description:
      'Keep preloaded Munnar hero imagery crisp across mobile networks, add responsive srcset compression on brochure galleries, and defer off-screen assets.',
    accent: '#00A3FE',
    icon: Gauge,
  },
  {
    title: 'Conversion & Inquiry Tracking',
    metric: 'Call · WhatsApp · PDF',
    description:
      'Instrument lightweight event tracking on Search Trips, Plan Your Trip, WhatsApp taps, Call links, and brochure downloads to identify top-converting regions.',
    accent: '#FC1D95',
    icon: BarChart3,
  },
  {
    title: 'Accessibility & Contrast',
    metric: 'WCAG AA · Focus Flow',
    description:
      'Build on the existing skip-to-content link with full keyboard trapping inside modals, verified button contrast over hero imagery, and screen-reader labels.',
    accent: '#00A3FE',
    icon: Accessibility,
  },
];

export const VistaCaseStudy: React.FC<VistaCaseStudyProps> = ({ project }) => {
  const [viewportMode, setViewportMode] = useState<'desktop' | 'mobile'>('desktop');

  return (
    <div className="space-y-8">
      {/* 1. Overview & Role */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3 text-xs text-[#A1A1AA]">
            <span className="font-semibold uppercase tracking-[0.14em] text-[#FC1D95]">
              01. Overview &amp; Role
            </span>
            <span aria-hidden="true">·</span>
            <span>{project.role}</span>
            <span aria-hidden="true">·</span>
            <span>Trichy, Tamil Nadu</span>
          </div>

          <a
            href={LIVE_URL}
            target="_blank"
            rel="noreferrer"
            className="btn-primary-neon btn-shimmer inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-4 py-1.5 text-xs font-bold"
          >
            <Globe className="h-3.5 w-3.5" />
            Visit Live Site
            <ExternalLink className="h-3 w-3" />
          </a>
        </div>

        <p className="text-sm leading-relaxed text-[#E4E4E7] sm:text-[15px]">
          <strong className="font-semibold text-white">Vista Tours and Travels</strong> is a
          personalized travel agency website based in Trichy, guided by the motto{' '}
          <span className="text-[#00A3FE]">“Delight others, be delighted”</span> (மகிழ்வித்து
          மகிழ்). Designed in <span className="text-white font-medium">Figma</span> and shipped
          via an <span className="text-[#FC1D95] font-medium">AI-assisted React.js &amp; Tailwind CSS</span>{' '}
          build, it showcases regional trips, ticketing, rentals, an interactive brochure, and direct
          inquiry channels.
        </p>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="rounded-xl border border-[#1F1F2E] bg-black/55 p-4">
            <div className="flex items-center gap-2 text-xs text-[#A1A1AA]">
              <Star className="h-3.5 w-3.5 fill-[#00A3FE] text-[#00A3FE]" />
              <span>Social Proof</span>
            </div>
            <div className="mt-1.5 font-mono text-lg font-bold tabular-nums text-white">
              4.9 / 5.0
            </div>
            <div className="text-[11px] text-[#A1A1AA]">Google Review Rating</div>
          </div>

          <div className="rounded-xl border border-[#1F1F2E] bg-black/55 p-4">
            <div className="flex items-center gap-2 text-xs text-[#A1A1AA]">
              <Compass className="h-3.5 w-3.5 text-[#FC1D95]" />
              <span>Destinations</span>
            </div>
            <div className="mt-1.5 font-mono text-lg font-bold tabular-nums text-white">
              4 Regions
            </div>
            <div className="text-[11px] text-[#A1A1AA]">TN · Kerala · KA · North India</div>
          </div>

          <div className="rounded-xl border border-[#1F1F2E] bg-black/55 p-4">
            <div className="flex items-center gap-2 text-xs text-[#A1A1AA]">
              <FileDown className="h-3.5 w-3.5 text-[#00A3FE]" />
              <span>Deliverables</span>
            </div>
            <div className="mt-1.5 text-lg font-bold text-white">Figma → Live</div>
            <div className="text-[11px] text-[#A1A1AA]">UI Design + React/Tailwind Build</div>
          </div>
        </div>
      </section>

      {/* 2. Problem & Target Users */}
      <section className="border-t border-[#1F1F2E] pt-7">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#00A3FE]">
          02. Problem &amp; Target Users
        </p>

        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-[#1F1F2E] bg-black/55 p-4 sm:p-5">
            <h4 className="text-sm font-bold text-white">Core UX Challenges Solved</h4>
            <ul className="mt-3 space-y-2.5 text-xs leading-relaxed text-[#A1A1AA]">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#00A3FE]" />
                <span>
                  <strong className="text-white">Trip Discovery:</strong> Organized scattered South
                  &amp; North India routes into 4 scannable regional hubs.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#00A3FE]" />
                <span>
                  <strong className="text-white">Package &amp; Service Clarity:</strong> Grouped
                  6 trip categories alongside stays, flight/train tickets, and vehicle rentals.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#00A3FE]" />
                <span>
                  <strong className="text-white">Mobile Booking Flow:</strong> Replaced slow phone
                  back-and-forth with one-tap Call, WhatsApp, PDF brochure, and Plan Your Trip
                  triggers.
                </span>
              </li>
            </ul>
          </div>

          <div className="rounded-xl border border-[#1F1F2E] bg-black/55 p-4 sm:p-5">
            <div className="flex items-center gap-2 text-sm font-bold text-white">
              <Users className="h-4 w-4 text-[#FC1D95]" />
              <span>Target Traveller Groups</span>
            </div>
            <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {TARGET_GROUPS.map((group) => (
                <div
                  key={group}
                  className="flex items-center gap-2 rounded-lg border border-[#1F1F2E] bg-[#0A0A0F] px-3 py-2 text-xs text-[#D4D4D8]"
                >
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#FC1D95]" />
                  <span>{group}</span>
                </div>
              ))}
            </div>
            <div className="mt-3 flex items-center gap-2 text-[11px] text-[#A1A1AA]">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-[#00A3FE]" />
              <span>Origin hub: KN Nest Tower, No. 1 Tolgate, Trichy – 621216</span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Key Features & User Journey */}
      <section className="border-t border-[#1F1F2E] pt-7">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#FC1D95]">
          03. Key Features &amp; User Journey
        </p>

        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {JOURNEY_STEPS.map((item, idx) => (
            <div
              key={item.step}
              className="flex flex-col rounded-xl border border-[#1F1F2E] bg-black/55 p-3"
            >
              <div className="flex items-center justify-between">
                <span
                  className="font-mono text-[11px] font-semibold tabular-nums"
                  style={{ color: item.accent }}
                >
                  {item.step}
                </span>
                {idx < JOURNEY_STEPS.length - 1 && (
                  <ArrowRight className="hidden h-3 w-3 text-[#3f3f55] lg:inline-block" />
                )}
              </div>
              <div className="mt-2 text-xs font-bold text-white">{item.title}</div>
              <p className="mt-1 text-[11px] leading-snug text-[#A1A1AA]">{item.detail}</p>
            </div>
          ))}
        </div>

        {/* 4 Regional destination coverage cards */}
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {REGIONS.map((region) => (
            <div
              key={region.name}
              className="rounded-xl border border-[#1F1F2E] bg-black/50 p-3.5"
            >
              <div
                className="text-xs font-bold"
                style={{ color: region.accent }}
              >
                {region.name}
              </div>
              <p className="mt-1 text-xs leading-relaxed text-[#A1A1AA]">{region.places}</p>
            </div>
          ))}
        </div>

        {/* Prominent live website CTA bar */}
        <div className="mt-4 flex flex-col items-start justify-between gap-4 rounded-xl border border-[#00A3FE]/35 bg-[#00A3FE]/[0.07] p-4 sm:flex-row sm:items-center">
          <div>
            <div className="text-sm font-bold text-white">Explore the Live Production Build</div>
            <div className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#A1A1AA]">
              <span className="inline-flex items-center gap-1">
                <Search className="h-3 w-3 text-[#00A3FE]" /> Trip Search
              </span>
              <span className="inline-flex items-center gap-1">
                <FileDown className="h-3 w-3 text-[#FC1D95]" /> 3.7 MB Brochure
              </span>
              <span className="inline-flex items-center gap-1">
                <MessageCircle className="h-3 w-3 text-[#00A3FE]" /> WhatsApp
              </span>
              <span className="inline-flex items-center gap-1">
                <Phone className="h-3 w-3 text-[#FC1D95]" /> Direct Call
              </span>
            </div>
          </div>

          <a
            href={LIVE_URL}
            target="_blank"
            rel="noreferrer"
            className="btn-primary-neon btn-shimmer inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full px-5 py-2.5 text-xs font-bold"
          >
            Open Vista Live
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </section>

      {/* 4. UI Highlights & Responsive Polish */}
      <section className="border-t border-[#1F1F2E] pt-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#00A3FE]">
              04. UI Highlights &amp; Responsive Polish
            </p>
            <h3 className="mt-1 text-base font-bold text-white">
              Desktop &amp; Mobile Experience Craft
            </h3>
          </div>

          {/* Interactive viewport comparison toggle */}
          <div
            className="inline-flex items-center gap-1 rounded-full border border-[#1F1F2E] bg-black/70 p-1"
            role="group"
            aria-label="Compare desktop and mobile layout highlights"
          >
            <button
              type="button"
              onClick={() => setViewportMode('desktop')}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold transition-colors ${
                viewportMode === 'desktop'
                  ? 'bg-[#00A3FE] text-[#020617]'
                  : 'text-[#A1A1AA] hover:text-white'
              }`}
            >
              <Monitor className="h-3 w-3" /> Desktop
            </button>
            <button
              type="button"
              onClick={() => setViewportMode('mobile')}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold transition-colors ${
                viewportMode === 'mobile'
                  ? 'bg-[#FC1D95] text-white'
                  : 'text-[#A1A1AA] hover:text-white'
              }`}
            >
              <Smartphone className="h-3 w-3" /> Mobile
            </button>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-[#1F1F2E] bg-black/55 p-4 sm:p-5">
            <div className="text-xs font-bold uppercase tracking-[0.12em] text-white">
              {viewportMode === 'desktop' ? 'Desktop Layout (1440px)' : 'Mobile Layout (390px)'}
            </div>
            {viewportMode === 'desktop' ? (
              <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[#A1A1AA]">
                <li>• Full-bleed Munnar hero with crisp inline 4-field horizontal trip search bar.</li>
                <li>• Spacious single-row navigation bar pairing About, Services, Destinations, Brochure, and Plan Your Trip CTA.</li>
                <li>• Balanced 4-region cards and brochure spread previews with clear reading rhythm.</li>
              </ul>
            ) : (
              <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[#A1A1AA]">
                <li>• Compact thumb-friendly quick actions exposing Call, WhatsApp, and Plan Your Trip immediately.</li>
                <li>• Vertically stacked search fields and horizontal swipe pacing for regional destinations.</li>
                <li>• Fluid `viewport-fit=cover` framing protecting notches and safe areas on modern phones.</li>
              </ul>
            )}
          </div>

          <div className="rounded-xl border border-[#1F1F2E] bg-black/55 p-4 sm:p-5">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-white">
              <Type className="h-3.5 w-3.5 text-[#FC1D95]" />
              Typography &amp; CTA Hierarchy
            </div>
            <div className="mt-3 space-y-2.5 text-xs leading-relaxed text-[#A1A1AA]">
              <div>
                <span className="font-semibold text-white">Display Face:</span>{' '}
                <span className="text-[#00A3FE]">Gloock</span> editorial serif for warm, memorable
                destination storytelling.
              </div>
              <div>
                <span className="font-semibold text-white">UI &amp; Body Face:</span>{' '}
                <span className="text-[#FC1D95]">Figtree</span> geometric sans for crisp search
                inputs, package tags, and readable mobile copy.
              </div>
              <div>
                <span className="font-semibold text-white">CTA Priority:</span> Primary{' '}
                <span className="text-white">Plan your trip / Search trips</span>, secondary{' '}
                <span className="text-white">WhatsApp / Call</span>, tertiary{' '}
                <span className="text-white">Open / Download Brochure</span>.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Next Steps & Metrics */}
      <section className="border-t border-[#1F1F2E] pt-7">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#FC1D95]">
          05. Next Steps &amp; Metrics
        </p>

        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
          {NEXT_STEPS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-xl border border-[#1F1F2E] bg-black/55 p-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <div
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg"
                    style={{
                      backgroundColor: `${item.accent}1a`,
                      border: `1px solid ${item.accent}45`,
                      color: item.accent,
                    }}
                  >
                    <Icon className="h-4 w-4" />
                  </div>
                  <span
                    className="font-mono text-[10px] font-medium"
                    style={{ color: item.accent }}
                  >
                    {item.metric}
                  </span>
                </div>
                <h4 className="mt-3 text-sm font-bold text-white">{item.title}</h4>
                <p className="mt-1.5 text-xs leading-relaxed text-[#A1A1AA]">{item.description}</p>
              </div>
            );
          })}
        </div>

        {/* Tools footer line */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#1F1F2E] pt-4 text-xs text-[#A1A1AA]">
          <div>
            <span className="font-medium text-white">Tools:</span>{' '}
            <span>{project.tools.join(' · ')}</span>
          </div>
          <a
            href={LIVE_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 font-medium text-[#00A3FE] hover:underline"
          >
            vista-website.vista-web.workers.dev
            <ExternalLink className="h-3 w-3" />
          </a>
        </div>
      </section>
    </div>
  );
};
