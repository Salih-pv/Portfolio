import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '../data/portfolio';
import { ProjectThumb } from './Mockups';

export default function ProjectsSection({ onSelectProject }) {
  return (
    <section id="projects" className="mt-16 scroll-mt-20">
      <div className="mb-6 flex items-end justify-between border-b border-[#E6E6E2] pb-4">
        <div className="flex items-start gap-1.5">
          <h2 className="font-display text-[32px] font-semibold leading-none tracking-[-0.03em] text-[#141414] sm:text-[38px]">
            Projects
          </h2>
          <span className="mt-0.5 font-mono text-[11px] text-[#787873]">
            ({String(PROJECTS.length).padStart(2, '0')})
          </span>
        </div>
        <span className="font-mono text-[11px] text-[#787873]">2025 — 2026</span>
      </div>

      <div className="divide-y divide-[#E6E6E2]">
        {PROJECTS.map((project) => (
          <button
            key={project.id}
            type="button"
            onClick={() => onSelectProject(project)}
            className="group flex w-full items-center justify-between gap-4 rounded-2xl px-3 py-5 text-left transition-all duration-200 hover:bg-white hover:shadow-[0_4px_20px_rgba(0,0,0,0.035)] sm:px-5"
          >
            <div className="flex items-center gap-4 sm:gap-6">
              <span className="w-6 font-mono text-[11.5px] text-[#8A8A84]">
                {project.number}
              </span>
              <ProjectThumb theme={project.thumbTheme} />
              <div>
                <h3 className="font-display text-[17px] font-medium tracking-[-0.02em] text-[#141414] sm:text-[20px]">
                  {project.title}
                </h3>
                <p className="mt-0.5 text-[11.5px] text-[#787873] sm:hidden">
                  {project.category} · {project.year}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 sm:gap-6">
              <div className="hidden text-right sm:block">
                <div className="text-[12.5px] font-medium text-[#4A4A46]">
                  {project.category}
                </div>
                <div className="mt-0.5 font-mono text-[11px] text-[#8A8A84]">
                  {project.year}
                </div>
              </div>

              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#E2E2DC] bg-[#FAF9F7] text-[#141414] transition-all duration-200 group-hover:border-[#141414] group-hover:bg-[#141414] group-hover:text-white">
                <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}
