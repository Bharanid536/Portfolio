import React, { useState } from 'react';
import { ArrowUpRight, Layers } from 'lucide-react';
import type { ProjectCaseStudy } from '../data/portfolioData';
import { JuicryMockup } from './JuicryMockup';

interface ProjectCardProps {
  project: ProjectCaseStudy;
  onSelect: (project: ProjectCaseStudy) => void;
  index?: number;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, onSelect, index = 0 }) => {
  const [imageError, setImageError] = useState(false);
  const isBlue = project.accent === 'blue';

  return (
    <button
      type="button"
      onClick={() => onSelect(project)}
      style={{ animationDelay: `${Math.min(index, 6) * 65}ms` }}
      className={`animate-card-pop group flex h-full w-full flex-col overflow-hidden rounded-2xl border border-[#1F1F2E] bg-[#0A0A0F] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00A3FE] ${
        isBlue ? 'card-neon-hover' : 'card-rose-hover'
      }`}
    >
      {/* Thumbnail preview */}
      <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-[#1F1F2E] bg-[#050508]">
        {project.customVisual === 'juicry' ? (
          <div className="h-full w-full transition-transform duration-300 ease-out group-hover:scale-[1.03]">
            <JuicryMockup compact />
          </div>
        ) : !imageError && project.image ? (
          <img
            src={project.image}
            alt={`${project.title} — ${project.subtitle}`}
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.04]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#00A3FE]/15 via-[#0A0A0F] to-[#FC1D95]/15">
            <Layers className="h-7 w-7 text-[#00A3FE]" />
            <span className="text-xs font-semibold text-white">{project.title}</span>
          </div>
        )}

        {/* Official PB logo badge for Pairbirds */}
        {project.id === 'pairbirds' && (
          <div className="pointer-events-none absolute top-3 left-3 flex items-center justify-center rounded-xl border border-white/15 bg-[#0A0A0F]/85 px-2.5 py-1.5 backdrop-blur-md">
            <img
              src="/assets/aistudio/Artboard_6_4x_1_282a7bf6.png"
              alt="Pairbirds PB logo"
              referrerPolicy="no-referrer"
              className="h-5 w-auto object-contain"
            />
          </div>
        )}

        {/* Subtle bottom scrim on hover */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/70 to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100" />
      </div>

      {/* Card body */}
      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div className="flex items-start justify-between gap-3">
            <h3 className="text-base font-bold tracking-tight text-white transition-colors group-hover:text-white">
              {project.title}
            </h3>
            <ArrowUpRight
              className={`h-4 w-4 shrink-0 text-[#52525B] transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 ${
                isBlue ? 'group-hover:text-[#00A3FE]' : 'group-hover:text-[#FC1D95]'
              }`}
            />
          </div>
          <p className="mt-1.5 text-sm leading-snug text-[#A1A1AA]">{project.subtitle}</p>
        </div>

        <div className="mt-4 flex items-center justify-between gap-2 pt-3 border-t border-[#1F1F2E]/80">
          <span
            className="inline-flex items-center whitespace-nowrap rounded-full px-2.5 py-0.5 text-[11px] font-medium"
            style={{
              border: `1px solid ${isBlue ? 'rgba(0, 163, 254, 0.55)' : 'rgba(252, 29, 149, 0.55)'}`,
              color: isBlue ? '#67c8ff' : '#ff7bc1',
              backgroundColor: isBlue ? 'rgba(0, 163, 254, 0.08)' : 'rgba(252, 29, 149, 0.08)',
            }}
          >
            {project.tag}
          </span>
          <span className="truncate font-mono text-[11px] tabular-nums text-[#71717A]">
            {project.timeline}
          </span>
        </div>
      </div>
    </button>
  );
};
