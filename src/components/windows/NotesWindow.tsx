import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import {
  NOTE_SECTIONS,
  NoteSection,
  PORTFOLIO_CONFIG,
  SERVICES,
  TOOLKIT_GROUPS,
  WindowId,
} from '../../data/portfolioData';

interface NotesWindowProps {
  onOpenWindow: (id: WindowId) => void;
  onCopyEmail: () => void;
}

export const NotesWindow: React.FC<NotesWindowProps> = ({ onOpenWindow, onCopyEmail }) => {
  const [activeId, setActiveId] = useState<NoteSection['id']>('about');

  const aboutItems = NOTE_SECTIONS.filter((s) => s.group === 'ABOUT');
  const workItems = NOTE_SECTIONS.filter((s) => s.group === 'WORK WITH ME');
  const activeSection = NOTE_SECTIONS.find((s) => s.id === activeId) ?? NOTE_SECTIONS[0];

  const renderSidebarGroup = (label: string, items: NoteSection[]) => (
    <div className="space-y-1">
      <div className="px-2.5 text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#9CA3AF] dark:text-[#8E8E93]">
        {label}
      </div>
      <div className="space-y-0.5">
        {items.map((item) => {
          const isActive = item.id === activeId;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveId(item.id)}
              className="relative w-full text-left px-3 py-2.5 rounded-[10px] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
            >
              {isActive && (
                <motion.div
                  layoutId="notes-active-pill"
                  transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                  className="absolute inset-0 rounded-[10px] bg-[#FDE68A] dark:bg-[#B48A1E]/45"
                />
              )}
              <div className="relative z-10">
                <div
                  className={`text-[13.5px] font-semibold leading-tight ${
                    isActive ? 'text-[#111827] dark:text-[#FEF08A]' : 'text-[#1F2937] dark:text-[#E5E7EB]'
                  }`}
                >
                  {item.title}
                </div>
                <div
                  className={`text-[11.5px] mt-0.5 truncate ${
                    isActive ? 'text-[#78350F]/80 dark:text-[#FDE68A]/80' : 'text-[#6B7280] dark:text-[#AEAEB2]'
                  }`}
                >
                  {item.subtitle}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );

  return (
    <div className="flex-1 min-h-0 flex flex-col sm:flex-row">
      {/* Apple Notes Left Sidebar */}
      <aside
        aria-label="Notes navigation"
        className="w-full sm:w-[228px] shrink-0 bg-[#F9FAFB] dark:bg-[#252528] border-b sm:border-b-0 sm:border-r border-[#E5E7EB] dark:border-white/10 p-3 flex sm:flex-col gap-3 sm:gap-5 overflow-x-auto sm:overflow-y-auto mac-scroll transition-colors duration-500"
      >
        <div className="flex sm:hidden gap-1.5 min-w-max">
          {NOTE_SECTIONS.map((item) => {
            const isActive = item.id === activeId;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveId(item.id)}
                className={`relative px-3 py-1.5 rounded-lg text-[12.5px] font-medium whitespace-nowrap transition-colors ${
                  isActive
                    ? 'text-[#111827] dark:text-[#FEF08A]'
                    : 'text-[#6B7280] dark:text-[#AEAEB2] hover:text-[#111827] dark:hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="notes-mobile-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-lg bg-[#FDE68A] dark:bg-[#B48A1E]/45"
                  />
                )}
                <span className="relative z-10">{item.title}</span>
              </button>
            );
          })}
        </div>

        <div className="hidden sm:flex sm:flex-col gap-5">
          {renderSidebarGroup('ABOUT', aboutItems)}
          {renderSidebarGroup('WORK WITH ME', workItems)}
        </div>
      </aside>

      {/* Right Content Pane */}
      <div className="flex-1 min-h-0 bg-white dark:bg-[#1C1C1E] overflow-y-auto mac-scroll px-6 sm:px-8 py-6 selectable-text transition-colors duration-500">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeId}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-[540px]"
          >
            <div className="text-[11px] font-medium uppercase tracking-[0.12em] text-[#9CA3AF] dark:text-[#8E8E93]">
              {activeSection.updatedAt}
            </div>
            <h3 className="mt-1.5 text-[26px] font-bold tracking-[-0.025em] text-[#111827] dark:text-[#F5F5F7]">
              {activeSection.title}
            </h3>

            {activeId === 'about' && (
              <div className="mt-5 space-y-4 text-[15px] text-[#374151] dark:text-[#D1D5DB] leading-[1.7]">
                <p>
                  Most marketers either understand spreadsheets or understand creative storytelling.
                  My goal with <strong className="font-semibold text-[#111827] dark:text-[#F5F5F7]">BBA in Digital Business</strong>{' '}
                  has been to build fluency in both.
                </p>
                <p>
                  Inside the classroom at K.P.B. Hinduja College (IIDE), I study e-commerce unit
                  economics, consumer behavior, and analytics. Outside the classroom, I test those
                  ideas directly through agency campaigns, content production, and client work in
                  Mumbai.
                </p>
                <p>
                  I believe good digital work feels effortless to the audience while staying
                  accountable to growth metrics underneath.
                </p>
              </div>
            )}

            {activeId === 'experience' && (
              <div className="mt-5 space-y-6">
                <div className="pb-5 border-b border-[#E5E7EB] dark:border-white/10">
                  <div className="flex items-baseline justify-between gap-3">
                    <h4 className="text-[16px] font-semibold text-[#111827] dark:text-[#F5F5F7]">
                      Co-Founder — Mumbai Digital Marketing Agency
                    </h4>
                    <span className="text-[12px] text-[#9CA3AF] dark:text-[#8E8E93] shrink-0 font-tabular">Current</span>
                  </div>
                  <p className="mt-2 text-[14.5px] text-[#374151] dark:text-[#D1D5DB] leading-[1.68]">
                    Partnering with local Mumbai shops, cafes, and studios to turn offline
                    reputation into consistent online discovery, short-form content pipelines, and
                    trackable customer inquiries.
                  </p>
                </div>

                <div className="pb-5 border-b border-[#E5E7EB] dark:border-white/10">
                  <div className="flex items-baseline justify-between gap-3">
                    <h4 className="text-[16px] font-semibold text-[#111827] dark:text-[#F5F5F7]">
                      Freelance Creative &amp; Digital Specialist
                    </h4>
                    <span className="text-[12px] text-[#9CA3AF] dark:text-[#8E8E93] shrink-0 font-tabular">Ongoing</span>
                  </div>
                  <p className="mt-2 text-[14.5px] text-[#374151] dark:text-[#D1D5DB] leading-[1.68]">
                    Crafting high-retention video edits, social reels, and digital portfolios. Explore
                    recent visual editing work in Safari on{' '}
                    <button
                      type="button"
                      onClick={() => onOpenWindow('safari')}
                      className="text-[#2563EB] dark:text-[#60A5FA] font-medium underline underline-offset-4 decoration-[#2563EB]/40 hover:decoration-[#2563EB]"
                    >
                      superdragon.in ↗
                    </button>
                    .
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenWindow('case-studies')}
                  className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#2563EB] dark:text-[#60A5FA] hover:underline underline-offset-4"
                >
                  <span>Browse Case Studies folder</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            )}

            {activeId === 'toolkit' && (
              <div className="mt-5 space-y-5">
                <p className="text-[14.5px] text-[#374151] dark:text-[#D1D5DB] leading-[1.6]">
                  The everyday stack I rely on for strategy, paid growth, analytics, and fast
                  creative execution.
                </p>
                <div className="divide-y divide-[#E5E7EB] dark:divide-white/10">
                  {TOOLKIT_GROUPS.map((group) => (
                    <div key={group.category} className="py-3.5 first:pt-1">
                      <div className="text-[11px] font-semibold uppercase tracking-[0.11em] text-[#9CA3AF] dark:text-[#8E8E93]">
                        {group.category}
                      </div>
                      <div className="mt-1.5 text-[15px] font-medium text-[#111827] dark:text-[#F5F5F7] leading-relaxed">
                        {group.tools.join(' · ')}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeId === 'services' && (
              <div className="mt-5 space-y-4">
                <p className="text-[14.5px] text-[#374151] dark:text-[#D1D5DB] leading-[1.6]">
                  Ways we can collaborate on internships, brand launches, or ongoing growth support.
                </p>
                <div className="divide-y divide-[#E5E7EB] dark:divide-white/10">
                  {SERVICES.map((service) => (
                    <div key={service.number} className="py-3.5 flex gap-3.5">
                      <span className="text-[12px] font-semibold text-[#9CA3AF] dark:text-[#8E8E93] font-tabular pt-0.5">
                        {service.number}
                      </span>
                      <div>
                        <h4 className="text-[15px] font-semibold text-[#111827] dark:text-[#F5F5F7]">{service.title}</h4>
                        <p className="mt-0.5 text-[14px] text-[#4B5563] dark:text-[#AEAEB2] leading-relaxed">
                          {service.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => onOpenWindow('services')}
                  className="mt-2 inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#111827] dark:bg-white text-white dark:text-[#111827] text-[13px] font-medium hover:bg-[#1F2937] dark:hover:bg-[#E5E7EB] transition-colors"
                >
                  <span>Open Services Window</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            )}

            {activeId === 'contact' && (
              <div className="mt-5 space-y-4">
                <p className="text-[15px] text-[#374151] dark:text-[#D1D5DB] leading-[1.68]">
                  Always happy to chat about digital marketing internships, agency retainers, or
                  creative editing collaborations.
                </p>
                <div className="rounded-[14px] bg-[#FEF9C3]/55 dark:bg-[#B48A1E]/22 p-4 space-y-2.5 border border-[#FDE68A]/80 dark:border-[#FDE68A]/25">
                  <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#854D0E] dark:text-[#FDE68A]">
                    Direct Email
                  </div>
                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={onCopyEmail}
                      className="text-[15px] font-semibold text-[#111827] dark:text-white underline underline-offset-4 decoration-[#CA8A04]"
                    >
                      {PORTFOLIO_CONFIG.email}
                    </button>
                    <span className="text-[12px] text-[#78350F] dark:text-[#FDE68A]/80">Click to copy</span>
                  </div>
                </div>
                <div className="pt-1 flex flex-wrap gap-2.5">
                  <a
                    href={PORTFOLIO_CONFIG.bookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#111827] dark:bg-white text-white dark:text-[#111827] text-[13px] font-medium hover:bg-[#1F2937] dark:hover:bg-[#E5E7EB] transition-colors"
                  >
                    <span>Book a call</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    onClick={() => onOpenWindow('contact')}
                    className="px-4 py-2 rounded-full bg-[#F3F4F6] dark:bg-[#2C2C2E] text-[#111827] dark:text-[#F5F5F7] text-[13px] font-medium hover:bg-[#E5E7EB] dark:hover:bg-[#3A3A3C] transition-colors"
                  >
                    Open Contact Window
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};
