import React, { useEffect, useState } from 'react';
import {
  X,
  ArrowLeft,
  ArrowRight,
  Layers,
  Calendar,
  Monitor,
} from 'lucide-react';
import type { ProjectCaseStudy } from '../data/portfolioData';
import { JuicryMockup } from './JuicryMockup';
import { JuicryCaseStudy } from './JuicryCaseStudy';
import { VistaCaseStudy } from './VistaCaseStudy';
import { CoreProjectCaseStudy } from './CoreProjectCaseStudy';
import { ProductCaseStudyView } from './ProductCaseStudyView';

interface ProjectModalProps {
  project: ProjectCaseStudy | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  currentIndex: number;
  totalCount: number;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  onClose,
  onPrev,
  onNext,
  currentIndex,
  totalCount,
}) => {
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    setImageError(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose, onPrev, onNext]);

  if (!project) return null;

  const isBlue = project.accent === 'blue';

  return (
    <div
      className="animate-modal-backdrop fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-2.5 backdrop-blur-md sm:p-4 lg:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="animate-modal-panel relative flex max-h-[92vh] w-full max-w-[1440px] flex-col overflow-hidden rounded-2xl border border-[#1F1F2E] bg-[#0A0A0F] shadow-[0_32px_80px_rgba(0,0,0,0.9)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar inside modal */}
        <div className="flex items-center justify-between gap-4 border-b border-[#1F1F2E] px-4 py-4 sm:px-6 lg:px-8">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-xs text-[#A1A1AA]">
              <span
                className="font-semibold uppercase tracking-[0.14em]"
                style={{ color: isBlue ? '#00A3FE' : '#FC1D95' }}
              >
                {project.tag}
              </span>
              <span aria-hidden="true">·</span>
              <span className="truncate font-mono tabular-nums">{project.timeline}</span>
              <span aria-hidden="true">·</span>
              <span className="truncate">{project.scope}</span>
            </div>
            <h2
              id="project-modal-title"
              className="mt-1 flex items-center gap-2.5 truncate text-xl font-bold tracking-tight text-white sm:text-2xl"
            >
              {project.id === 'pairbirds' && (
                <img
                  src="/assets/aistudio/Artboard_6_4x_1_282a7bf6.png"
                  alt="Pairbirds PB logo"
                  referrerPolicy="no-referrer"
                  className="h-7 w-auto shrink-0 object-contain"
                />
              )}
              <span className="truncate">
                {project.title} — <span className="font-medium text-[#D4D4D8]">{project.subtitle}</span>
              </span>
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#1F1F2E] bg-black/60 text-[#A1A1AA] transition-colors hover:border-[#FC1D95]/60 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00A3FE]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Scrollable body */}
        <div className="overflow-y-auto px-4 py-5 sm:px-6 sm:py-6 lg:px-8">
          {/* Preview media + metadata summary */}
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-6">
            <div className="relative aspect-[16/10] max-h-[560px] w-full overflow-hidden rounded-xl border border-[#1F1F2E] bg-[#050508]">
              {project.customVisual === 'juicry' ? (
                <JuicryMockup />
              ) : !imageError && project.image ? (
                <img
                  src={project.image}
                  alt={`${project.title} — ${project.subtitle}`}
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#00A3FE]/15 via-[#0A0A0F] to-[#FC1D95]/15">
                  <Layers className="h-8 w-8 text-[#00A3FE]" />
                  <span className="text-sm font-semibold text-white">{project.title}</span>
                </div>
              )}

              {project.id === 'pairbirds' && (
                <div className="pointer-events-none absolute top-4 left-4 flex items-center gap-2 rounded-xl border border-white/15 bg-[#0A0A0F]/85 px-3 py-2 backdrop-blur-md">
                  <img
                    src="/assets/aistudio/Artboard_6_4x_1_282a7bf6.png"
                    alt="Pairbirds PB logo"
                    referrerPolicy="no-referrer"
                    className="h-6 w-auto object-contain"
                  />
                  <span className="text-xs font-bold tracking-[0.06em] text-white">PAIRBIRDS</span>
                </div>
              )}
            </div>

            {/* Compact highlights strip (stacked sidebar on wide screens) */}
            <div className="grid grid-cols-1 gap-3 border-y border-[#1F1F2E] py-4 sm:grid-cols-3 lg:flex lg:flex-col lg:justify-between lg:gap-4 lg:rounded-xl lg:border lg:bg-black/45 lg:p-5">
              <div className="space-y-4 sm:col-span-3 sm:grid sm:grid-cols-3 sm:gap-3 sm:space-y-0 lg:flex lg:flex-col lg:gap-5">
                <div className="flex items-start gap-3">
                  <Layers className="mt-0.5 h-4 w-4 shrink-0 text-[#00A3FE]" />
                  <div>
                    <div className="text-[11px] uppercase tracking-[0.12em] text-[#A1A1AA]">Role</div>
                    <div className="mt-0.5 text-sm font-semibold text-white">{project.role}</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Monitor className="mt-0.5 h-4 w-4 shrink-0 text-[#FC1D95]" />
                  <div>
                    <div className="text-[11px] uppercase tracking-[0.12em] text-[#A1A1AA]">Platform</div>
                    <div className="mt-0.5 text-sm font-semibold text-white">{project.platform}</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-[#00A3FE]" />
                  <div>
                    <div className="text-[11px] uppercase tracking-[0.12em] text-[#A1A1AA]">Scope</div>
                    <div className="mt-0.5 text-sm font-semibold text-white">{project.scope}</div>
                  </div>
                </div>
              </div>

              <div className="hidden border-t border-[#1F1F2E] pt-4 lg:block">
                <div className="text-[11px] uppercase tracking-[0.12em] text-[#A1A1AA]">Timeline</div>
                <div className="mt-1 font-mono text-sm font-semibold tabular-nums text-white">
                  {project.timeline}
                </div>
                {project.tools.length > 0 && (
                  <div className="mt-4">
                    <div className="text-[11px] uppercase tracking-[0.12em] text-[#A1A1AA]">Tools</div>
                    <p className="mt-1 text-xs leading-relaxed text-[#D4D4D8]">
                      {project.tools.join(' · ')}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Case study prose */}
          {project.id === 'juicry' ? (
            <div className="mt-6">
              <JuicryCaseStudy project={project} />
            </div>
          ) : project.id === 'vista' ? (
            <div className="mt-6">
              <VistaCaseStudy project={project} />
            </div>
          ) : project.id === 'focult' ||
            project.id === 'nexlif' ||
            project.id === 'zmm' ||
            project.id === 'pairbirds' ? (
            <div className="mt-6">
              <ProductCaseStudyView project={project} brandId={project.id} />
            </div>
          ) : (
            <div className="mt-6">
              <CoreProjectCaseStudy project={project} />
            </div>
          )}
        </div>

        {/* Footer navigation between projects */}
        <div className="flex items-center justify-between border-t border-[#1F1F2E] bg-black/50 px-4 py-3.5 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={onPrev}
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg px-3 py-2 text-xs font-semibold text-[#D4D4D8] transition-colors hover:bg-white/5 hover:text-white focus-visible:outline-2 focus-visible:outline-[#00A3FE]"
          >
            <ArrowLeft className="h-4 w-4" />
            Previous
          </button>

          <span className="font-mono text-xs tabular-nums text-[#A1A1AA]">
            {String(currentIndex + 1).padStart(2, '0')} / {String(totalCount).padStart(2, '0')}
          </span>

          <button
            type="button"
            onClick={onNext}
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg px-3 py-2 text-xs font-semibold text-[#D4D4D8] transition-colors hover:bg-white/5 hover:text-white focus-visible:outline-2 focus-visible:outline-[#00A3FE]"
          >
            Next
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
