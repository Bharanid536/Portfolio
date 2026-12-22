import React from 'react';

export type ProjectBrandId = 'focult' | 'nexlif' | 'zmm' | 'pairbirds';

interface ProjectLogoMarkProps {
  brand: ProjectBrandId;
  size?: number;
  variant?: 'color' | 'mono-dark' | 'mono-light';
}

/**
 * Crisp geometric vector logo marks rendered inside each project's Design System
 * Logo Guidelines (clear-space grid, dark/light lockups, and standalone app icon tile).
 */
export const ProjectLogoMark: React.FC<ProjectLogoMarkProps> = ({
  brand,
  size = 40,
  variant = 'color',
}) => {
  if (brand === 'focult') {
    const primary = variant === 'mono-dark' ? '#0B0F17' : variant === 'mono-light' ? '#FFFFFF' : '#00A3FE';
    const secondary = variant === 'mono-dark' ? '#0B0F17' : variant === 'mono-light' ? '#FFFFFF' : '#10B981';
    return (
      <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <rect x="4" y="4" width="40" height="40" rx="12" stroke={primary} strokeWidth="2.8" />
        <path
          d="M11 24H17L21 15L26.5 33L30.5 24H37"
          stroke={secondary}
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="24" cy="24" r="2.2" fill={primary} />
      </svg>
    );
  }

  if (brand === 'nexlif') {
    const primary = variant === 'mono-dark' ? '#0F172A' : variant === 'mono-light' ? '#FFFFFF' : '#F43F5E';
    const secondary = variant === 'mono-dark' ? '#0F172A' : variant === 'mono-light' ? '#FFFFFF' : '#F59E0B';
    return (
      <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <path
          d="M8 22.5L24 9L40 22.5V38C40 39.6569 38.6569 41 37 41H11C9.34315 41 8 39.6569 8 38V22.5Z"
          stroke={primary}
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <path
          d="M17 34V22L31 34V22"
          stroke={secondary}
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (brand === 'zmm') {
    const primary = variant === 'mono-dark' ? '#0F172A' : variant === 'mono-light' ? '#FFFFFF' : '#3B82F6';
    const secondary = variant === 'mono-dark' ? '#0F172A' : variant === 'mono-light' ? '#FFFFFF' : '#8B5CF6';
    return (
      <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <path
          d="M10 14H38L20 34H38"
          stroke={primary}
          strokeWidth="3.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="12" cy="14" r="4" fill={secondary} />
        <circle cx="36" cy="34" r="4" fill={secondary} />
        <circle cx="24" cy="24" r="3" fill={primary} />
      </svg>
    );
  }

  // pairbirds — official uploaded PB bird monogram (125×91 RGBA)
  const filterClass =
    variant === 'mono-dark'
      ? 'brightness-0'
      : variant === 'mono-light'
        ? 'brightness-0 invert'
        : '';
  const heightPx = size;
  const widthPx = Math.round(size * (125 / 91));

  return (
    <img
      src="/assets/aistudio/Artboard_6_4x_1_282a7bf6.png"
      alt="Pairbirds PB logo"
      referrerPolicy="no-referrer"
      style={{ width: widthPx, height: heightPx }}
      className={`shrink-0 object-contain select-none ${filterClass}`}
    />
  );
};
