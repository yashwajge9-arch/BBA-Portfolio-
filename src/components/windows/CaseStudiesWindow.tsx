import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { CASE_STUDIES, WindowId } from '../../data/portfolioData';

interface CaseStudiesWindowProps {
  onOpenWindow: (id: WindowId) => void;
}

export const CaseStudiesWindow: React.FC<CaseStudiesWindowProps> = ({ onOpenWindow }) => {
  const [selectedId, setSelectedId] = useState<string>(CASE_STUDIES[0].id);
  const activeStudy = CASE_STUDIES.find((c) => c.id === selectedId) ?? CASE_STUDIES[0];

  return (
    <div className="flex-1 min-h-0 flex flex-col sm:flex-row">
      {/* Left list */}
      <aside
        aria-label="Case studies list"
        className="w-full sm:w-[252px] shrink-0 bg-[#F9FAFB] dark:bg-[#252528] border-b sm:border-b-0 sm:border-r border-[#E5E7EB] dark:border-white/10 p-3 flex sm:flex-col gap-1.5 overflow-x-auto sm:overflow-y-auto mac-scroll transition-colors duration-500"
      >
        <div className="hidden sm:block px-2.5 pb-1 text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#9CA3AF] dark:text-[#8E8E93]">
          BBA Projects · 4 Studies
        </div>
        <div className="flex sm:flex-col gap-1 min-w-max sm:min-w-0">
          {CASE_STUDIES.map((study) => {
            const isActive = study.id === selectedId;
            return (
              <button
                key={study.id}
                type="button"
                onClick={() => setSelectedId(study.id)}
                className="relative text-left px-3 py-2.5 rounded-[10px] transition-colors shrink-0 sm:w-full"
              >
                {isActive && (
                  <motion.div
                    layoutId="case-studies-active-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-[10px] bg-[#DBEAFE] dark:bg-[#0A84FF]/30"
                  />
                )}
                <div className="relative z-10">
                  <div className="flex items-center gap-1.5">
                    <span
                      className={`text-[11px] font-semibold font-tabular ${
                        isActive ? 'text-[#1D4ED8] dark:text-[#93C5FD]' : 'text-[#9CA3AF] dark:text-[#8E8E93]'
                      }`}
                    >
                      {study.number}
                    </span>
                    <span
                      className={`text-[13px] font-semibold truncate ${
                        isActive ? 'text-[#111827] dark:text-white' : 'text-[#374151] dark:text-[#E5E7EB]'
                      }`}
                    >
                      {study.title}
                    </span>
                  </div>
                  <div
                    className={`hidden sm:block text-[11.5px] mt-0.5 truncate ${
                      isActive ? 'text-[#1E40AF] dark:text-[#BFDBFE]' : 'text-[#6B7280] dark:text-[#AEAEB2]'
                    }`}
                  >
                    {study.category}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </aside>

      {/* Detail view */}
      <div className="flex-1 min-h-0 bg-white dark:bg-[#1C1C1E] overflow-y-auto mac-scroll px-6 sm:px-8 py-6 selectable-text transition-colors duration-500">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeStudy.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-[560px]"
          >
            <div className="text-[11.5px] font-medium text-[#6B7280] dark:text-[#AEAEB2]">
              {activeStudy.category} · {activeStudy.timeframe}
            </div>
            <h2 className="mt-1.5 text-[24px] sm:text-[26px] font-bold tracking-[-0.025em] text-[#111827] dark:text-[#F5F5F7] leading-tight">
              {activeStudy.title}
            </h2>
            <p className="mt-3 text-[14.5px] text-[#374151] dark:text-[#D1D5DB] leading-[1.68]">
              {activeStudy.summary}
            </p>

            {/* Outcomes Strip */}
            <div className="mt-5 grid grid-cols-3 gap-3 rounded-[14px] bg-[#F3F4F6] dark:bg-[#252528] p-4 transition-colors duration-500">
              {activeStudy.outcomes.map((outcome) => (
                <div key={outcome.label}>
                  <div className="text-[20px] sm:text-[22px] font-bold tracking-[-0.02em] text-[#111827] dark:text-[#F5F5F7] font-tabular">
                    {outcome.value}
                  </div>
                  <div className="text-[11.5px] text-[#6B7280] dark:text-[#AEAEB2] mt-0.5 leading-snug">
                    {outcome.label}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 space-y-5">
              <div>
                <h3 className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#9CA3AF] dark:text-[#8E8E93]">
                  The Challenge
                </h3>
                <p className="mt-1.5 text-[14px] text-[#374151] dark:text-[#D1D5DB] leading-[1.65]">
                  {activeStudy.challenge}
                </p>
              </div>

              <div>
                <h3 className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#9CA3AF] dark:text-[#8E8E93]">
                  Execution &amp; Approach
                </h3>
                <ul className="mt-2 space-y-2">
                  {activeStudy.approach.map((step) => (
                    <li key={step} className="text-[14px] text-[#374151] dark:text-[#D1D5DB] leading-[1.6] flex items-start gap-2.5">
                      <span className="text-[#2563EB] dark:text-[#60A5FA] font-bold shrink-0">·</span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-[#E5E7EB] dark:border-white/10 flex flex-wrap items-center justify-between gap-3">
                <div className="text-[12.5px] text-[#6B7280] dark:text-[#AEAEB2]">
                  Tools:{' '}
                  <span className="text-[#111827] dark:text-[#F5F5F7] font-medium">
                    {activeStudy.tools.join(' · ')}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenWindow('contact')}
                  className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#2563EB] dark:text-[#60A5FA] hover:underline underline-offset-4"
                >
                  <span>Discuss similar work</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};
