import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Images,
  Maximize2,
  Palette,
  Sparkles,
  X,
} from 'lucide-react';
import {
  BULL_GYM_META,
  GRAPHIC_DESIGN_CATEGORIES,
  GRAPHIC_DESIGN_ITEMS,
  type GraphicDesignCategory,
  type GraphicDesignItem,
} from '../data/graphicDesignData';
import { ScrollReveal } from './ScrollReveal';

export const GraphicDesignGallery: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<GraphicDesignCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const thumbStripRef = useRef<HTMLDivElement | null>(null);

  const categoryCounts = useMemo(() => {
    const counts: Record<GraphicDesignCategory, number> = {
      All: GRAPHIC_DESIGN_ITEMS.length,
      'Brand Identity': 0,
      Packaging: 0,
      Merchandise: 0,
      'Print & Collateral': 0,
      'Posters & Outdoor': 0,
      Presentation: 0,
    };
    GRAPHIC_DESIGN_ITEMS.forEach((item) => {
      counts[item.category] += 1;
    });
    return counts;
  }, []);

  const filteredItems = useMemo(() => {
    if (activeCategory === 'All') return GRAPHIC_DESIGN_ITEMS;
    return GRAPHIC_DESIGN_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const featuredItems = useMemo(
    () => GRAPHIC_DESIGN_ITEMS.filter((item) => item.featured),
    [],
  );

  // In "All" view, showcase the 6 featured hero frames prominently at the top,
  // then render the remaining 28 frames cleanly below so all 34 unique images appear exactly once.
  const gridItems = useMemo(() => {
    if (activeCategory === 'All') {
      return GRAPHIC_DESIGN_ITEMS.filter((item) => !item.featured);
    }
    return filteredItems;
  }, [activeCategory, filteredItems]);

  const lightboxItem: GraphicDesignItem | null =
    lightboxIndex !== null && filteredItems[lightboxIndex]
      ? filteredItems[lightboxIndex]
      : null;

  const openLightbox = (item: GraphicDesignItem) => {
    const idx = filteredItems.findIndex((candidate) => candidate.id === item.id);
    if (idx >= 0) setLightboxIndex(idx);
  };

  const closeLightbox = () => setLightboxIndex(null);

  const showPrev = () => {
    setLightboxIndex((prev) => {
      if (prev === null || filteredItems.length === 0) return prev;
      return (prev - 1 + filteredItems.length) % filteredItems.length;
    });
  };

  const showNext = () => {
    setLightboxIndex((prev) => {
      if (prev === null || filteredItems.length === 0) return prev;
      return (prev + 1) % filteredItems.length;
    });
  };

  // Keyboard navigation & scroll lock when lightbox is open
  useEffect(() => {
    if (lightboxIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopImmediatePropagation();
        closeLightbox();
      }
      if (e.key === 'ArrowLeft') {
        e.stopImmediatePropagation();
        showPrev();
      }
      if (e.key === 'ArrowRight') {
        e.stopImmediatePropagation();
        showNext();
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown, true);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lightboxIndex, filteredItems.length]);

  // Keep the active thumbnail centered in the lightbox strip
  useEffect(() => {
    if (lightboxIndex === null || !thumbStripRef.current) return;
    const activeThumb = thumbStripRef.current.querySelector<HTMLButtonElement>(
      `[data-thumb-index="${lightboxIndex}"]`,
    );
    if (activeThumb) {
      activeThumb.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
  }, [lightboxIndex]);

  return (
    <div id="graphic-design" className="scroll-mt-24">
      <ScrollReveal>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FC1D95]">
              Graphic Design &amp; Brand Identity
            </p>
            <h3 className="mt-2.5 text-balance text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {BULL_GYM_META.brand}{' '}
              <span className="text-[#00A3FE]">Visual Showcase</span>
            </h3>
            <p className="mt-2.5 text-[15px] leading-relaxed text-[#A1A1AA]">
              {BULL_GYM_META.summary}
            </p>
          </div>

          {/* Compact brand metadata strip */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#1F1F2E] bg-[#0A0A0F] px-4 py-2 text-xs font-medium text-[#D4D4D8]">
              <Images className="h-3.5 w-3.5 text-[#00A3FE]" />
              <span className="font-mono tabular-nums text-white">
                {GRAPHIC_DESIGN_ITEMS.length}
              </span>
              <span>Frames</span>
            </div>

            <div className="inline-flex items-center gap-2 rounded-full border border-[#1F1F2E] bg-[#0A0A0F] px-4 py-2 text-xs font-medium text-[#D4D4D8]">
              <Palette className="h-3.5 w-3.5 text-[#FC1D95]" />
              <div className="flex items-center gap-1" aria-label="Bull Gym color palette">
                {BULL_GYM_META.palette.map((hex) => (
                  <span
                    key={hex}
                    title={hex}
                    className="h-3 w-3 rounded-full border border-white/20"
                    style={{ backgroundColor: hex }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </ScrollReveal>

      {/* Prominent Featured Spotlight Bento (shown when "All" is active) */}
      {activeCategory === 'All' && featuredItems.length >= 6 && (
        <div className="mt-10 grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-5">
          {/* Primary extra-large hero visual */}
          <ScrollReveal direction="up" className="lg:col-span-7">
            <button
              type="button"
              onClick={() => openLightbox(featuredItems[0])}
              className="group relative block h-full min-h-[260px] w-full overflow-hidden rounded-2xl border border-[#1F1F2E] bg-[#0A0A0F] text-left transition-all duration-300 hover:border-[#00A3FE]/70 hover:shadow-[0_0_38px_-14px_rgba(0,163,254,0.7)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00A3FE]"
            >
              <div className="aspect-[16/10] h-full w-full overflow-hidden">
                <img
                  src={featuredItems[0].src}
                  alt={`${featuredItems[0].title} — ${BULL_GYM_META.brand}`}
                  loading="eager"
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-6">
                <div className="min-w-0">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#00A3FE]/40 bg-black/70 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#67c8ff] backdrop-blur-sm">
                    <Sparkles className="h-3 w-3" />
                    Featured · {featuredItems[0].category}
                  </span>
                  <h3 className="mt-2.5 text-xl font-bold tracking-tight text-white sm:text-2xl">
                    {featuredItems[0].title}
                  </h3>
                  <p className="mt-1 hidden text-sm text-[#D4D4D8] sm:block">
                    {featuredItems[0].caption}
                  </p>
                </div>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-black/65 text-white transition-colors duration-200 group-hover:border-[#00A3FE] group-hover:bg-[#00A3FE] group-hover:text-black">
                  <Maximize2 className="h-4 w-4" />
                </span>
              </div>
            </button>
          </ScrollReveal>

          {/* Stacked secondary pair */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1 lg:gap-5">
            {featuredItems.slice(1, 3).map((item, idx) => {
              const isBlue = item.accent === 'blue';
              return (
                <ScrollReveal key={item.id} direction="up" delay={idx * 80}>
                  <button
                    type="button"
                    onClick={() => openLightbox(item)}
                    className={`group relative block w-full overflow-hidden rounded-2xl border border-[#1F1F2E] bg-[#0A0A0F] text-left transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00A3FE] ${
                      isBlue
                        ? 'hover:border-[#00A3FE]/70 hover:shadow-[0_0_32px_-14px_rgba(0,163,254,0.65)]'
                        : 'hover:border-[#FC1D95]/70 hover:shadow-[0_0_32px_-14px_rgba(252,29,149,0.65)]'
                    }`}
                  >
                    <div className="aspect-[16/9] w-full overflow-hidden">
                      <img
                        src={item.src}
                        alt={`${item.title} — ${BULL_GYM_META.brand}`}
                        loading="eager"
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                      />
                    </div>
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/15 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 sm:p-5">
                      <div className="min-w-0">
                        <span
                          className="text-[10px] font-bold uppercase tracking-[0.14em]"
                          style={{ color: isBlue ? '#67c8ff' : '#ff84c5' }}
                        >
                          {item.category}
                        </span>
                        <h3 className="mt-1 truncate text-base font-bold text-white sm:text-lg">
                          {item.title}
                        </h3>
                      </div>
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/15 bg-black/65 text-white transition-colors duration-200 group-hover:bg-white group-hover:text-black">
                        <Maximize2 className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </button>
                </ScrollReveal>
              );
            })}
          </div>

          {/* 3-up signature highlight row */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:col-span-12 lg:gap-5">
            {featuredItems.slice(3, 6).map((item, idx) => {
              const isBlue = item.accent === 'blue';
              return (
                <ScrollReveal key={item.id} direction="up" delay={idx * 70}>
                  <button
                    type="button"
                    onClick={() => openLightbox(item)}
                    className={`group relative block w-full overflow-hidden rounded-2xl border border-[#1F1F2E] bg-[#0A0A0F] text-left transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00A3FE] ${
                      isBlue
                        ? 'hover:border-[#00A3FE]/70 hover:shadow-[0_0_30px_-14px_rgba(0,163,254,0.65)]'
                        : 'hover:border-[#FC1D95]/70 hover:shadow-[0_0_30px_-14px_rgba(252,29,149,0.65)]'
                    }`}
                  >
                    <div className="aspect-[16/10] w-full overflow-hidden">
                      <img
                        src={item.src}
                        alt={`${item.title} — ${BULL_GYM_META.brand}`}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                      />
                    </div>
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/15 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4">
                      <div className="min-w-0">
                        <span
                          className="text-[10px] font-bold uppercase tracking-[0.14em]"
                          style={{ color: isBlue ? '#67c8ff' : '#ff84c5' }}
                        >
                          {item.category}
                        </span>
                        <h3 className="mt-1 truncate text-sm font-bold text-white sm:text-base">
                          {item.title}
                        </h3>
                      </div>
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/15 bg-black/65 text-white transition-colors duration-200 group-hover:bg-white group-hover:text-black">
                        <Maximize2 className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </button>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      )}

      {/* Filter Tabs + Slide Count */}
      <div className="mt-10 flex flex-col gap-4 border-t border-[#1F1F2E]/70 pt-6 sm:flex-row sm:items-center sm:justify-between">
        <div
          className="flex flex-wrap items-center gap-2"
          role="tablist"
          aria-label="Filter Bull Gym graphic design slides"
        >
          {GRAPHIC_DESIGN_CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(category)}
                className={`whitespace-nowrap shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all duration-200 ${
                  active
                    ? 'bg-[#00A3FE] text-[#020617] shadow-[0_0_20px_-6px_rgba(0,163,254,0.85)]'
                    : 'border border-[#1F1F2E] bg-[#0A0A0F] text-[#A1A1AA] hover:border-[#00A3FE]/40 hover:text-white'
                }`}
              >
                {category}{' '}
                <span className={active ? 'text-[#020617]/75' : 'text-[#71717A]'}>
                  ({categoryCounts[category]})
                </span>
              </button>
            );
          })}
        </div>

        <p className="font-mono text-xs tabular-nums text-[#A1A1AA]">
          Showing {filteredItems.length} of {GRAPHIC_DESIGN_ITEMS.length} · Click any frame to expand
        </p>
      </div>

      {/* Complete Gallery Grid */}
      <div
        key={activeCategory}
        className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4"
      >
        {gridItems.map((item) => {
          const isBlue = item.accent === 'blue';
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => openLightbox(item)}
              className={`group flex h-full flex-col overflow-hidden rounded-2xl border border-[#1F1F2E] bg-[#0A0A0F] text-left transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00A3FE] ${
                isBlue
                  ? 'hover:-translate-y-1 hover:border-[#00A3FE]/65 hover:shadow-[0_14px_34px_-16px_rgba(0,163,254,0.65)]'
                  : 'hover:-translate-y-1 hover:border-[#FC1D95]/65 hover:shadow-[0_14px_34px_-16px_rgba(252,29,149,0.65)]'
              }`}
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#050508]">
                <img
                  src={item.src}
                  alt={`${item.title} — ${BULL_GYM_META.brand}`}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/25 opacity-60 transition-opacity duration-300 group-hover:opacity-100" />
                <span className="absolute top-3 left-3 rounded-md border border-white/10 bg-black/70 px-2 py-0.5 font-mono text-[10px] font-semibold tabular-nums text-[#E4E4E7] backdrop-blur-sm">
                  #{String(item.slideNumber).padStart(2, '0')}
                </span>
                <span className="absolute right-3 bottom-3 flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-black/70 text-white opacity-0 transition-all duration-200 group-hover:opacity-100">
                  <Maximize2 className="h-3.5 w-3.5" />
                </span>
              </div>

              <div className="flex flex-1 flex-col p-4">
                <span
                  className="text-[10px] font-bold uppercase tracking-[0.14em]"
                  style={{ color: isBlue ? '#67c8ff' : '#ff84c5' }}
                >
                  {item.category}
                </span>
                <h3 className="mt-1.5 text-sm font-bold leading-snug text-white">
                  {item.title}
                </h3>
                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#A1A1AA]">
                  {item.caption}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Fullscreen Lightbox Modal */}
      {lightboxItem && lightboxIndex !== null && (
        <div
          className="animate-modal-backdrop fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-2.5 backdrop-blur-md sm:p-5"
          role="dialog"
          aria-modal="true"
          aria-label={`${lightboxItem.title} — ${BULL_GYM_META.brand}`}
          onClick={closeLightbox}
        >
          <div
            className="animate-modal-panel relative flex max-h-[94vh] w-full max-w-[1440px] flex-col overflow-hidden rounded-2xl border border-[#1F1F2E] bg-[#0A0A0F] shadow-[0_32px_90px_rgba(0,0,0,0.95)]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between gap-4 border-b border-[#1F1F2E] px-4 py-3.5 sm:px-6">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#A1A1AA]">
                  <span
                    className="font-semibold uppercase tracking-[0.14em]"
                    style={{ color: lightboxItem.accent === 'blue' ? '#00A3FE' : '#FC1D95' }}
                  >
                    {lightboxItem.category}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">
                    Slide #{String(lightboxItem.slideNumber).padStart(2, '0')}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums text-white">
                    {String(lightboxIndex + 1).padStart(2, '0')} /{' '}
                    {String(filteredItems.length).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="mt-1 truncate text-base font-bold text-white sm:text-xl">
                  {lightboxItem.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close image preview"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#1F1F2E] bg-black/60 text-[#A1A1AA] transition-colors hover:border-[#FC1D95]/60 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00A3FE]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Stage */}
            <div className="relative flex flex-1 items-center justify-center overflow-hidden bg-[#050508] p-3 sm:p-6">
              <img
                src={lightboxItem.src}
                alt={`${lightboxItem.title} — ${BULL_GYM_META.brand}`}
                className="max-h-[60vh] w-auto max-w-full rounded-lg object-contain shadow-[0_20px_60px_rgba(0,0,0,0.85)] sm:max-h-[64vh]"
              />

              {filteredItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Previous image"
                    className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#1F1F2E] bg-black/80 text-white backdrop-blur-sm transition-colors hover:border-[#00A3FE] hover:text-[#00A3FE] sm:left-5"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next image"
                    className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#1F1F2E] bg-black/80 text-white backdrop-blur-sm transition-colors hover:border-[#00A3FE] hover:text-[#00A3FE] sm:right-5"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            {/* Caption + Thumbnail Strip */}
            <div className="border-t border-[#1F1F2E] bg-black/60 px-4 py-3.5 sm:px-6">
              <p className="text-center text-xs text-[#D4D4D8] sm:text-sm">
                {lightboxItem.caption}
              </p>

              {filteredItems.length > 1 && (
                <div
                  ref={thumbStripRef}
                  className="mt-3 flex items-center gap-2 overflow-x-auto pb-1"
                >
                  {filteredItems.map((item, idx) => {
                    const selected = idx === lightboxIndex;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        data-thumb-index={idx}
                        onClick={() => setLightboxIndex(idx)}
                        aria-label={`View ${item.title}`}
                        className={`relative h-12 w-[76px] shrink-0 overflow-hidden rounded-lg border transition-all duration-150 sm:h-14 sm:w-[88px] ${
                          selected
                            ? 'border-[#00A3FE] ring-2 ring-[#00A3FE]/40'
                            : 'border-[#1F1F2E] opacity-55 hover:opacity-100'
                        }`}
                      >
                        <img
                          src={item.src}
                          alt=""
                          loading="lazy"
                          className="h-full w-full object-cover"
                        />
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
