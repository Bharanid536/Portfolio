import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  Check,
  CheckCircle2,
  Compass,
  Copy,
  GitBranch,
  Image as ImageIcon,
  Layers,
  LayoutGrid,
  Lightbulb,
  Maximize2,
  MousePointerClick,
  Palette,
  Shapes,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Type,
  Wrench,
  X,
  XCircle,
} from 'lucide-react';
import type { ProjectCaseStudy } from '../data/portfolioData';
import {
  PRODUCT_CASE_STUDIES,
  type FlowNodeType,
} from '../data/projectCaseStudiesData';
import { ProjectLogoMark, type ProjectBrandId } from './ProjectLogoMark';

interface ProductCaseStudyViewProps {
  project: ProjectCaseStudy;
  brandId: ProjectBrandId;
}

const NODE_BADGE: Record<
  FlowNodeType,
  { border: string; bg: string; text: string; label: string }
> = {
  entry: {
    border: 'border-[#00A3FE]/55',
    bg: 'rgba(0,163,254,0.14)',
    text: '#67c8ff',
    label: 'Entry',
  },
  screen: {
    border: 'border-[#1F1F2E]',
    bg: 'rgba(255,255,255,0.08)',
    text: '#E4E4E7',
    label: 'Screen',
  },
  decision: {
    border: 'border-[#FC1D95]/55 border-dashed',
    bg: 'rgba(252,29,149,0.14)',
    text: '#ff84c5',
    label: 'Decision',
  },
  action: {
    border: 'border-[#F59E0B]/55',
    bg: 'rgba(245,158,11,0.15)',
    text: '#FBBF24',
    label: 'Action',
  },
  outcome: {
    border: 'border-[#10B981]/55',
    bg: 'rgba(16,185,129,0.15)',
    text: '#34D399',
    label: 'Outcome',
  },
};

export const ProductCaseStudyView: React.FC<ProductCaseStudyViewProps> = ({
  project,
  brandId,
}) => {
  const spec = PRODUCT_CASE_STUDIES[brandId];
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [activePathway, setActivePathway] = useState<string>('all');
  const [selectedNodeId, setSelectedNodeId] = useState<string>(spec.userFlow.defaultNodeId);
  const [zoomedMockupIdx, setZoomedMockupIdx] = useState<number | null>(null);

  // Reset interactive selections cleanly whenever switching projects via Prev/Next
  useEffect(() => {
    setActivePathway('all');
    setSelectedNodeId(PRODUCT_CASE_STUDIES[brandId].userFlow.defaultNodeId);
    setZoomedMockupIdx(null);
    setCopiedHex(null);
  }, [brandId]);

  // Capture Escape when zoomed mockup lightbox is open so parent ProjectModal stays open
  useEffect(() => {
    if (zoomedMockupIdx === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopImmediatePropagation();
        setZoomedMockupIdx(null);
      }
      if (e.key === 'ArrowLeft') {
        e.stopImmediatePropagation();
        setZoomedMockupIdx((prev) =>
          prev === null ? prev : (prev - 1 + spec.mockups.length) % spec.mockups.length,
        );
      }
      if (e.key === 'ArrowRight') {
        e.stopImmediatePropagation();
        setZoomedMockupIdx((prev) =>
          prev === null ? prev : (prev + 1) % spec.mockups.length,
        );
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [zoomedMockupIdx, spec.mockups.length]);

  const handleCopy = (hex: string) => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(hex).catch(() => {});
    }
    setCopiedHex(hex);
    window.setTimeout(() => {
      setCopiedHex((prev) => (prev === hex ? null : prev));
    }, 1400);
  };

  const selectedNode = useMemo(
    () =>
      spec.userFlow.nodes.find((node) => node.id === selectedNodeId) ??
      spec.userFlow.nodes[0],
    [selectedNodeId, spec.userFlow.nodes],
  );

  const zoomedMockup =
    zoomedMockupIdx !== null ? spec.mockups[zoomedMockupIdx] ?? null : null;

  return (
    <div className="space-y-9">
      {/* 01. Overview & Role */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center gap-3 text-xs text-[#A1A1AA]">
          <span
            className="font-semibold uppercase tracking-[0.14em]"
            style={{ color: spec.accent }}
          >
            01. Overview &amp; Role
          </span>
          <span aria-hidden="true">·</span>
          <span>{project.platform}</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono tabular-nums">{project.timeline}</span>
        </div>

        <p className="text-sm leading-relaxed text-[#E4E4E7] sm:text-[15px]">
          {project.overview}
        </p>

        {project.roleSummary && (
          <div className="rounded-xl border border-[#1F1F2E] bg-black/55 px-4 py-3.5 text-xs leading-relaxed text-[#D4D4D8] sm:text-[13px]">
            <div className="flex items-start gap-2.5">
              <Layers className="mt-0.5 h-4 w-4 shrink-0" style={{ color: spec.accent }} />
              <div>
                <span className="font-semibold text-white">Role ({project.role}): </span>
                <span>{project.roleSummary}</span>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* 02. Modules & UX Challenge / Solution */}
      <section className="space-y-5 border-t border-[#1F1F2E] pt-7">
        {project.modules && project.modules.length > 0 && (
          <div>
            <div
              className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em]"
              style={{ color: spec.secondaryAccent }}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              <span>02. {project.modulesLabel || 'Key Modules & Screens'}</span>
            </div>
            <div className="mt-3.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
              {project.modules.map((item, idx) => (
                <div
                  key={item}
                  className="flex items-center gap-2.5 rounded-xl border border-[#1F1F2E] bg-black/55 px-3.5 py-2.5 text-xs font-medium text-[#E4E4E7]"
                >
                  <span
                    className="h-1.5 w-1.5 shrink-0 rounded-full"
                    style={{
                      backgroundColor: idx % 2 === 0 ? spec.accent : spec.secondaryAccent,
                    }}
                  />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-[#1F1F2E] bg-black/55 p-4 sm:p-5">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#FC1D95]">
              <ShieldAlert className="h-3.5 w-3.5" />
              <span>UX Challenge</span>
            </div>
            <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
              {project.challenge}
            </p>
          </div>

          <div className="rounded-xl border border-[#1F1F2E] bg-black/55 p-4 sm:p-5">
            <div
              className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em]"
              style={{ color: spec.accent }}
            >
              <Lightbulb className="h-3.5 w-3.5" />
              <span>Solution Approach</span>
            </div>
            <ul className="mt-2.5 space-y-2">
              {project.solution.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-xs leading-relaxed text-[#D4D4D8] sm:text-[13px]"
                >
                  <span
                    className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                    style={{ backgroundColor: spec.accent }}
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 03. Tailored Product Visuals & Mockups */}
      <section className="border-t border-[#1F1F2E] pt-7">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div
            className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em]"
            style={{ color: spec.accent }}
          >
            <ImageIcon className="h-3.5 w-3.5" />
            <span>03. Product Mockups &amp; Brand Visuals</span>
          </div>
          <span className="text-xs text-[#A1A1AA]">Click any mockup to inspect full size</span>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
          {spec.mockups.map((mockup, idx) => (
            <button
              key={mockup.src}
              type="button"
              onClick={() => setZoomedMockupIdx(idx)}
              className="group overflow-hidden rounded-2xl border border-[#1F1F2E] bg-black/60 text-left transition-all duration-300 hover:border-[#00A3FE]/65 hover:shadow-[0_14px_34px_-16px_rgba(0,163,254,0.6)] focus-visible:outline-2 focus-visible:outline-[#00A3FE]"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#050508]">
                <img
                  src={mockup.src}
                  alt={mockup.title}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/15 opacity-75 transition-opacity group-hover:opacity-100" />
                <span
                  className="absolute top-3 left-3 rounded-full border border-white/15 bg-black/75 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.12em] backdrop-blur-sm"
                  style={{ color: spec.accent }}
                >
                  {mockup.badge}
                </span>
                <span className="absolute right-3 bottom-3 flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-black/75 text-white opacity-0 transition-opacity group-hover:opacity-100">
                  <Maximize2 className="h-3.5 w-3.5" />
                </span>
              </div>
              <div className="p-4">
                <h4 className="text-sm font-bold text-white">{mockup.title}</h4>
                <p className="mt-1 text-xs leading-relaxed text-[#A1A1AA]">{mockup.caption}</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 04. Dedicated Design System */}
      <section className="space-y-6 border-t border-[#1F1F2E] pt-7">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#FC1D95]">
              04. Design System
            </p>
            <h3 className="mt-1 text-xl font-bold tracking-tight text-white sm:text-2xl">
              {project.title} Visual Tokens &amp;{' '}
              <span style={{ color: spec.accent }}>Guidelines</span>
            </h3>
          </div>
          <span className="font-mono text-[11px] text-[#A1A1AA]">
            Click any color swatch to copy its HEX code
          </span>
        </div>

        {/* Color Palette */}
        <div className="rounded-2xl border border-[#1F1F2E] bg-black/45 p-4 sm:p-5">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em]" style={{ color: spec.accent }}>
            <Palette className="h-4 w-4" />
            <span>Color Palette — Brand &amp; Semantic Tokens</span>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {spec.brandPalette.map((swatch) => {
              const isCopied = copiedHex === swatch.hex;
              return (
                <button
                  key={swatch.hex}
                  type="button"
                  onClick={() => handleCopy(swatch.hex)}
                  className="group overflow-hidden rounded-xl border border-[#1F1F2E] bg-[#0A0A0F] text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-white/30"
                >
                  <div
                    className="flex h-20 items-end justify-between p-3"
                    style={{ backgroundColor: swatch.hex }}
                  >
                    <span
                      className="font-mono text-xs font-bold"
                      style={{ color: swatch.lightText ? '#FFFFFF' : '#0B0F17' }}
                    >
                      {swatch.hex}
                    </span>
                    <span
                      className="flex h-6 w-6 items-center justify-center rounded"
                      style={{
                        backgroundColor: swatch.lightText
                          ? 'rgba(255,255,255,0.18)'
                          : 'rgba(11,15,23,0.14)',
                        color: swatch.lightText ? '#FFFFFF' : '#0B0F17',
                      }}
                    >
                      {isCopied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                    </span>
                  </div>
                  <div className="p-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate text-xs font-bold text-white">{swatch.name}</span>
                      <span className="font-mono text-[10px]" style={{ color: spec.accent }}>
                        {isCopied ? 'Copied!' : swatch.token}
                      </span>
                    </div>
                    <div className="mt-0.5 font-mono text-[10px] text-[#71717A]">
                      RGB ({swatch.rgb})
                    </div>
                    <p className="mt-1 text-[11px] leading-snug text-[#A1A1AA]">{swatch.role}</p>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="mt-3 grid grid-cols-2 gap-2.5 lg:grid-cols-4">
            {spec.uiPalette.map((swatch) => {
              const isCopied = copiedHex === swatch.hex;
              return (
                <button
                  key={swatch.hex}
                  type="button"
                  onClick={() => handleCopy(swatch.hex)}
                  className="flex items-center gap-2.5 rounded-xl border border-[#1F1F2E] bg-[#0A0A0F] p-2.5 text-left transition-colors hover:border-white/25"
                >
                  <span
                    className="h-8 w-8 shrink-0 rounded-lg border border-white/15"
                    style={{ backgroundColor: swatch.hex }}
                  />
                  <div className="min-w-0">
                    <div className="truncate text-[11px] font-bold text-white">{swatch.name}</div>
                    <div className="font-mono text-[10px] text-[#D4D4D8]">
                      {isCopied ? 'Copied!' : swatch.hex}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2 border-t border-[#1F1F2E] pt-4 lg:grid-cols-4">
            {spec.contrastPairs.map((pair) => (
              <div
                key={pair.label}
                className="flex items-center justify-between gap-2 rounded-lg border border-[#1F1F2E] bg-[#0A0A0F] px-2.5 py-2"
              >
                <div className="flex min-w-0 items-center gap-2">
                  <span
                    className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded text-[10px] font-bold"
                    style={{
                      backgroundColor: pair.bg,
                      color: pair.fg,
                      border: '1px solid #2A2A2E',
                    }}
                  >
                    Aa
                  </span>
                  <div className="min-w-0">
                    <div className="truncate text-[10px] font-medium text-[#E4E4E7]">
                      {pair.label}
                    </div>
                    <div className="font-mono text-[9px] text-[#71717A]">{pair.ratio}</div>
                  </div>
                </div>
                <span className="shrink-0 rounded bg-[#10B981]/15 px-1.5 py-0.5 font-mono text-[9px] font-bold text-[#34D399]">
                  {pair.grade}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Typography */}
        <div className="rounded-2xl border border-[#1F1F2E] bg-black/45 p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#FC1D95]">
              <Type className="h-4 w-4" />
              <span>Typography — {spec.fontName}</span>
            </div>
            <span className="font-mono text-[10px] text-[#A1A1AA]">{spec.fontSubtitle}</span>
          </div>

          <div
            className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-12"
            style={{ fontFamily: spec.fontFamily }}
          >
            <div className="flex flex-col justify-between rounded-xl border border-[#1F1F2E] bg-[#0A0A0F] p-4 lg:col-span-4">
              <div>
                <div
                  className="text-5xl font-extrabold leading-none tracking-tight sm:text-6xl"
                  style={{ color: spec.accent }}
                >
                  Aa
                </div>
                <div className="mt-2.5 text-lg font-bold text-white">{spec.fontName}</div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#A1A1AA]">{spec.fontNote}</p>
              </div>
              <div className="mt-4 space-y-1.5 border-t border-[#1F1F2E] pt-3 text-[11px] text-[#D4D4D8]">
                <div className="font-bold tracking-wide">ABCDEFGHIJKLMNOPQRSTUVWXYZ</div>
                <div className="text-[#A1A1AA]">abcdefghijklmnopqrstuvwxyz</div>
                <div className="font-mono text-xs font-bold tabular-nums" style={{ color: spec.secondaryAccent }}>
                  0123456789 · $ · % · + −
                </div>
              </div>
            </div>

            <div className="space-y-2 lg:col-span-8">
              {spec.typeScale.map((row) => (
                <div
                  key={row.role}
                  className="flex flex-col gap-1 rounded-xl border border-[#1F1F2E] bg-[#0A0A0F] px-3.5 py-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
                >
                  <div
                    className={`truncate text-white ${row.sizeClass} ${
                      row.uppercase ? 'uppercase' : ''
                    }`}
                    style={{ fontWeight: row.weight, letterSpacing: row.tracking }}
                  >
                    {row.sample}
                  </div>
                  <div className="shrink-0 sm:text-right">
                    <div className="text-[10px] font-bold" style={{ color: spec.accent }}>
                      {row.role}
                    </div>
                    <div className="font-mono text-[9px] text-[#71717A]">{row.spec}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Iconography */}
        <div className="rounded-2xl border border-[#1F1F2E] bg-black/45 p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em]" style={{ color: spec.accent }}>
              <Shapes className="h-4 w-4" />
              <span>Iconography System</span>
            </div>
            <span className="font-mono text-[10px] text-[#A1A1AA]">
              24px Grid · 1.75px Stroke · Rounded Caps
            </span>
          </div>

          <p className="mt-2.5 text-xs leading-relaxed text-[#A1A1AA]">{spec.iconSpecNote}</p>

          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {spec.iconGroups.map((group) => (
              <div
                key={group.group}
                className="rounded-xl border border-[#1F1F2E] bg-[#0A0A0F] p-3"
              >
                <div className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#A1A1AA]">
                  {group.group}
                </div>
                <div className="mt-2 grid grid-cols-4 gap-1.5">
                  {group.items.map(({ label, Icon }) => (
                    <div
                      key={label}
                      className="flex flex-col items-center gap-1 rounded-lg border border-[#1F1F2E]/80 bg-black/50 py-2"
                    >
                      <Icon className="h-4 w-4 text-[#E4E4E7]" strokeWidth={1.75} />
                      <span className="truncate text-[9px] text-[#A1A1AA]">{label}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Logo Guidelines */}
        <div className="rounded-2xl border border-[#1F1F2E] bg-black/45 p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#FC1D95]">
              <ShieldCheck className="h-4 w-4" />
              <span>Logo Guidelines &amp; Clear Space</span>
            </div>
            <span className="font-mono text-[10px] text-[#A1A1AA]">
              Min Digital: {spec.logo.minDigital}
            </span>
          </div>

          {/* 3 crisp vector lockup showcases */}
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {/* Dark surface lockup + clear-space guides */}
            <div className="relative flex flex-col items-center justify-center rounded-xl border border-[#1F1F2E] bg-[#0A0A0F] px-4 py-7">
              <div
                className="relative flex items-center gap-3 border border-dashed border-white/25 px-5 py-3"
              >
                <span className="absolute -top-3 left-1 font-mono text-[9px] text-[#71717A]">
                  1× X Clear Space
                </span>
                <ProjectLogoMark brand={brandId} size={36} variant="color" />
                <div>
                  <div className="text-sm font-extrabold tracking-[0.08em] text-white">
                    {spec.logo.wordmark}
                  </div>
                  <div className="text-[9px] text-[#A1A1AA]">{spec.logo.tagline}</div>
                </div>
              </div>
              <span className="mt-3 text-[10px] font-medium text-[#71717A]">
                Primary Dark Lockup
              </span>
            </div>

            {/* Light monochrome lockup */}
            <div className="flex flex-col items-center justify-center rounded-xl border border-[#1F1F2E] bg-[#F8FAFC] px-4 py-7">
              <div className="flex items-center gap-3">
                <ProjectLogoMark brand={brandId} size={36} variant="mono-dark" />
                <div>
                  <div className="text-sm font-extrabold tracking-[0.08em] text-[#0F172A]">
                    {spec.logo.wordmark}
                  </div>
                  <div className="text-[9px] text-[#475569]">{spec.logo.tagline}</div>
                </div>
              </div>
              <span className="mt-3 text-[10px] font-medium text-[#64748B]">
                Light / Print Monochrome
              </span>
            </div>

            {/* Standalone app icon / favicon tile */}
            <div className="flex flex-col items-center justify-center rounded-xl border border-[#1F1F2E] bg-[#0A0A0F] px-4 py-7">
              <div
                className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/15 shadow-lg"
                style={{ backgroundColor: spec.logo.iconBg }}
              >
                <ProjectLogoMark
                  brand={brandId}
                  size={brandId === 'pairbirds' ? 34 : 42}
                  variant="color"
                />
              </div>
              <span className="mt-3 text-[10px] font-medium text-[#71717A]">
                App Icon · Min Print {spec.logo.minPrint}
              </span>
            </div>
          </div>

          <p className="mt-3 text-xs leading-relaxed text-[#A1A1AA]">
            <span className="font-semibold text-white">Construction: </span>
            {spec.logo.construction} Clear space: {spec.logo.clearSpace}.
          </p>

          <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
            <div className="rounded-xl border border-[#10B981]/25 bg-[#10B981]/[0.05] p-3.5">
              <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-[#34D399]">
                <CheckCircle2 className="h-3.5 w-3.5" />
                <span>Approved Usage (Do)</span>
              </div>
              <ul className="mt-2 space-y-1.5 text-xs text-[#D4D4D8]">
                {spec.logo.dos.map((rule) => (
                  <li key={rule}>• {rule}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-[#EF4444]/25 bg-[#EF4444]/[0.05] p-3.5">
              <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-[#F87171]">
                <XCircle className="h-3.5 w-3.5" />
                <span>Avoid (Don&apos;t)</span>
              </div>
              <ul className="mt-2 space-y-1.5 text-xs text-[#D4D4D8]">
                {spec.logo.donts.map((rule) => (
                  <li key={rule}>• {rule}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 05. Modular Interactive User Flow Diagram */}
      <section className="space-y-5 border-t border-[#1F1F2E] pt-7">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em]" style={{ color: spec.accent }}>
              05. Modular User Flow Diagram
            </p>
            <h3 className="mt-1 text-xl font-bold tracking-tight text-white sm:text-2xl">
              Navigation, Interactions &amp; Key Pathways
            </h3>
          </div>
          <p className="max-w-md text-xs text-[#A1A1AA] sm:text-right">{spec.userFlow.subtitle}</p>
        </div>

        {/* Pathway Filter Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#1F1F2E] bg-black/50 p-3">
          <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Filter user flow pathway">
            {spec.userFlow.tabs.map((tab) => {
              const active = activePathway === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActivePathway(tab.id)}
                  className={`whitespace-nowrap rounded-full px-3 py-1.5 text-[11px] font-semibold transition-all ${
                    active
                      ? 'bg-[#00A3FE] text-[#020617]'
                      : 'border border-[#1F1F2E] bg-[#0A0A0F] text-[#A1A1AA] hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-3 text-[10px] text-[#A1A1AA]">
            {[
              { color: '#00A3FE', label: 'Entry' },
              { color: '#E4E4E7', label: 'Screen' },
              { color: '#FC1D95', label: 'Decision' },
              { color: '#F59E0B', label: 'Action' },
              { color: '#10B981', label: 'Outcome' },
            ].map((item) => (
              <span key={item.label} className="inline-flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: item.color }} />
                {item.label}
              </span>
            ))}
          </div>
        </div>

        {/* 4-Stage Modular Flow Grid */}
        <div className="grid grid-cols-1 gap-3.5 lg:grid-cols-4">
          {spec.userFlow.stages.map((stageInfo, stageIdx) => {
            const stageNodes = spec.userFlow.nodes.filter((n) => n.stage === stageInfo.stage);
            return (
              <div key={stageInfo.stage} className="relative flex flex-col">
                {stageIdx < spec.userFlow.stages.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-3 top-1/2 z-10 hidden h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full border border-[#1F1F2E] bg-black text-[#71717A] lg:flex"
                  >
                    <ArrowRight className="h-3 w-3" />
                  </div>
                )}

                <div className="flex h-full flex-col rounded-xl border border-[#1F1F2E] bg-black/50 p-3.5">
                  <div className="border-b border-[#1F1F2E] pb-2.5">
                    <div
                      className="font-mono text-[10px] font-bold uppercase tracking-[0.12em]"
                      style={{ color: stageInfo.accent }}
                    >
                      {stageInfo.title}
                    </div>
                    <div className="mt-0.5 text-[10px] text-[#71717A]">{stageInfo.subtitle}</div>
                  </div>

                  <div className="mt-3 flex flex-1 flex-col gap-2">
                    {stageNodes.map((node) => {
                      const badge = NODE_BADGE[node.type];
                      const highlighted =
                        activePathway === 'all' || node.pathways.includes(activePathway);
                      const isSelected = selectedNodeId === node.id;

                      return (
                        <button
                          key={node.id}
                          type="button"
                          onClick={() => setSelectedNodeId(node.id)}
                          className={`group rounded-xl border p-2.5 text-left transition-all ${
                            badge.border
                          } ${
                            isSelected
                              ? 'bg-[#14141f] ring-2 ring-[#00A3FE]/65'
                              : 'bg-[#0A0A0F] hover:bg-[#12121b]'
                          } ${highlighted ? 'opacity-100' : 'opacity-30 hover:opacity-80'}`}
                        >
                          <div className="flex items-center justify-between gap-1">
                            <span
                              className="rounded px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase"
                              style={{ backgroundColor: badge.bg, color: badge.text }}
                            >
                              {badge.label}
                            </span>
                            <MousePointerClick
                              className={`h-3 w-3 ${
                                isSelected ? 'text-[#00A3FE] opacity-100' : 'text-[#52525B] opacity-0 group-hover:opacity-100'
                              }`}
                            />
                          </div>
                          <div className="mt-1.5 text-xs font-bold text-white">{node.label}</div>
                          <div className="text-[10px] text-[#A1A1AA]">{node.sublabel}</div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {stageIdx < spec.userFlow.stages.length - 1 && (
                  <div className="my-1 flex justify-center lg:hidden" aria-hidden="true">
                    <ArrowDown className="h-3.5 w-3.5 text-[#52525B]" />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Clickable Node Inspector */}
        <div className="rounded-xl border border-[#1F1F2E] bg-[#06060a] p-4 sm:p-5">
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <div className="flex flex-wrap items-center gap-2 text-[11px]">
                <GitBranch className="h-3.5 w-3.5" style={{ color: spec.accent }} />
                <span className="font-mono uppercase tracking-[0.12em]" style={{ color: spec.accent }}>
                  Node Inspector · Stage 0{selectedNode.stage}
                </span>
              </div>
              <h4 className="mt-1.5 text-lg font-bold text-white">{selectedNode.label}</h4>
              <p className="mt-1.5 text-xs leading-relaxed text-[#D4D4D8] sm:text-[13px]">
                {selectedNode.purpose}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7 lg:border-l lg:border-[#1F1F2E] lg:pl-5">
              <div>
                <div className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#FC1D95]">
                  Key Interactions
                </div>
                <ul className="mt-2 space-y-1.5">
                  {selectedNode.interactions.map((interaction) => (
                    <li
                      key={interaction}
                      className="flex items-start gap-2 text-xs text-[#D4D4D8]"
                    >
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#00A3FE]" />
                      <span>{interaction}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <div className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-[0.12em]" style={{ color: spec.secondaryAccent }}>
                  <Compass className="h-3.5 w-3.5" />
                  <span>Next Pathways</span>
                </div>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {selectedNode.next.map((nextId) => {
                    const target = spec.userFlow.nodes.find((n) => n.id === nextId);
                    if (!target) return null;
                    return (
                      <button
                        key={nextId}
                        type="button"
                        onClick={() => setSelectedNodeId(nextId)}
                        className="inline-flex items-center gap-1 rounded-lg border border-[#1F1F2E] bg-black px-2.5 py-1.5 text-[11px] font-medium text-white transition-colors hover:border-[#00A3FE]/65 hover:text-[#00A3FE]"
                      >
                        <span>{target.label}</span>
                        <ArrowRight className="h-3 w-3" />
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 06. Contribution & Handoff Summary */}
      <section className="border-t border-[#1F1F2E] pt-7">
        <div className="gradient-border-panel rounded-2xl p-5 sm:p-6">
          <div
            className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em]"
            style={{ color: spec.secondaryAccent }}
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>06. {project.contributionHeading || 'What was your contribution?'}</span>
          </div>

          {project.contributionSummary && (
            <p className="mt-3 text-sm leading-relaxed text-[#E4E4E7] sm:text-[15px]">
              {project.contributionSummary}
            </p>
          )}

          <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
            {project.contributions && project.contributions.length > 0 && (
              <div>
                <h4 className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#A1A1AA]">
                  Key Deliverables
                </h4>
                <ul className="mt-2.5 space-y-2">
                  {project.contributions.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-xs leading-relaxed text-[#D4D4D8] sm:text-[13px]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-3.5 w-3.5 shrink-0"
                        style={{ color: spec.accent }}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div>
              <h4 className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#A1A1AA]">
                Outcomes &amp; Handoff
              </h4>
              <ul className="mt-2.5 space-y-2">
                {project.outcomes.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-xs leading-relaxed text-[#D4D4D8] sm:text-[13px]"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-3.5 w-3.5 shrink-0"
                      style={{ color: spec.secondaryAccent }}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#1F1F2E] pt-4 text-xs text-[#A1A1AA]">
            <div className="flex items-center gap-2">
              <Wrench className="h-3.5 w-3.5" style={{ color: spec.accent }} />
              <span className="font-medium text-white">Tools:</span>
              <span>{project.tools.join(' · ')}</span>
            </div>
            <span className="font-mono text-[11px] tabular-nums" style={{ color: spec.accent }}>
              {project.scope}
            </span>
          </div>
        </div>
      </section>

      {/* Mockup Lightbox */}
      {zoomedMockup && (
        <div
          className="animate-modal-backdrop fixed inset-0 z-[70] flex items-center justify-center bg-black/92 p-3 backdrop-blur-md sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={zoomedMockup.title}
          onClick={() => setZoomedMockupIdx(null)}
        >
          <div
            className="animate-modal-panel relative max-w-[1320px] w-full overflow-hidden rounded-2xl border border-[#1F1F2E] bg-[#0A0A0F] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-[#1F1F2E] px-5 py-3.5">
              <div>
                <div className="text-[10px] font-bold uppercase tracking-[0.14em]" style={{ color: spec.accent }}>
                  {zoomedMockup.badge}
                </div>
                <div className="text-sm font-bold text-white sm:text-base">{zoomedMockup.title}</div>
              </div>
              <button
                type="button"
                onClick={() => setZoomedMockupIdx(null)}
                aria-label="Close mockup preview"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#1F1F2E] bg-black/70 text-[#A1A1AA] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="bg-[#050508] p-3 sm:p-5">
              <img
                src={zoomedMockup.src}
                alt={zoomedMockup.title}
                referrerPolicy="no-referrer"
                className="mx-auto max-h-[72vh] w-auto max-w-full rounded-lg object-contain"
              />
            </div>
            <div className="border-t border-[#1F1F2E] px-5 py-3 text-center text-xs text-[#D4D4D8]">
              {zoomedMockup.caption}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
