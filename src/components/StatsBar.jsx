import React from 'react';
import { STATS } from '../data/portfolio';

export default function StatsBar() {
  return (
    <section
      aria-label="Key Metrics"
      className="mt-12 grid grid-cols-3 divide-x divide-[#E6E6E2] overflow-hidden rounded-[22px] border border-[#E6E6E2] bg-white"
    >
      {STATS.map((stat) => (
        <div key={stat.label} className="px-4 py-6 sm:px-7 sm:py-8">
          <div className="font-display text-[28px] font-semibold leading-none tracking-[-0.03em] text-[#141414] sm:text-[42px]">
            {stat.value}
          </div>
          <div className="mt-2 text-[11px] text-[#787873] sm:text-[12.5px]">
            {stat.label}
          </div>
        </div>
      ))}
    </section>
  );
}
