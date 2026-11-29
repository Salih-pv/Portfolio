import React from 'react';

export function BankSphereMockup() {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#C8CEFA] via-[#BFC5F7] to-[#AEB7F3] px-3 pt-4 pb-10">
      {/* Subtle floor shadow */}
      <div className="pointer-events-none absolute bottom-6 h-10 w-[82%] rounded-full bg-[#4B539A]/20 blur-xl" />

      {/* Tilted Studio Phone Trio */}
      <div className="pointer-events-none relative flex items-center justify-center">
        {/* Left Phone */}
        <div className="-mr-5 mt-5 h-[142px] w-[72px] -rotate-[14deg] rounded-[14px] border-[2.5px] border-[#1A1A24] bg-white p-1.5 shadow-[0_14px_24px_rgba(32,37,82,0.22)] transition-transform duration-500 group-hover:-translate-x-1 group-hover:-rotate-[17deg]">
          <div className="mx-auto mb-1.5 h-1.5 w-6 rounded-full bg-[#1A1A24]" />
          <div className="rounded-md bg-[#EEF1FE] p-1.5">
            <div className="text-[5.5px] font-semibold text-[#3C46A6]">ESCROW HOLD</div>
            <div className="mt-0.5 text-[7.5px] font-bold text-[#141414]">₹12,500</div>
          </div>
          <div className="mt-1.5 space-y-1">
            <div className="h-1.5 w-full rounded bg-[#F1F1EE]" />
            <div className="h-1.5 w-3/4 rounded bg-[#F1F1EE]" />
          </div>
          <div className="mt-3 rounded bg-[#FA522B]/15 px-1 py-0.5 text-center text-[5px] font-semibold text-[#D63E1A]">
            Auto-Abort Ready
          </div>
        </div>

        {/* Center Phone */}
        <div className="z-10 -mt-2 h-[162px] w-[82px] rotate-[6deg] rounded-[16px] border-[2.5px] border-[#14141C] bg-white p-2 shadow-[0_18px_32px_rgba(25,30,72,0.28)] transition-transform duration-500 group-hover:-translate-y-1">
          <div className="mx-auto mb-2 h-1.5 w-7 rounded-full bg-[#14141C]" />
          <div className="flex items-center justify-between">
            <span className="text-[6px] font-bold tracking-tight text-[#141414]">BankSphere</span>
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          </div>
          <div className="mt-1.5 rounded-lg bg-[#141414] p-1.5 text-white">
            <div className="text-[5px] text-white/60">SAFE BALANCE</div>
            <div className="text-[9px] font-semibold">₹48,200</div>
          </div>
          <div className="mt-1.5 rounded-md border border-[#FA522B]/30 bg-[#FFF4F1] px-1.5 py-1 text-center">
            <div className="text-[5.2px] font-semibold text-[#E0431F]">I Feel Pressured</div>
          </div>
          <div className="mt-1.5 flex items-center justify-between rounded bg-[#F4F4F2] px-1.5 py-1">
            <span className="text-[5px] text-[#666]">Read Aloud</span>
            <span className="text-[5px] font-semibold text-[#141414]">ON</span>
          </div>
        </div>

        {/* Right Phone */}
        <div className="-ml-4 mt-7 h-[140px] w-[70px] rotate-[16deg] rounded-[14px] border-[2.5px] border-[#1A1A24] bg-white p-1.5 shadow-[0_14px_24px_rgba(32,37,82,0.22)] transition-transform duration-500 group-hover:translate-x-1 group-hover:rotate-[19deg]">
          <div className="mx-auto mb-1.5 h-1.5 w-6 rounded-full bg-[#1A1A24]" />
          <div className="text-[5.5px] font-semibold text-[#141414]">Guardian</div>
          <div className="mt-1 rounded-md bg-emerald-50 p-1">
            <div className="text-[5px] font-semibold text-emerald-700">Verified</div>
            <div className="mt-0.5 h-1 w-8 rounded bg-emerald-200" />
          </div>
          <div className="mt-1.5 space-y-1">
            <div className="h-1.5 w-full rounded bg-[#F1F1EE]" />
            <div className="h-1.5 w-4/5 rounded bg-[#F1F1EE]" />
            <div className="h-1.5 w-3/5 rounded bg-[#F1F1EE]" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function LearnSphereMockup() {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#EFEFE9] px-4 pt-6 pb-12">
      {/* Subtle studio shadow */}
      <div className="pointer-events-none absolute bottom-10 h-12 w-48 rotate-[-22deg] rounded-full bg-black/15 blur-xl" />

      {/* Angled Smartphone Mockup */}
      <div className="pointer-events-none relative h-[265px] w-[148px] rotate-[24deg] rounded-[26px] border-[4px] border-[#1D1D1F] bg-[#FAFAFA] p-2.5 shadow-[14px_22px_36px_rgba(0,0,0,0.18)] transition-transform duration-500 group-hover:rotate-[21deg] group-hover:-translate-y-1">
        {/* Dynamic island */}
        <div className="mx-auto mb-2 h-2.5 w-11 rounded-full bg-[#141414]" />

        {/* Adaptive path SVG background */}
        <svg
          viewBox="0 0 120 200"
          className="absolute inset-x-2 top-8 h-[195px] w-[124px] opacity-85"
          fill="none"
        >
          <path
            d="M 15 185 C 45 150, 35 120, 62 92 C 88 64, 72 35, 102 12"
            stroke="#A3E635"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
          <circle cx="62" cy="92" r="5" fill="#141414" stroke="#A3E635" strokeWidth="2.5" />
          <circle cx="102" cy="12" r="4" fill="#65A30D" />
          <path d="M 10 50 L 110 50 M 10 105 L 110 105 M 10 160 L 110 160" stroke="#E5E5E0" strokeWidth="1" />
        </svg>

        {/* Top Header */}
        <div className="relative z-10 flex items-center justify-between text-[7px] font-semibold text-[#141414]">
          <span>LearnSphere</span>
          <span className="rounded-full bg-[#141414] px-1.5 py-0.5 text-[5.5px] text-white">AI</span>
        </div>

        {/* Floating Glass Card 1 */}
        <div className="relative z-10 -ml-7 mt-5 w-[108px] rounded-xl border border-white/80 bg-white/90 p-2 shadow-[0_8px_18px_rgba(0,0,0,0.08)] backdrop-blur-md">
          <div className="flex items-center justify-between">
            <span className="text-[6px] font-semibold uppercase tracking-wider text-[#65A30D]">Adaptive Path</span>
            <span className="text-[6px] font-mono text-[#787873]">92%</span>
          </div>
          <div className="mt-1 text-[7.5px] font-semibold text-[#141414]">Graphs & DP</div>
          <div className="mt-1.5 h-1 w-full overflow-hidden rounded-full bg-[#ECECE7]">
            <div className="h-full w-4/5 rounded-full bg-[#84CC16]" />
          </div>
        </div>

        {/* Floating Glass Card 2 */}
        <div className="relative z-10 ml-7 mt-4 w-[104px] rounded-xl border border-white/80 bg-white/90 p-2 shadow-[0_8px_18px_rgba(0,0,0,0.08)] backdrop-blur-md">
          <div className="text-[6px] font-semibold uppercase tracking-wider text-[#787873]">LLM Quiz</div>
          <div className="mt-0.5 text-[7px] font-medium text-[#141414]">5 tailored drills</div>
          <div className="mt-1.5 flex gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-[#141414]" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#141414]" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#A3E635]" />
          </div>
        </div>

        {/* Bottom Dock */}
        <div className="absolute inset-x-3 bottom-2.5 z-10 flex items-center justify-between rounded-lg bg-white/95 px-2.5 py-1.5 shadow-sm">
          <span className="h-1.5 w-4 rounded-full bg-[#141414]" />
          <span className="h-1.5 w-3 rounded-full bg-[#D6D6D0]" />
          <span className="h-1.5 w-3 rounded-full bg-[#D6D6D0]" />
        </div>
      </div>
    </div>
  );
}

export function ProjectThumb({ theme }) {
  if (theme === 'periwinkle') {
    return (
      <div className="flex h-11 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-[#C8CEFA] to-[#AEB7F3] p-1.5">
        <div className="flex items-end gap-0.5">
          <div className="h-6 w-3.5 -rotate-6 rounded-[3px] border border-[#141414] bg-white" />
          <div className="h-7 w-4 rounded-[3px] border border-[#141414] bg-white p-0.5">
            <div className="h-2 w-full rounded-[1px] bg-[#141414]" />
            <div className="mt-0.5 h-1 w-full rounded-[1px] bg-[#FA522B]/60" />
          </div>
          <div className="h-6 w-3.5 rotate-6 rounded-[3px] border border-[#141414] bg-white" />
        </div>
      </div>
    );
  }

  if (theme === 'stone') {
    return (
      <div className="flex h-11 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[#EFEFE9] p-1.5">
        <div className="relative h-8 w-5 rotate-[18deg] rounded-[4px] border border-[#141414] bg-white p-0.5 shadow-sm">
          <div className="h-full w-full rounded-[2px] bg-gradient-to-tr from-[#A3E635]/50 to-transparent" />
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-11 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[#E7E7E2] p-1.5">
      <div className="w-10 rounded-[4px] border border-[#141414]/80 bg-white p-1 shadow-sm">
        <div className="h-1 w-6 rounded bg-[#141414]" />
        <div className="mt-1 space-y-0.5">
          <div className="h-0.5 w-full rounded bg-[#D4D4CE]" />
          <div className="h-0.5 w-4/5 rounded bg-[#D4D4CE]" />
        </div>
      </div>
    </div>
  );
}
