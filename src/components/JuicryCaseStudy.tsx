import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Award,
  Briefcase,
  HeartPulse,
  Home,
  Image as ImageIcon,
  LayoutGrid,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import type { ProjectCaseStudy } from '../data/portfolioData';

interface JuicryCaseStudyProps {
  project: ProjectCaseStudy;
}

interface FlowScreen {
  number: string;
  title: string;
  group: string;
  image: string;
  caption: string;
  uxNote: string;
  persona: string;
}

const PERSONAS = [
  {
    id: 'office',
    label: 'Office Worker',
    name: 'Karthik · 27, Product Analyst',
    accent: '#00A3FE',
    icon: Briefcase,
    goal: 'Fast, energizing mid-morning drinks with predictable calories and zero refined sugar.',
    painPoint: 'Cafeteria juices rely on syrups and hide nutrition totals until after purchase.',
    scenario:
      'Orders a low-sugar Citrus + Ginger blend between stand-ups in under 45 seconds and tracks desk delivery live.',
  },
  {
    id: 'family',
    label: 'Home / Family',
    name: 'Priya · 35, Household Planner',
    accent: '#FC1D95',
    icon: Home,
    goal: 'Fresh weekly cold-pressed bundles suited for both kids and adults without preservatives.',
    painPoint: 'Hard to customize sweetness and base milk/water separately for different family members in one order.',
    scenario:
      'Saves 4 household blends (sweet Mango for kids, low-sugar Green Detox for adults) and reorders from Profile.',
  },
  {
    id: 'elderly',
    label: 'Elderly Adult',
    name: 'Sundaram · 64, Retired Engineer',
    accent: '#00A3FE',
    icon: HeartPulse,
    goal: 'Digestive, heart-friendly juices with transparent natural sugar, sodium, and allergen details.',
    painPoint: 'Tiny ingredient labels and hidden sweeteners make everyday healthy choices risky.',
    scenario:
      'Selects "Cold Water" or coconut-water base with reduced sweetness and clear readable nutritional cards.',
  },
];

const JOURNEY_STEPS = [
  { step: '01', title: 'Onboarding', detail: 'Brand promise & morning ritual', accent: '#00A3FE' },
  { step: '02', title: 'Menu & Nutrition', detail: 'Filter blends & inspect kcal', accent: '#FC1D95' },
  { step: '03', title: 'Build Your Blend', detail: 'Fruits, base, sweetness & size', accent: '#00A3FE' },
  { step: '04', title: 'Checkout', detail: 'Delivery address & time slot', accent: '#FC1D95' },
  { step: '05', title: 'Live Tracking', detail: 'Received, prepared & ETA', accent: '#00A3FE' },
  { step: '06', title: 'Loyalty', detail: 'Gold points & saved favorites', accent: '#FC1D95' },
];

const FLOW_SCREENS: FlowScreen[] = [
  {
    number: '01',
    title: 'Splash Screen',
    group: 'Onboarding',
    image: '/assets/aistudio/01___Splash_5f363cca.png',
    caption: 'Calm botanical brand entry highlighting JUICERY cold-pressed juices and the 24-hour farm-to-glass promise.',
    uxNote: 'Establishes trust immediately with a deep forest-green canvas, centered mark, and subtle loading bar.',
    persona: 'All Personas',
  },
  {
    number: '02',
    title: 'Onboarding',
    group: 'Onboarding',
    image: '/assets/aistudio/02___Onboarding_d57c1bf8.jpg',
    caption: '"Farm-Fresh Every Morning" swipe onboarding with a Skip option and clear directional progress.',
    uxNote: 'Reserved [ hero image ] slot ready for real cold-pressed photography to replace the wireframe placeholder.',
    persona: 'All Personas',
  },
  {
    number: '03',
    title: 'Home / Menu',
    group: 'Home / Menu',
    image: '/assets/aistudio/03___Home_542c6737.png',
    caption: 'Morning greeting, search bar, featured Green Detox ($7.50, ★ 4.9), category chips, Most Popular shelf, and dark Build Your Own Juice CTA.',
    uxNote: 'Places custom blending one tap away without cluttering primary menu discovery.',
    persona: 'Office · Family',
  },
  {
    number: '04',
    title: 'Categories / Our Menu',
    group: 'Home / Menu',
    image: '/assets/aistudio/04___Categories_218f7f61.jpg',
    caption: 'Full filterable menu across All, Detox, Citrus, Tropical, and Berry with dietary benefit tags like Vegan, Vitamin C, Hydrating, and Antioxidant.',
    uxNote: 'Clean 2-column cards allow fast comparison; blank tinted thumbnail frames are queued for product photos.',
    persona: 'Family · Office',
  },
  {
    number: '05',
    title: 'Product Detail & Nutrition',
    group: 'Product Detail',
    image: '/assets/aistudio/05___Product_Detail_25da8e1b.png',
    caption: 'Green Detox detail showing Vegan/Cold-Pressed/Low Cal tags, nutrition tiles (89 Cal, 2g Protein, 3g Fiber, C & K Vitamins), ingredient pills, and S/M/L size pricing.',
    uxNote: 'Transparent nutrition strip resolves dietary hesitation before users tap Customize or Add to Cart.',
    persona: 'Elderly · Office',
  },
  {
    number: '06',
    title: 'Custom Blend Builder',
    group: 'Custom Builder',
    image: '/assets/aistudio/06___Builder_03c1686d.png',
    caption: 'Interactive builder to pick up to 4 fruits, choose liquid base (Coconut Water, Almond Milk, Cold Water), adjust 5-step sweetness, pick size, and track live price ($10.50).',
    uxNote: 'Segmented sweetness bar and instant bottle color feedback give users full dietary control effortlessly.',
    persona: 'All Personas',
  },
  {
    number: '07',
    title: 'My Cart',
    group: 'Cart / Checkout',
    image: '/assets/aistudio/07___Cart_5a6aa1e0.jpg',
    caption: 'Itemized cart displaying size, price, quantity steppers, promo code input (FRESH10), and clear subtotal/delivery breakdown ($23.00).',
    uxNote: 'Supports multi-cup household orders with one-tap removal and clear pricing before checkout.',
    persona: 'Family · Office',
  },
  {
    number: '08',
    title: 'Checkout',
    group: 'Cart / Checkout',
    image: '/assets/aistudio/08___Checkout_e609bfa5.jpg',
    caption: 'Guided 3-step checkout (1 Delivery · 2 Payment · 3 Review) with address fields and scheduled delivery slots (ASAP ~25–35 min, Today 2–4 PM, Tomorrow AM).',
    uxNote: 'Reduces abandonment by breaking checkout into calm, single-focus steps with a dominant Continue CTA.',
    persona: 'Office · Family',
  },
  {
    number: '09',
    title: 'Order Tracking',
    group: 'Order Tracking',
    image: '/assets/aistudio/09___Tracking_52d03490.jpg',
    caption: 'Live order tracking (#ZST-20847, ETA: 8 min) with 4-stage timeline (Received, Preparing, Out for Delivery, Delivered) and courier contact card.',
    uxNote: 'Clear timestamps and live ETA reassure office workers and households about cold-pressed freshness.',
    persona: 'Office · Family',
  },
  {
    number: '10',
    title: 'Profile & Loyalty',
    group: 'Profile',
    image: '/assets/aistudio/10___Profile_a0dbb0fb.jpg',
    caption: 'Customer profile featuring Gold loyalty tier (340 / 500 Points progress bar), Order History, My Favorites, Notifications, Saved Addresses, Rewards & App Settings.',
    uxNote: 'Top 3 blank metric tiles are flagged for polish with Total Orders, Points, and Saved Blends counts.',
    persona: 'All Personas',
  },
];

const NEXT_STEPS = [
  {
    title: 'Replace Visual Placeholders',
    description:
      'Swap remaining [hero image] and [product photo] wireframe slots (Onboarding & Product Detail) with crisp studio bottle photography.',
    accent: '#00A3FE',
    icon: ImageIcon,
  },
  {
    title: 'Complete Blank Menu & Profile Cards',
    description:
      'Populate the tinted thumbnail slots in Home/Menu and the three empty white stat cards at the top of the Profile header.',
    accent: '#FC1D95',
    icon: LayoutGrid,
  },
  {
    title: 'Add Allergen & Sugar Warnings',
    description:
      'Introduce explicit nut/citrus allergen badges, high-contrast glycemic notes, and gentle sugar-threshold alerts tailored for elderly users.',
    accent: '#00A3FE',
    icon: AlertTriangle,
  },
];

export const JuicryCaseStudy: React.FC<JuicryCaseStudyProps> = ({ project }) => {
  const [selectedScreenIdx, setSelectedScreenIdx] = useState(2); // Default focus: Home / Menu
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const activeScreen = FLOW_SCREENS[selectedScreenIdx];

  const handleImageError = (num: string) => {
    setFailedImages((prev) => ({ ...prev, [num]: true }));
  };

  const handlePrevScreen = () => {
    setSelectedScreenIdx((prev) => (prev - 1 + FLOW_SCREENS.length) % FLOW_SCREENS.length);
  };

  const handleNextScreen = () => {
    setSelectedScreenIdx((prev) => (prev + 1) % FLOW_SCREENS.length);
  };

  return (
    <div className="space-y-8">
      {/* 1. Overview & Problem Statement */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-center gap-3 text-xs text-[#A1A1AA]">
          <span className="font-semibold uppercase tracking-[0.14em] text-[#FC1D95]">
            01. Overview &amp; Problem Statement
          </span>
          <span aria-hidden="true">·</span>
          <span>{project.role}</span>
          <span aria-hidden="true">·</span>
          <span>{project.platform}</span>
        </div>

        <p className="text-sm leading-relaxed text-[#E4E4E7] sm:text-[15px]">
          <strong className="font-semibold text-white">JUICRY</strong> is a fresh cold-pressed
          juice discovery and customisation app built for{' '}
          <span className="text-[#00A3FE]">busy office workers</span>,{' '}
          <span className="text-[#FC1D95]">households</span>, and{' '}
          <span className="text-[#00A3FE]">older adults</span> who want complete control over
          sweetness, base liquid, and daily nutrition — without sacrificing ordering speed.
        </p>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-[#1F1F2E] bg-black/50 p-4 sm:p-5">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#FC1D95]">
              <Sparkles className="h-3.5 w-3.5" /> The Problem
            </div>
            <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
              Most juice apps force a trade-off between{' '}
              <span className="text-white">convenience</span> and{' '}
              <span className="text-white">ingredient transparency</span>. Buyers rarely know how
              much sugar is added, which liquid base is used, or how to tailor a single order for
              different dietary needs at home.
            </p>
          </div>

          <div className="rounded-xl border border-[#1F1F2E] bg-black/50 p-4 sm:p-5">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#00A3FE]">
              <ShieldCheck className="h-3.5 w-3.5" /> Design Direction
            </div>
            <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
              Pair a calm, appetizing cold-pressed discovery menu with a tactile blend builder that
              updates sweetness, base liquid, size, and pricing live — making dietary control
              effortless in under a minute.
            </p>
          </div>
        </div>
      </section>

      {/* 2. User Personas & Real-Time Scenarios */}
      <section className="border-t border-[#1F1F2E] pt-7">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#00A3FE]">
          02. User Personas &amp; Real-Time Scenarios
        </p>
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
          {PERSONAS.map((persona) => {
            const Icon = persona.icon;
            return (
              <div
                key={persona.id}
                className="flex h-full flex-col justify-between rounded-xl border border-[#1F1F2E] bg-black/55 p-4"
              >
                <div>
                  <div className="flex items-center gap-3">
                    <div
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg"
                      style={{
                        backgroundColor: `${persona.accent}1a`,
                        border: `1px solid ${persona.accent}55`,
                        color: persona.accent,
                      }}
                    >
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-sm font-bold text-white">{persona.label}</div>
                      <div className="truncate text-[11px] text-[#A1A1AA]">{persona.name}</div>
                    </div>
                  </div>

                  <div className="mt-4 space-y-2.5 text-xs leading-relaxed">
                    <div>
                      <span className="font-semibold text-white">Goal: </span>
                      <span className="text-[#A1A1AA]">{persona.goal}</span>
                    </div>
                    <div>
                      <span className="font-semibold text-white">Friction: </span>
                      <span className="text-[#A1A1AA]">{persona.painPoint}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-4 border-t border-[#1F1F2E] pt-3 text-xs leading-relaxed">
                  <span className="font-semibold" style={{ color: persona.accent }}>
                    Real-Time Scenario:{' '}
                  </span>
                  <span className="text-[#D4D4D8]">{persona.scenario}</span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. Core User Journey */}
      <section className="border-t border-[#1F1F2E] pt-7">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#FC1D95]">
          03. Core User Journey
        </p>
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {JOURNEY_STEPS.map((item, idx) => (
            <div
              key={item.step}
              className="relative flex flex-col rounded-xl border border-[#1F1F2E] bg-black/55 p-3"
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
              <div className="mt-2 text-xs font-bold leading-tight text-white">{item.title}</div>
              <p className="mt-1 text-[11px] leading-snug text-[#A1A1AA]">{item.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. 10-Screen UI Flow Showcase (Actual Figma Exports) */}
      <section className="border-t border-[#1F1F2E] pt-7">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#00A3FE]">
              04. 10-Screen UI Flow Showcase · Frame 1
            </p>
            <h3 className="mt-1 text-base font-bold text-white">
              End-to-End Mobile Experience
            </h3>
          </div>
          <span className="text-xs text-[#A1A1AA]">Click any screen to inspect it up close</span>
        </div>

        {/* 10-screen interactive thumbnail grid */}
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-5">
          {FLOW_SCREENS.map((screen, idx) => {
            const isActive = idx === selectedScreenIdx;
            const hasErr = failedImages[screen.number];
            return (
              <button
                key={screen.number}
                type="button"
                onClick={() => setSelectedScreenIdx(idx)}
                className={`group flex flex-col rounded-xl border p-2 text-left transition-all duration-150 focus-visible:outline-2 focus-visible:outline-[#00A3FE] ${
                  isActive
                    ? 'border-[#00A3FE] bg-[#00A3FE]/10 shadow-[0_0_22px_-10px_rgba(0,163,254,0.9)]'
                    : 'border-[#1F1F2E] bg-black/60 hover:border-[#FC1D95]/55'
                }`}
              >
                {/* Real exported screen frame */}
                <div className="relative aspect-[9/19] w-full overflow-hidden rounded-lg border border-white/10 bg-[#132a1b]">
                  {!hasErr ? (
                    <img
                      src={screen.image}
                      alt={`${screen.number} — ${screen.title}`}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      onError={() => handleImageError(screen.number)}
                      className="h-full w-full object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center p-2 text-center text-[10px] text-[#A1A1AA]">
                      {screen.title}
                    </div>
                  )}
                </div>

                {/* Screen caption */}
                <div className="mt-2 min-w-0">
                  <div className="flex items-center justify-between gap-1">
                    <span
                      className="font-mono text-[10px] font-semibold tabular-nums"
                      style={{ color: isActive ? '#00A3FE' : '#FC1D95' }}
                    >
                      {screen.number}
                    </span>
                    <span className="truncate text-[9px] text-[#71717A]">{screen.group}</span>
                  </div>
                  <div className="mt-0.5 truncate text-[11px] font-semibold text-white">
                    {screen.title}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Focused active screen inspector with larger crisp preview */}
        <div className="mt-5 grid grid-cols-1 items-center gap-6 rounded-2xl border border-[#1F1F2E] bg-black/75 p-4 sm:grid-cols-[240px_minmax(0,1fr)] sm:p-6 lg:grid-cols-[270px_minmax(0,1fr)] lg:gap-8">
          <div className="mx-auto w-[190px] overflow-hidden rounded-2xl border border-[#2a2a3e] bg-[#132a1b] shadow-[0_18px_40px_rgba(0,0,0,0.75)] sm:w-full">
            <img
              src={activeScreen.image}
              alt={`${activeScreen.number} — ${activeScreen.title} preview`}
              referrerPolicy="no-referrer"
              className="aspect-[9/19] w-full object-cover object-top"
            />
          </div>

          <div className="flex h-full flex-col justify-between gap-5">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-semibold uppercase tracking-[0.14em] text-[#00A3FE]">
                  Screen {activeScreen.number} · {activeScreen.group}
                </span>
                <span className="text-[#A1A1AA]">
                  Primary: <span className="font-semibold text-[#FC1D95]">{activeScreen.persona}</span>
                </span>
              </div>

              <h4 className="mt-2 text-xl font-bold text-white">{activeScreen.title}</h4>
              <p className="mt-3 text-sm leading-relaxed text-[#E4E4E7]">{activeScreen.caption}</p>

              <div className="mt-4 rounded-xl border border-[#1F1F2E] bg-[#0A0A0F] p-3.5 text-xs leading-relaxed text-[#A1A1AA]">
                <span className="font-semibold text-white">UX Decision: </span>
                {activeScreen.uxNote}
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-[#1F1F2E] pt-3.5">
              <button
                type="button"
                onClick={handlePrevScreen}
                className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold text-[#D4D4D8] transition-colors hover:bg-white/5 hover:text-white"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Prev Screen
              </button>
              <span className="font-mono text-xs tabular-nums text-[#71717A]">
                {activeScreen.number} / {String(FLOW_SCREENS.length).padStart(2, '0')}
              </span>
              <button
                type="button"
                onClick={handleNextScreen}
                className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold text-[#D4D4D8] transition-colors hover:bg-white/5 hover:text-white"
              >
                Next Screen
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 5. UX Polish & Next Steps */}
      <section className="border-t border-[#1F1F2E] pt-7">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#FC1D95]">
          05. UX Polish &amp; Next Steps
        </p>
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
          {NEXT_STEPS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-xl border border-[#1F1F2E] bg-black/55 p-4"
              >
                <div className="flex items-center gap-2.5">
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
                  <h4 className="text-sm font-bold text-white">{item.title}</h4>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-[#A1A1AA]">{item.description}</p>
              </div>
            );
          })}
        </div>

        {/* Tools & deliverables footer line */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#1F1F2E] pt-4 text-xs text-[#A1A1AA]">
          <div className="flex items-center gap-2">
            <Award className="h-3.5 w-3.5 text-[#00A3FE]" />
            <span className="font-medium text-white">Scope:</span>
            <span>{project.scope}</span>
          </div>
          <div>
            <span className="font-medium text-white">Tools:</span>{' '}
            <span>{project.tools.join(' · ')}</span>
          </div>
        </div>
      </section>
    </div>
  );
};
