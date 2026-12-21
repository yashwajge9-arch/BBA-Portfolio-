import React from 'react';
import { ArrowUpRight, Copy } from 'lucide-react';
import { PORTFOLIO_CONFIG, WindowId } from '../../data/portfolioData';

interface ContactWindowProps {
  onCopyEmail: () => void;
  onOpenWindow: (id: WindowId) => void;
}

export const ContactWindow: React.FC<ContactWindowProps> = ({ onCopyEmail, onOpenWindow }) => {
  return (
    <div className="mac-scroll flex-1 overflow-y-auto px-6 sm:px-9 py-7 sm:py-9 flex flex-col justify-between selectable-text transition-colors duration-500 ease-out">
      <div>
        <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#9CA3AF] dark:text-[#8E8E93]">
          Have a project in mind?
        </div>

        <h2
          className="mt-2.5 text-[34px] sm:text-[42px] font-bold tracking-[-0.035em] text-[#111827] dark:text-[#F5F5F7] leading-[1.06]"
          style={{ textWrap: 'balance' }}
        >
          Let&apos;s make something{' '}
          <span className="text-[#A3B833]">work.</span>
        </h2>

        <p className="mt-3.5 text-[15.5px] text-[#4B5563] dark:text-[#AEAEB2] leading-[1.6] max-w-[400px]">
          Tell me what you&apos;re building and where you want to take it.
        </p>

        {/* Email with copy feedback */}
        <div className="mt-6 flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={onCopyEmail}
            className="inline-flex items-center gap-1.5 text-[17px] sm:text-[18px] font-semibold text-[#2563EB] dark:text-[#60A5FA] underline underline-offset-4 decoration-[#2563EB]/40 dark:decoration-[#60A5FA]/40 hover:decoration-[#2563EB] dark:hover:decoration-[#60A5FA] transition-colors"
          >
            <span>{PORTFOLIO_CONFIG.email}</span>
            <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={onCopyEmail}
            aria-label="Copy email address"
            title="Copy email"
            className="p-1.5 rounded-lg text-[#6B7280] dark:text-[#AEAEB2] hover:text-[#111827] dark:hover:text-white hover:bg-[#F3F4F6] dark:hover:bg-white/10 transition-colors"
          >
            <Copy className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Full-width matte black external booking button */}
        <div className="mt-7">
          <a
            href={PORTFOLIO_CONFIG.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3.5 px-5 rounded-[14px] bg-[#111827] dark:bg-white text-white dark:text-[#111827] text-[15px] font-medium hover:bg-[#1F2937] dark:hover:bg-[#E5E7EB] active:scale-[0.99] transition-all flex items-center justify-center gap-2 shadow-sm"
          >
            <span>Book a call</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Direct links footer */}
      <div className="mt-8 pt-5 border-t border-[#E5E7EB] dark:border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[13.5px]">
        <button
          type="button"
          onClick={() => onOpenWindow('safari')}
          className="inline-flex items-center gap-1 font-medium text-[#2563EB] dark:text-[#60A5FA] hover:underline underline-offset-4 w-fit"
        >
          <span>superdragon.in</span>
          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
        </button>

        <a
          href={PORTFOLIO_CONFIG.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 font-medium text-[#2563EB] dark:text-[#60A5FA] hover:underline underline-offset-4 w-fit"
        >
          <span>Instagram — {PORTFOLIO_CONFIG.instagramHandle}</span>
          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
};
