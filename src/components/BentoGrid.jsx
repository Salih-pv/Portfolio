import React, { useState } from 'react';
import { ArrowUpRight, ArrowDown } from 'lucide-react';
import { PROFILE, EXPERTISE, PROJECTS } from '../data/portfolio';
import { BankSphereMockup, LearnSphereMockup } from './Mockups';

function GitCommitGraphic() {
  return (
    <svg
      viewBox="0 0 180 54"
      className="pointer-events-none h-11 w-full select-none"
      fill="none"
      aria-hidden="true"
    >
      {/* Main branch */}
      <line x1="12" y1="36" x2="164" y2="36" stroke="rgba(255,255,255,0.45)" strokeWidth="2" strokeLinecap="round" />

      {/* Feature branch curve */}
      <path
        d="M 42 36 C 54 36, 56 16, 72 16 L 114 16 C 128 16, 130 36, 144 36"
        stroke="rgba(255,255,255,0.9)"
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* Nodes on main */}
      <circle cx="18" cy="36" r="3.5" fill="#FFFFFF" />
      <circle cx="42" cy="36" r="4" fill="#FA522B" stroke="#FFFFFF" strokeWidth="2" />
      <circle cx="94" cy="36" r="3.5" fill="rgba(255,255,255,0.75)" />
      <circle cx="144" cy="36" r="4" fill="#FA522B" stroke="#FFFFFF" strokeWidth="2" />

      {/* Nodes on branch */}
      <circle cx="76" cy="16" r="3.5" fill="#FFFFFF" />
      <circle cx="110" cy="16" r="3.5" fill="#FFFFFF" />

      {/* Pulsing HEAD commit */}
      <circle cx="164" cy="36" r="5" fill="rgba(255,255,255,0.5)" className="head-pulse" />
      <circle cx="164" cy="36" r="4.5" fill="#FFFFFF" />
    </svg>
  );
}

export default function BentoGrid({ onOpenAchievements, onOpenResume, onSelectProject }) {
  const [imgError, setImgError] = useState(false);

  const bankSphere = PROJECTS.find((p) => p.id === 'banksphere');
  const learnSphere = PROJECTS.find((p) => p.id === 'learnsphere');

  return (
    <section
      id="top"
      aria-label="Portfolio Overview"
      className="grid grid-cols-1 gap-3 md:h-[600px] md:grid-cols-[1fr_1.08fr_1.05fr] lg:h-[630px]"
    >
      {/* COLUMN 1: Hero + Expertise */}
      <div className="flex h-full flex-col gap-3">
        {/* Hero Card */}
        <div className="flex flex-[1.35] flex-col overflow-hidden rounded-[22px] border border-[#E6E6E2] bg-white">
          <div className="hero-mesh h-[142px] w-full shrink-0 md:h-[44%]" />

          <div className="relative flex flex-1 flex-col justify-end px-5 pb-5 pt-7">
            {/* Overlapping Circular Avatar */}
            <div className="absolute -top-7 left-5 h-14 w-14 overflow-hidden rounded-full bg-[#141414] ring-[3.5px] ring-white shadow-sm">
              {!imgError ? (
                <img
                  src={PROFILE.avatarUrl}
                  alt={PROFILE.name}
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center font-display text-sm font-semibold text-white">
                  MS
                </div>
              )}
            </div>

            <h1 className="font-display text-[26px] font-semibold leading-[1.08] tracking-[-0.03em] text-[#141414] lg:text-[30px]">
              {PROFILE.headline.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </h1>
          </div>
        </div>

        {/* Expertise Card */}
        <div className="flex flex-1 flex-col rounded-[22px] border border-[#E6E6E2] bg-white p-4">
          <div className="mb-3 border-b border-[#EFEFEB] pb-2 text-[11px] font-medium text-[#787873]">
            Expertise
          </div>
          <div className="flex flex-wrap content-start gap-1.5">
            {EXPERTISE.map((skill) => (
              <span
                key={skill}
                className="rounded-full border border-[#E6E6E2] bg-[#FAF9F7] px-2.5 py-1 text-[11px] font-medium text-[#2A2A28] transition-colors hover:border-[#141414] hover:text-[#141414]"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* COLUMN 2: About + BankSphere.AI */}
      <div className="flex h-full flex-col gap-3">
        {/* About Card */}
        <div
          id="about"
          className="flex flex-[0.95] flex-col justify-between rounded-[22px] border border-[#E6E6E2] bg-white p-4 scroll-mt-20"
        >
          <div>
            <div className="mb-3 border-b border-[#EFEFEB] pb-2 text-[11px] font-medium text-[#787873]">
              About
            </div>
            <p className="text-[12.5px] leading-[1.62] text-[#323230] lg:text-[13px]">
              {PROFILE.about}
            </p>
          </div>

          <a
            href="#projects"
            className="mt-4 flex w-full items-center justify-between rounded-xl bg-[#141414] px-4 py-2.5 text-[12px] font-medium text-white transition-all hover:bg-[#2A2A28]"
          >
            <span>View My Projects</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* BankSphere.AI Featured Mockup Card */}
        <button
          type="button"
          onClick={() => onSelectProject(bankSphere)}
          className="group relative flex min-h-[240px] flex-[1.2] w-full flex-col overflow-hidden rounded-[22px] border border-[#E6E6E2] text-left transition-all hover:border-[#C5C8E8] focus:outline-none focus:ring-2 focus:ring-[#141414]"
        >
          <BankSphereMockup />
          <span className="pointer-events-none absolute bottom-3 left-3 z-20 inline-flex items-center rounded-full bg-white/95 px-3 py-1 text-[11px] font-medium text-[#141414] shadow-sm backdrop-blur-sm">
            {bankSphere.shortLabel}
          </span>
        </button>
      </div>

      {/* COLUMN 3: Top Split (Achievements + Resume) + LearnSphere-AI */}
      <div className="flex h-full flex-col gap-3">
        {/* Top Row Split */}
        <div className="grid h-[168px] shrink-0 grid-cols-2 gap-3 md:h-[164px]">
          {/* Achievements Vermilion Tile */}
          <button
            type="button"
            onClick={onOpenAchievements}
            className="group relative z-10 flex h-full w-full flex-col justify-between overflow-hidden rounded-[22px] bg-[#FA522B] p-3.5 text-left text-white transition-transform duration-200 hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-[#141414]"
          >
            <div className="pointer-events-none flex w-full justify-end">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#FA522B] transition-transform duration-200 group-hover:scale-105">
                <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </div>

            <div className="pointer-events-none my-auto py-1">
              <GitCommitGraphic />
            </div>

            <div className="pointer-events-none">
              <div className="font-display text-[13.5px] font-semibold leading-tight text-white">
                Achievements
              </div>
              <div className="mt-0.5 text-[10.5px] text-white/80">View milestones</div>
            </div>
          </button>

          {/* Resume Tile */}
          <button
            type="button"
            onClick={onOpenResume}
            className="group relative z-10 flex h-full w-full flex-col justify-between rounded-[22px] border border-[#E6E6E2] bg-white p-3.5 text-left transition-all hover:border-[#D2D2CC] focus:outline-none focus:ring-2 focus:ring-[#141414]"
          >
            <div className="pointer-events-none font-display text-[26px] font-semibold leading-none tracking-[-0.03em] text-[#141414] lg:text-[28px]">
              Resume
            </div>

            <div className="pointer-events-none flex w-full items-center justify-between rounded-full bg-[#EFEFEB] px-3 py-1.5 text-[11px] font-medium text-[#141414] transition-colors group-hover:bg-[#141414] group-hover:text-white">
              <span>Download</span>
              <ArrowDown className="h-3.5 w-3.5" />
            </div>
          </button>
        </div>

        {/* LearnSphere-AI Tall Featured Card */}
        <button
          type="button"
          onClick={() => onSelectProject(learnSphere)}
          className="group relative flex min-h-[280px] flex-1 w-full flex-col overflow-hidden rounded-[22px] border border-[#E6E6E2] text-left transition-all hover:border-[#D4D4CE] focus:outline-none focus:ring-2 focus:ring-[#141414]"
        >
          <LearnSphereMockup />
          <span className="pointer-events-none absolute bottom-3 left-3 z-20 inline-flex items-center rounded-full bg-white/95 px-3 py-1 text-[11px] font-medium text-[#141414] shadow-sm backdrop-blur-sm">
            {learnSphere.shortLabel}
          </span>
        </button>
      </div>
    </section>
  );
}
