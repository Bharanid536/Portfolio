import React from 'react';
import {
  CheckCircle2,
  Layers,
  LayoutGrid,
  Lightbulb,
  ShieldAlert,
  Sparkles,
  Wrench,
} from 'lucide-react';
import type { ProjectCaseStudy } from '../data/portfolioData';

interface CoreProjectCaseStudyProps {
  project: ProjectCaseStudy;
}

export const CoreProjectCaseStudy: React.FC<CoreProjectCaseStudyProps> = ({ project }) => {
  const isBlue = project.accent === 'blue';
  const primaryColor = isBlue ? '#00A3FE' : '#FC1D95';
  const secondaryColor = isBlue ? '#FC1D95' : '#00A3FE';

  return (
    <div className="space-y-7">
      {/* 01. Overview & Role */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center gap-3 text-xs text-[#A1A1AA]">
          <span
            className="font-semibold uppercase tracking-[0.14em]"
            style={{ color: primaryColor }}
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
              <Layers
                className="mt-0.5 h-4 w-4 shrink-0"
                style={{ color: primaryColor }}
              />
              <div>
                <span className="font-semibold text-white">Role ({project.role}): </span>
                <span>{project.roleSummary}</span>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* 02. Modules / Screens Covered */}
      {project.modules && project.modules.length > 0 && (
        <section className="border-t border-[#1F1F2E] pt-6">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em]" style={{ color: secondaryColor }}>
            <LayoutGrid className="h-3.5 w-3.5" />
            <span>02. {project.modulesLabel || 'Key Modules & Screens'}</span>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
            {project.modules.map((item, idx) => {
              const dotColor = idx % 2 === 0 ? primaryColor : secondaryColor;
              return (
                <div
                  key={item}
                  className="flex items-center gap-2.5 rounded-xl border border-[#1F1F2E] bg-black/55 px-3.5 py-2.5 text-xs font-medium text-[#E4E4E7]"
                >
                  <span
                    className="h-1.5 w-1.5 shrink-0 rounded-full"
                    style={{ backgroundColor: dotColor }}
                  />
                  <span>{item}</span>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* 03. UX Challenge & Solution */}
      <section className="border-t border-[#1F1F2E] pt-6">
        <p
          className="text-xs font-semibold uppercase tracking-[0.14em]"
          style={{ color: primaryColor }}
        >
          03. UX Challenge &amp; Solution
        </p>

        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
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
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#00A3FE]">
              <Lightbulb className="h-3.5 w-3.5" />
              <span>Solution Approach</span>
            </div>
            <ul className="mt-2.5 space-y-2">
              {project.solution.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-xs leading-relaxed text-[#D4D4D8] sm:text-[13px]"
                >
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#00A3FE]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 04. Interview-Ready Contribution Summary */}
      <section className="border-t border-[#1F1F2E] pt-6">
        <div className="gradient-border-panel rounded-2xl p-5 sm:p-6">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em]" style={{ color: secondaryColor }}>
            <Sparkles className="h-3.5 w-3.5" />
            <span>04. {project.contributionHeading || 'What was your contribution?'}</span>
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
                        style={{ color: primaryColor }}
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
                      style={{ color: secondaryColor }}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#1F1F2E] pt-4 text-xs text-[#A1A1AA]">
            <div className="flex items-center gap-2">
              <Wrench className="h-3.5 w-3.5 text-[#00A3FE]" />
              <span className="font-medium text-white">Tools:</span>
              <span>{project.tools.join(' · ')}</span>
            </div>
            <span className="font-mono text-[11px] tabular-nums" style={{ color: primaryColor }}>
              {project.scope}
            </span>
          </div>
        </div>
      </section>
    </div>
  );
};
