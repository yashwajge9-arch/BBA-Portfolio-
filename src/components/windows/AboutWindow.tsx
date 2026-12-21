import React from 'react';
import { ArrowUpRight, Copy } from 'lucide-react';
import { PORTFOLIO_CONFIG, WindowId } from '../../data/portfolioData';
import { MonogramBadge } from '../MacIcons';

interface AboutWindowProps {
  onCopyEmail: () => void;
  onOpenWindow: (id: WindowId) => void;
}

export const AboutWindow: React.FC<AboutWindowProps> = ({ onCopyEmail, onOpenWindow }) => {
  return (
    <div className="mac-scroll flex-1 overflow-y-auto px-6 sm:px-8 py-6 sm:py-7 selectable-text transition-colors duration-500 ease-out">
      <h2 className="text-[28px] sm:text-[32px] font-bold tracking-[-0.03em] text-[#111827] dark:text-[#F5F5F7] leading-tight">
        About me
      </h2>

      {/* Top split row: monogram badge left, metadata right */}
      <div className="mt-6 flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-6">
        <div className="shrink-0">
          <div className="w-[116px] h-[116px] sm:w-[128px] sm:h-[128px] rounded-[24px] p-1 bg-[#F3F4F6] dark:bg-[#2C2C2E] flex items-center justify-center transition-colors duration-500">
            <MonogramBadge variant="about" className="w-full h-full drop-shadow-sm" />
          </div>
        </div>

        <dl className="flex-1 grid gap-3.5 min-w-0">
          <div>
            <dt className="text-[11px] font-medium uppercase tracking-[0.12em] text-[#9CA3AF] dark:text-[#8E8E93]">
              Name
            </dt>
            <dd className="mt-0.5 text-[16px] font-semibold text-[#111827] dark:text-[#F5F5F7]">
              {PORTFOLIO_CONFIG.name}
            </dd>
          </div>

          <div>
            <dt className="text-[11px] font-medium uppercase tracking-[0.12em] text-[#9CA3AF] dark:text-[#8E8E93]">
              Course
            </dt>
            <dd className="mt-0.5 text-[15px] font-medium text-[#111827] dark:text-[#F5F5F7]">
              {PORTFOLIO_CONFIG.course}
              <span className="block text-[13px] font-normal text-[#6B7280] dark:text-[#AEAEB2]">
                {PORTFOLIO_CONFIG.college}
              </span>
            </dd>
          </div>

          <div>
            <dt className="text-[11px] font-medium uppercase tracking-[0.12em] text-[#9CA3AF] dark:text-[#8E8E93]">
              Mail
            </dt>
            <dd className="mt-0.5 flex flex-wrap items-center gap-2">
              <a
                href={`mailto:${PORTFOLIO_CONFIG.email}`}
                className="inline-flex items-center gap-1 text-[15px] font-medium text-[#2563EB] dark:text-[#60A5FA] underline underline-offset-4 decoration-[#2563EB]/40 dark:decoration-[#60A5FA]/40 hover:decoration-[#2563EB] dark:hover:decoration-[#60A5FA] transition-colors"
              >
                <span>{PORTFOLIO_CONFIG.email}</span>
                <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={onCopyEmail}
                title="Copy email address"
                aria-label="Copy email address"
                className="p-1 rounded-md text-[#6B7280] dark:text-[#AEAEB2] hover:text-[#111827] dark:hover:text-white hover:bg-[#F3F4F6] dark:hover:bg-white/10 transition-colors"
              >
                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </dd>
          </div>
        </dl>
      </div>

      {/* Bottom bio card */}
      <div className="mt-6 rounded-[18px] bg-[#F3F4F6] dark:bg-[#252528] p-5 sm:p-6 space-y-3.5 text-[15px] text-[#374151] dark:text-[#D1D5DB] leading-[1.68] transition-colors duration-500">
        <p>
          I&apos;m a <strong className="font-semibold text-[#111827] dark:text-[#F5F5F7]">BBA in Digital Business</strong>{' '}
          student at K.P.B. Hinduja College of Commerce (IIDE) in Mumbai, focused on turning clear
          business thinking into measurable online growth.
        </p>
        <p>
          Alongside college, I co-founded a Mumbai-based digital marketing agency helping local
          brands, cafes, and studios show up sharply online. By combining strategy, analytics, and
          hands-on video editing—showcased at{' '}
          <button
            type="button"
            onClick={() => onOpenWindow('safari')}
            className="font-medium text-[#2563EB] dark:text-[#60A5FA] underline underline-offset-4 decoration-[#2563EB]/40 dark:decoration-[#60A5FA]/40 hover:decoration-[#2563EB] dark:hover:decoration-[#60A5FA]"
          >
            superdragon.in ↗
          </button>
          —I bridge the gap between creative execution and real commercial outcomes.
        </p>
      </div>

      {/* Quick links row */}
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => onOpenWindow('notes')}
          className="px-4 py-2 rounded-full bg-[#111827] dark:bg-white text-white dark:text-[#111827] text-[13px] font-medium hover:bg-[#1F2937] dark:hover:bg-[#E5E7EB] transition-colors inline-flex items-center gap-1.5"
        >
          <span>Open Notes</span>
          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => onOpenWindow('blogs')}
          className="px-4 py-2 rounded-full bg-[#F3F4F6] dark:bg-[#2C2C2E] text-[#111827] dark:text-[#F5F5F7] text-[13px] font-medium hover:bg-[#E5E7EB] dark:hover:bg-[#3A3A3C] transition-colors"
        >
          Read Blogs
        </button>
        <button
          type="button"
          onClick={() => onOpenWindow('resume')}
          className="px-4 py-2 rounded-full bg-[#F3F4F6] dark:bg-[#2C2C2E] text-[#111827] dark:text-[#F5F5F7] text-[13px] font-medium hover:bg-[#E5E7EB] dark:hover:bg-[#3A3A3C] transition-colors"
        >
          Resume.pdf
        </button>
      </div>
    </div>
  );
};
