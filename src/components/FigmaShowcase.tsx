import React, { useState } from 'react';

type ToolId =
  | 'figma'
  | 'figjam'
  | 'photoshop'
  | 'illustrator'
  | 'xd'
  | 'sketch'
  | 'claude'
  | 'lovable'
  | 'google-ai'
  | 'chatgpt'
  | 'gemini'
  | 'framer';

interface ToolItem {
  id: ToolId;
  name: string;
  role: string;
  category: 'Design' | 'AI';
  accent: string;
  ring: 'inner' | 'outer';
  angleDeg: number;
  icon: React.ReactNode;
}

const TOOLS: ToolItem[] = [
  // Inner ring (4 core hubs)
  {
    id: 'figma',
    name: 'Figma',
    role: 'UI Systems, Auto-Layout & Dev Handoff',
    category: 'Design',
    accent: '#1ABCFE',
    ring: 'inner',
    angleDeg: 0,
    icon: (
      <svg viewBox="0 0 38 57" className="h-5 w-5" fill="none" aria-hidden="true">
        <path
          d="M19 28.5C19 23.2533 23.2533 19 28.5 19C33.7467 19 38 23.2533 38 28.5C38 33.7467 33.7467 38 28.5 38C23.2533 38 19 33.7467 19 28.5Z"
          fill="#1ABCFE"
        />
        <path
          d="M0 47.5C0 42.2533 4.25329 38 9.5 38H19V47.5C19 52.7467 14.7467 57 9.5 57C4.25329 57 0 52.7467 0 47.5Z"
          fill="#0ACF83"
        />
        <path
          d="M19 0V19H28.5C33.7467 19 38 14.7467 38 9.5C38 4.25329 33.7467 0 28.5 0H19Z"
          fill="#FF7262"
        />
        <path
          d="M0 9.5C0 14.7467 4.25329 19 9.5 19H19V0H9.5C4.25329 0 0 4.25329 0 9.5Z"
          fill="#F24E1E"
        />
        <path
          d="M0 28.5C0 33.7467 4.25329 38 9.5 38H19V19H9.5C4.25329 19 0 23.2533 0 28.5Z"
          fill="#A259FF"
        />
      </svg>
    ),
  },
  {
    id: 'claude',
    name: 'Claude AI',
    role: 'UX Reasoning & React/Tailwind Builds',
    category: 'AI',
    accent: '#D97757',
    ring: 'inner',
    angleDeg: 90,
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
        <path
          d="M12 2.2l1.65 5.45 4.4-3.6-1.9 5.38 5.65.47-4.85 2.95 4.25 3.77-5.57-1.08.92 5.61L12 16.9l-4.55 4.25.92-5.61-5.57 1.08 4.25-3.77L2.2 9.9l5.65-.47L5.95 4.05l4.4 3.6L12 2.2z"
          fill="#D97757"
        />
      </svg>
    ),
  },
  {
    id: 'framer',
    name: 'Framer',
    role: 'Interactive Motion & Web Prototypes',
    category: 'Design',
    accent: '#00AAFF',
    ring: 'inner',
    angleDeg: 180,
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
        <path d="M5 2h14v6.67h-7L5 2z" fill="#00AAFF" />
        <path d="M5 8.67h7l7 6.66H5V8.67z" fill="#FFFFFF" />
        <path d="M5 15.33h7V22l-7-6.67z" fill="#0055FF" />
      </svg>
    ),
  },
  {
    id: 'gemini',
    name: 'Gemini',
    role: 'Multimodal Ideation & Design Synthesis',
    category: 'AI',
    accent: '#6E8CFF',
    ring: 'inner',
    angleDeg: 270,
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="geminiGrad" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
            <stop stopColor="#00A3FE" />
            <stop offset="0.52" stopColor="#8B5CF6" />
            <stop offset="1" stopColor="#FC1D95" />
          </linearGradient>
        </defs>
        <path
          d="M12 2c.6 5.2 4.8 9.4 10 10-5.2.6-9.4 4.8-10 10-.6-5.2-4.8-9.4-10-10 5.2-.6 9.4-4.8 10-10z"
          fill="url(#geminiGrad)"
        />
      </svg>
    ),
  },

  // Outer ring (8 complementary design & AI tools)
  {
    id: 'figjam',
    name: 'FigJam',
    role: 'User Flows, Workshops & Journey Maps',
    category: 'Design',
    accent: '#9747FF',
    ring: 'outer',
    angleDeg: 0,
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="4" fill="#9747FF" fillOpacity="0.2" stroke="#A259FF" strokeWidth="1.6" />
        <path d="M8 15c1.2-3.2 2.8-5.2 4.4-5.2 1.4 0 .8 3.6 2.2 3.6 1 0 1.6-1.4 2.1-3" stroke="#E9D5FF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="16.2" cy="7.5" r="1.4" fill="#0ACF83" />
      </svg>
    ),
  },
  {
    id: 'photoshop',
    name: 'Photoshop',
    role: 'Visual Compositing & Marketing Creatives',
    category: 'Design',
    accent: '#31A8FF',
    ring: 'outer',
    angleDeg: 45,
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
        <rect x="1.5" y="1.5" width="21" height="21" rx="4.5" fill="#001E36" stroke="#31A8FF" strokeWidth="1.5" />
        <text
          x="12"
          y="15.8"
          textAnchor="middle"
          fill="#31A8FF"
          fontSize="10.2"
          fontWeight="700"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          Ps
        </text>
      </svg>
    ),
  },
  {
    id: 'lovable',
    name: 'Lovable AI',
    role: 'AI-Assisted App Prototyping & Builds',
    category: 'AI',
    accent: '#FC1D95',
    ring: 'outer',
    angleDeg: 90,
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="lovableGrad" x1="3" y1="3" x2="21" y2="21" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FF7A18" />
            <stop offset="0.5" stopColor="#FC1D95" />
            <stop offset="1" stopColor="#6366F1" />
          </linearGradient>
        </defs>
        <path
          d="M12 20.5c-.4 0-.8-.14-1.12-.4C6.5 16.55 3 13.4 3 9.4A4.9 4.9 0 017.9 4.5c1.66 0 3.18.84 4.1 2.13a4.99 4.99 0 014.1-2.13A4.9 4.9 0 0121 9.4c0 4-3.5 7.15-7.88 10.7-.32.26-.72.4-1.12.4z"
          fill="url(#lovableGrad)"
        />
      </svg>
    ),
  },
  {
    id: 'illustrator',
    name: 'Illustrator',
    role: 'Logos, Icons & Vector Brand Systems',
    category: 'Design',
    accent: '#FF9A00',
    ring: 'outer',
    angleDeg: 135,
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
        <rect x="1.5" y="1.5" width="21" height="21" rx="4.5" fill="#330000" stroke="#FF9A00" strokeWidth="1.5" />
        <text
          x="12"
          y="15.8"
          textAnchor="middle"
          fill="#FF9A00"
          fontSize="10.2"
          fontWeight="700"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          Ai
        </text>
      </svg>
    ),
  },
  {
    id: 'chatgpt',
    name: 'ChatGPT',
    role: 'UX Copy, Research & Problem Framing',
    category: 'AI',
    accent: '#10A37F',
    ring: 'outer',
    angleDeg: 180,
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
        <path
          d="M20.2 10.3a4.8 4.8 0 00-.42-3.95 4.86 4.86 0 00-5.22-2.32A4.82 4.82 0 0010.92 2.4a4.87 4.87 0 00-4.63 3.36A4.85 4.85 0 003.05 8.1a4.87 4.87 0 00.6 5.7 4.8 4.8 0 00.42 3.95 4.86 4.86 0 005.22 2.32 4.82 4.82 0 003.64 1.63 4.87 4.87 0 004.63-3.36 4.85 4.85 0 003.24-2.34 4.87 4.87 0 00-.6-5.7z"
          stroke="#10A37F"
          strokeWidth="1.5"
          fill="#10A37F"
          fillOpacity="0.16"
        />
        <polygon
          points="12,7.4 16,9.7 16,14.3 12,16.6 8,14.3 8,9.7"
          stroke="#D1FAE5"
          strokeWidth="1.35"
          fill="none"
        />
      </svg>
    ),
  },
  {
    id: 'xd',
    name: 'Adobe XD',
    role: 'Wireframing & Clickable Flows',
    category: 'Design',
    accent: '#FF61F6',
    ring: 'outer',
    angleDeg: 225,
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
        <rect x="1.5" y="1.5" width="21" height="21" rx="4.5" fill="#470137" stroke="#FF61F6" strokeWidth="1.5" />
        <text
          x="12"
          y="15.8"
          textAnchor="middle"
          fill="#FF61F6"
          fontSize="10"
          fontWeight="700"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          Xd
        </text>
      </svg>
    ),
  },
  {
    id: 'google-ai',
    name: 'Google Search AI',
    role: 'Market Insights & Competitor Research',
    category: 'AI',
    accent: '#4285F4',
    ring: 'outer',
    angleDeg: 270,
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
        <path
          d="M21 12.2c0-.64-.06-1.26-.17-1.85H12v3.5h5.04a4.31 4.31 0 01-1.87 2.83v2.35h3.02C19.96 17.4 21 15.02 21 12.2z"
          fill="#4285F4"
        />
        <path
          d="M12 21.4c2.53 0 4.65-.84 6.2-2.27l-3.02-2.35c-.84.56-1.91.9-3.18.9-2.44 0-4.51-1.65-5.25-3.87H3.63v2.43A9.4 9.4 0 0012 21.4z"
          fill="#34A853"
        />
        <path
          d="M6.75 13.81A5.64 5.64 0 016.45 12c0-.63.11-1.24.3-1.81V7.76H3.63A9.4 9.4 0 002.6 12c0 1.52.36 2.95 1.03 4.24l3.12-2.43z"
          fill="#FBBC05"
        />
        <path
          d="M12 6.32c1.38 0 2.61.47 3.58 1.4l2.69-2.69C16.64 3.51 14.53 2.6 12 2.6a9.4 9.4 0 00-8.37 5.16l3.12 2.43C7.49 7.97 9.56 6.32 12 6.32z"
          fill="#EA4335"
        />
        <path
          d="M19.3 2.5l.55 1.75 1.75.55-1.75.55-.55 1.75-.55-1.75-1.75-.55 1.75-.55.55-1.75z"
          fill="#00A3FE"
        />
      </svg>
    ),
  },
  {
    id: 'sketch',
    name: 'Sketch',
    role: 'Vector UI Symbols & Layout Craft',
    category: 'Design',
    accent: '#FDB300',
    ring: 'outer',
    angleDeg: 315,
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
        <path d="M12 21L2.2 9.4 6.5 3.6h11l4.3 5.8L12 21z" fill="#EA6C00" />
        <path d="M12 21L7.3 9.4h9.4L12 21z" fill="#FDAD00" />
        <path d="M12 3.6L7.3 9.4h9.4L12 3.6z" fill="#FEEEB7" />
        <path d="M2.2 9.4h5.1L6.5 3.6 2.2 9.4z" fill="#FDD231" />
        <path d="M21.8 9.4h-5.1l.8-5.8 4.3 5.8z" fill="#FDD231" />
      </svg>
    ),
  },
];

const INNER_TOOLS = TOOLS.filter((t) => t.ring === 'inner');
const OUTER_TOOLS = TOOLS.filter((t) => t.ring === 'outer');

export const FigmaShowcase: React.FC = () => {
  const [viewMode, setViewMode] = useState<'orbit' | 'cluster'>('orbit');
  const [activeId, setActiveId] = useState<ToolId>('figma');

  const activeTool = TOOLS.find((t) => t.id === activeId) ?? TOOLS[0];

  const getOrbitPosition = (angleDeg: number, radiusPct: number) => {
    const rad = ((angleDeg - 90) * Math.PI) / 180;
    return {
      left: `${50 + Math.cos(rad) * radiusPct}%`,
      top: `${50 + Math.sin(rad) * radiusPct}%`,
    };
  };

  return (
    <div className="flex flex-col items-center justify-center py-2">
      {/* Mode toggle: Orbit / Cluster */}
      <div
        className="mb-4 inline-flex items-center gap-1 rounded-full border border-[#1F1F2E] bg-[#0A0A0F] p-1"
        role="group"
        aria-label="Tool showcase layout"
      >
        <button
          type="button"
          onClick={() => setViewMode('orbit')}
          className={`whitespace-nowrap rounded-full px-3.5 py-1 text-[11px] font-semibold transition-colors ${
            viewMode === 'orbit'
              ? 'bg-[#00A3FE] text-[#020617]'
              : 'text-[#A1A1AA] hover:text-white'
          }`}
        >
          Orbit
        </button>
        <button
          type="button"
          onClick={() => setViewMode('cluster')}
          className={`whitespace-nowrap rounded-full px-3.5 py-1 text-[11px] font-semibold transition-colors ${
            viewMode === 'cluster'
              ? 'bg-[#FC1D95] text-white'
              : 'text-[#A1A1AA] hover:text-white'
          }`}
        >
          Cluster
        </button>
      </div>

      {viewMode === 'orbit' ? (
        /* Interactive dual-ring rotating orbital constellation */
        <div className="orbit-paused relative flex aspect-square w-full max-w-[308px] items-center justify-center sm:max-w-[330px]">
          {/* Dual-tone neon ambient halo */}
          <div
            className="animate-glow-breath pointer-events-none absolute -left-2 top-8 h-40 w-40 rounded-full blur-[68px]"
            style={{ backgroundColor: '#00A3FE' }}
          />
          <div
            className="animate-glow-breath-delayed pointer-events-none absolute -right-2 bottom-8 h-40 w-40 rounded-full blur-[68px]"
            style={{ backgroundColor: '#FC1D95' }}
          />

          {/* Outer orbit track */}
          <div
            className="pointer-events-none absolute h-[88%] w-[88%] rounded-full border border-dashed border-[#26263a]"
            aria-hidden="true"
          />

          {/* Inner orbit track */}
          <div
            className="pointer-events-none absolute h-[54%] w-[54%] rounded-full border border-[#1F1F2E]"
            aria-hidden="true"
          />

          {/* Outer rotating ring with 8 upright logos */}
          <div className="animate-orbit-outer absolute inset-0">
            {OUTER_TOOLS.map((tool) => {
              const isSelected = activeId === tool.id;
              return (
                <div
                  key={tool.id}
                  className="absolute -translate-x-1/2 -translate-y-1/2"
                  style={getOrbitPosition(tool.angleDeg, 44)}
                >
                  <button
                    type="button"
                    onMouseEnter={() => setActiveId(tool.id)}
                    onFocus={() => setActiveId(tool.id)}
                    onClick={() => setActiveId(tool.id)}
                    aria-label={tool.name}
                    title={tool.name}
                    style={{
                      borderColor: isSelected ? tool.accent : '#1F1F2E',
                      boxShadow: isSelected
                        ? `0 0 18px -2px ${tool.accent}88`
                        : '0 8px 20px rgba(0,0,0,0.65)',
                    }}
                    className="animate-orbit-outer-item flex h-10 w-10 items-center justify-center rounded-xl border bg-[#0A0A0F]/95 backdrop-blur-sm transition-transform duration-200 hover:scale-125 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00A3FE] sm:h-11 sm:w-11"
                  >
                    {tool.icon}
                  </button>
                </div>
              );
            })}
          </div>

          {/* Inner counter-rotating ring with 4 upright logos */}
          <div className="animate-orbit-inner absolute inset-0">
            {INNER_TOOLS.map((tool) => {
              const isSelected = activeId === tool.id;
              return (
                <div
                  key={tool.id}
                  className="absolute -translate-x-1/2 -translate-y-1/2"
                  style={getOrbitPosition(tool.angleDeg, 27)}
                >
                  <button
                    type="button"
                    onMouseEnter={() => setActiveId(tool.id)}
                    onFocus={() => setActiveId(tool.id)}
                    onClick={() => setActiveId(tool.id)}
                    aria-label={tool.name}
                    title={tool.name}
                    style={{
                      borderColor: isSelected ? tool.accent : '#2a2a3f',
                      boxShadow: isSelected
                        ? `0 0 20px -2px ${tool.accent}99`
                        : '0 8px 20px rgba(0,0,0,0.75)',
                    }}
                    className="animate-orbit-inner-item flex h-10 w-10 items-center justify-center rounded-xl border bg-[#0d0d16]/95 backdrop-blur-sm transition-transform duration-200 hover:scale-125 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FC1D95]"
                  >
                    {tool.icon}
                  </button>
                </div>
              );
            })}
          </div>

          {/* Central interactive hub reflecting selected tool */}
          <div
            className="relative z-10 flex h-20 w-20 flex-col items-center justify-center rounded-full border bg-[#0A0A0F] transition-all duration-200 sm:h-24 sm:w-24"
            style={{
              borderColor: `${activeTool.accent}70`,
              boxShadow: `0 0 28px -8px ${activeTool.accent}80, inset 0 0 20px rgba(0,0,0,0.6)`,
            }}
          >
            <div className="scale-110 transition-transform duration-200">{activeTool.icon}</div>
            <span className="mt-1.5 max-w-[74px] truncate text-[9px] font-bold tracking-wide text-white">
              {activeTool.name.replace(' AI', '')}
            </span>
          </div>
        </div>
      ) : (
        /* Interactive pulsating 4×3 bento cluster grid */
        <div className="relative flex w-full max-w-[332px] items-center justify-center rounded-2xl border border-[#1F1F2E] bg-[#06060b]/90 p-4">
          <div
            className="animate-glow-breath pointer-events-none absolute -left-4 -top-4 h-36 w-36 rounded-full blur-3xl"
            style={{ backgroundColor: '#00A3FE' }}
          />
          <div
            className="animate-glow-breath-delayed pointer-events-none absolute -bottom-4 -right-4 h-36 w-36 rounded-full blur-3xl"
            style={{ backgroundColor: '#FC1D95' }}
          />

          <div className="relative z-10 grid w-full grid-cols-4 gap-2.5">
            {TOOLS.map((tool, index) => {
              const isSelected = activeId === tool.id;
              return (
                <button
                  key={tool.id}
                  type="button"
                  onMouseEnter={() => setActiveId(tool.id)}
                  onFocus={() => setActiveId(tool.id)}
                  onClick={() => setActiveId(tool.id)}
                  title={tool.name}
                  aria-label={tool.name}
                  style={{
                    animationDelay: `${index * 260}ms`,
                    borderColor: isSelected ? tool.accent : '#1F1F2E',
                    boxShadow: isSelected
                      ? `0 0 18px -4px ${tool.accent}88`
                      : undefined,
                  }}
                  className="animate-tool-pulse group flex flex-col items-center justify-center rounded-xl border bg-[#0A0A0F] px-1.5 py-2.5 transition-all duration-200 hover:-translate-y-1 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00A3FE]"
                >
                  <div className="transition-transform duration-200 group-hover:scale-110">
                    {tool.icon}
                  </div>
                  <span className="mt-1.5 w-full truncate text-center text-[9px] font-medium text-[#A1A1AA] group-hover:text-white">
                    {tool.name.replace('Google Search AI', 'Google AI').replace('Adobe ', '')}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Dynamic active tool caption */}
      <div className="mt-5 min-h-[48px] text-center">
        <p className="text-sm font-semibold tracking-wide text-white">
          <span style={{ color: activeTool.accent }}>{activeTool.name}</span>
          <span className="mx-1.5 text-[#52525B]" aria-hidden="true">
            ·
          </span>
          <span className="text-xs font-medium text-[#A1A1AA]">{activeTool.category}</span>
        </p>
        <p className="mt-1 text-xs text-[#A1A1AA]">{activeTool.role}</p>
      </div>
    </div>
  );
};
