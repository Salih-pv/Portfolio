import React from 'react';
import { Mail, Github, Linkedin, ArrowUp, Check } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export default function ContactFooter({ onCopyEmail, copied }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      id="contact"
      className="mt-8 scroll-mt-20 overflow-hidden rounded-[26px] bg-[#111111] px-6 pb-6 pt-10 text-white sm:px-10 sm:pt-12"
    >
      <div className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-white/45">
        CONTACT
      </div>

      <h2 className="mt-3 max-w-[520px] font-display text-[30px] font-semibold leading-[1.08] tracking-[-0.03em] text-white sm:text-[44px]">
        Let&apos;s build something people love to use.
      </h2>

      <div className="mt-7 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={onCopyEmail}
          className="inline-flex items-center gap-2.5 rounded-full bg-white px-5 py-2.5 text-[12.5px] font-medium text-[#111111] transition-transform hover:scale-[1.01] active:scale-[0.99]"
        >
          {copied ? (
            <Check className="h-3.5 w-3.5 text-emerald-600" />
          ) : (
            <Mail className="h-3.5 w-3.5" />
          )}
          <span>{PROFILE.email}</span>
        </button>

        <div className="flex items-center gap-2">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/80 transition-colors hover:border-white hover:bg-white hover:text-[#111111]"
          >
            <Github className="h-4 w-4" />
          </a>

          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/80 transition-colors hover:border-white hover:bg-white hover:text-[#111111]"
          >
            <Linkedin className="h-4 w-4" />
          </a>

          <a
            href={`mailto:${PROFILE.email}`}
            aria-label="Send email directly"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/80 transition-colors hover:border-white hover:bg-white hover:text-[#111111]"
          >
            <Mail className="h-4 w-4" />
          </a>
        </div>
      </div>

      <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-5 text-[11px] text-white/45 sm:flex-row sm:items-center">
        <span>© 2026 {PROFILE.name}. All rights reserved.</span>
        <span>{PROFILE.location}</span>
        <button
          type="button"
          onClick={scrollToTop}
          className="inline-flex items-center gap-1 text-white/60 transition-colors hover:text-white"
        >
          <span>Back to top</span>
          <ArrowUp className="h-3 w-3" />
        </button>
      </div>
    </footer>
  );
}
