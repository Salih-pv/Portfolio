import React from 'react';
import { PROFILE } from '../data/portfolio';

export default function Navbar() {
  return (
    <header className="sticky top-0 z-30 bg-[#F4F4F2]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1160px] items-center justify-between px-4 py-3.5 sm:px-6">
        <a
          href="#top"
          className="inline-flex items-center gap-1.5 rounded-full border border-[#E6E6E2] bg-white px-3.5 py-1.5 text-[11px] font-medium tracking-[0.06em] text-[#141414] transition-colors hover:border-[#D4D4CE]"
        >
          <span className="font-semibold">{PROFILE.shortName}</span>
          <span className="text-[#9E9E98]">/</span>
          <span className="text-[#787873]">{PROFILE.roleLabel}</span>
        </a>

        <nav aria-label="Primary" className="flex items-center gap-1.5">
          {[
            { label: 'PROJECTS', href: '#projects' },
            { label: 'ABOUT', href: '#about' },
            { label: 'CONTACT', href: '#contact' },
          ].map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="rounded-full border border-[#E6E6E2] bg-white px-3.5 py-1.5 text-[10.5px] font-medium tracking-[0.07em] text-[#141414] transition-all hover:border-[#141414] hover:bg-[#141414] hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
