import React, { useEffect } from 'react';
import { X, ArrowUpRight, Download, ExternalLink, Trophy, GraduationCap } from 'lucide-react';
import { ACHIEVEMENTS, PROFILE, PROJECTS, RESUME_SKILLS } from '../data/portfolio';

function ModalShell({ isOpen, onClose, title, subtitle, maxWidth = 'max-w-lg', children }) {
  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`animate-modal flex max-h-[88vh] w-full ${maxWidth} flex-col overflow-hidden rounded-[24px] border border-[#E6E6E2] bg-white shadow-2xl`}
      >
        <div className="flex items-start justify-between border-b border-[#EFEFEB] px-6 py-4">
          <div>
            <h3 className="font-display text-[17px] font-semibold tracking-[-0.02em] text-[#141414]">
              {title}
            </h3>
            {subtitle && (
              <p className="mt-0.5 text-[11.5px] text-[#787873]">{subtitle}</p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[#E6E6E2] text-[#666664] transition-colors hover:border-[#141414] hover:bg-[#141414] hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="overflow-y-auto px-6 py-5">{children}</div>
      </div>
    </div>
  );
}

export function AchievementsModal({ isOpen, onClose }) {
  return (
    <ModalShell
      isOpen={isOpen}
      onClose={onClose}
      title="Achievements & Certifications"
      subtitle="Selected hackathon milestones, DSA progress, and credentials"
    >
      <div className="space-y-3">
        {ACHIEVEMENTS.map((item) => (
          <div
            key={item.title}
            className="rounded-2xl border border-[#ECECE7] bg-[#FAF9F7] p-4"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2">
                <Trophy className="h-3.5 w-3.5 shrink-0 text-[#FA522B]" />
                <h4 className="font-display text-[13.5px] font-semibold text-[#141414]">
                  {item.title}
                </h4>
              </div>
              <span className="shrink-0 rounded-full border border-[#E6E6E2] bg-white px-2.5 py-0.5 font-mono text-[10px] text-[#787873]">
                {item.year}
              </span>
            </div>
            <p className="mt-2 text-[12px] leading-relaxed text-[#555552]">
              {item.detail}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-5 flex items-center gap-2.5 rounded-xl border border-[#EFEFEB] bg-white px-3.5 py-2.5 text-[11.5px] text-[#666664]">
        <GraduationCap className="h-4 w-4 shrink-0 text-[#141414]" />
        <span>
          <strong className="font-medium text-[#141414]">{PROFILE.education.degree}</strong> ·{' '}
          {PROFILE.education.institution} ({PROFILE.education.period})
        </span>
      </div>
    </ModalShell>
  );
}

export function ProjectModal({ project, onClose }) {
  return (
    <ModalShell
      isOpen={Boolean(project)}
      onClose={onClose}
      title={project?.title || ''}
      subtitle={project ? `${project.category} · ${project.period}` : ''}
      maxWidth="max-w-xl"
    >
      {project && (
        <div>
          <p className="text-[13.5px] leading-relaxed text-[#323230]">
            {project.summary}
          </p>

          <div className="mt-5">
            <div className="mb-2.5 font-mono text-[10.5px] uppercase tracking-[0.1em] text-[#8A8A84]">
              Key Engineering Highlights
            </div>
            <ul className="space-y-2">
              {project.highlights.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-[12.5px] leading-relaxed text-[#42423F]"
                >
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FA522B]" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-5">
            <div className="mb-2.5 font-mono text-[10.5px] uppercase tracking-[0.1em] text-[#8A8A84]">
              Tech Stack
            </div>
            <div className="flex flex-wrap gap-1.5">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-[#E6E6E2] bg-[#FAF9F7] px-3 py-1 text-[11px] font-medium text-[#2A2A28]"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-[#EFEFEB] pt-4">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#141414] px-4 py-2 text-[12px] font-medium text-white transition-colors hover:bg-[#2E2E2B]"
              >
                <span>View on GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#E2E2DC] bg-white px-4 py-2 text-[12px] font-medium text-[#141414] transition-colors hover:border-[#141414]"
              >
                <span>Live Demo</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </div>
      )}
    </ModalShell>
  );
}

export function ResumeModal({ isOpen, onClose }) {
  return (
    <ModalShell
      isOpen={isOpen}
      onClose={onClose}
      title="Resume"
      subtitle={PROFILE.resumeDownloadName}
      maxWidth="max-w-2xl"
    >
      {/* Top Action Bar */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#ECECE7] bg-[#FAF9F7] p-3">
        <span className="text-[12px] text-[#555552]">
          Download the official single-page PDF resume
        </span>
        <div className="flex items-center gap-2">
          <a
            href={PROFILE.resumeUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#E2E2DC] bg-white px-3.5 py-1.5 text-[11.5px] font-medium text-[#141414] transition-colors hover:border-[#141414]"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            <span>Open PDF</span>
          </a>
          <a
            href={PROFILE.resumeUrl}
            download={PROFILE.resumeDownloadName}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#141414] px-4 py-1.5 text-[11.5px] font-medium text-white transition-colors hover:bg-[#2E2E2B]"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Download PDF</span>
          </a>
        </div>
      </div>

      {/* Clean Structured Summary */}
      <div className="space-y-5 text-[12.5px] text-[#323230]">
        <div className="border-b border-[#EFEFEB] pb-3.5">
          <div className="font-display text-[18px] font-semibold text-[#141414]">
            {PROFILE.name}
          </div>
          <div className="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-[11.5px] text-[#666664]">
            <span>{PROFILE.email}</span>
            <span>·</span>
            <span>{PROFILE.phone}</span>
            <span>·</span>
            <span>github.com/Salih-pv</span>
          </div>
        </div>

        <div>
          <div className="mb-2 font-mono text-[10px] uppercase tracking-[0.12em] text-[#8A8A84]">
            Education
          </div>
          <div className="flex items-baseline justify-between gap-2">
            <div>
              <div className="font-semibold text-[#141414]">{PROFILE.education.institution}</div>
              <div className="text-[#555552]">{PROFILE.education.degree}</div>
            </div>
            <div className="text-right font-mono text-[11px] text-[#787873]">
              <div>{PROFILE.education.period}</div>
              <div>CGPA: {PROFILE.education.cgpa}</div>
            </div>
          </div>
        </div>

        <div>
          <div className="mb-2 font-mono text-[10px] uppercase tracking-[0.12em] text-[#8A8A84]">
            Technical Skills
          </div>
          <div className="space-y-1.5">
            {RESUME_SKILLS.map((row) => (
              <div key={row.group} className="leading-relaxed">
                <span className="font-semibold text-[#141414]">{row.group}:</span>{' '}
                <span className="text-[#4A4A46]">{row.items}</span>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="mb-2 font-mono text-[10px] uppercase tracking-[0.12em] text-[#8A8A84]">
            Selected Projects
          </div>
          <div className="space-y-3">
            {PROJECTS.map((p) => (
              <div key={p.id}>
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-semibold text-[#141414]">
                    {p.title} <span className="font-normal text-[#787873]">— {p.category}</span>
                  </span>
                  <span className="font-mono text-[10.5px] text-[#8A8A84]">{p.period}</span>
                </div>
                <p className="mt-0.5 text-[12px] text-[#555552]">{p.summary}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </ModalShell>
  );
}
