import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Globe, Star } from 'lucide-react';
import { WEBSITES } from '../../data/portfolioData';
import { SafariAppIcon } from '../MacIcons';

interface WebsitesWindowProps {
  onOpenInSafari: (tabId: string) => void;
}

type SidebarFilter = 'all' | 'favorites';

const SIDEBAR_ITEMS: { id: SidebarFilter; label: string; icon: React.ReactNode }[] = [
  { id: 'all', label: 'All Sites', icon: <Globe className="w-3.5 h-3.5" aria-hidden="true" /> },
  { id: 'favorites', label: 'Favorites', icon: <Star className="w-3.5 h-3.5" aria-hidden="true" /> },
];

export const WebsitesWindow: React.FC<WebsitesWindowProps> = ({ onOpenInSafari }) => {
  const [filter, setFilter] = useState<SidebarFilter>('all');

  const visibleSites = WEBSITES.filter((site) =>
    filter === 'all' ? true : site.group === filter
  );

  return (
    <div className="flex-1 min-h-0 flex flex-col sm:flex-row">
      {/* Finder Sidebar */}
      <aside
        aria-label="Finder sidebar"
        className="w-full sm:w-[196px] shrink-0 bg-[#F9FAFB] dark:bg-[#252528] border-b sm:border-b-0 sm:border-r border-[#E5E7EB] dark:border-white/10 p-3 flex sm:flex-col gap-1.5 overflow-x-auto sm:overflow-y-auto transition-colors duration-500"
      >
        <div className="hidden sm:block px-2.5 pb-1 text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#9CA3AF] dark:text-[#8E8E93]">
          Locations
        </div>
        <div className="flex sm:flex-col gap-1 min-w-max sm:min-w-0">
          {SIDEBAR_ITEMS.map((item) => {
            const isActive = filter === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setFilter(item.id)}
                className={`relative flex items-center gap-2 px-3 py-1.5 rounded-[8px] text-[13px] font-medium whitespace-nowrap transition-colors ${
                  isActive
                    ? 'text-[#1D4ED8] dark:text-white'
                    : 'text-[#4B5563] dark:text-[#AEAEB2] hover:text-[#111827] dark:hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="finder-websites-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-[8px] bg-[#DBEAFE] dark:bg-[#0A84FF]/30"
                  />
                )}
                <span className="relative z-10 flex items-center gap-2">
                  {item.icon}
                  <span>{item.label}</span>
                </span>
              </button>
            );
          })}
        </div>

        <div className="hidden sm:block mt-auto pt-4 px-2.5 text-[11px] text-[#9CA3AF] dark:text-[#8E8E93] leading-snug">
          Clicking <span className="text-[#374151] dark:text-[#E5E7EB] font-medium">superdragon.in</span> opens it directly inside Safari.
        </div>
      </aside>

      {/* Finder Main Grid */}
      <div className="flex-1 min-h-0 bg-white dark:bg-[#1C1C1E] overflow-y-auto mac-scroll p-5 sm:p-6 selectable-text transition-colors duration-500">
        <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#E5E7EB] dark:border-white/10">
          <div>
            <h2 className="text-[18px] font-bold tracking-[-0.02em] text-[#111827] dark:text-[#F5F5F7]">
              My Websites
            </h2>
            <p className="text-[12.5px] text-[#6B7280] dark:text-[#AEAEB2] mt-0.5">
              {visibleSites.length} {visibleSites.length === 1 ? 'item' : 'items'} · Launch in Safari or open live
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenInSafari('superdragon')}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#EFF6FF] dark:bg-[#0A84FF]/20 text-[#1D4ED8] dark:text-[#60A5FA] text-[12px] font-semibold hover:bg-[#DBEAFE] dark:hover:bg-[#0A84FF]/30 transition-colors shrink-0"
          >
            <SafariAppIcon className="w-4 h-4" />
            <span>Open Safari</span>
          </button>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4">
          {visibleSites.map((site) => (
            <div
              key={site.id}
              className={`rounded-[16px] p-4 sm:p-5 border transition-all ${
                site.featured
                  ? 'bg-[#F8FAFC] dark:bg-[#252528] border-[#BFDBFE] dark:border-[#60A5FA]/35 shadow-sm'
                  : 'bg-white dark:bg-[#232326] border-[#E5E7EB] dark:border-white/10 hover:border-[#CBD5E1] dark:hover:border-white/20'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                <div
                  className={`w-12 h-12 rounded-[14px] bg-gradient-to-br ${site.badgeBg} text-white flex items-center justify-center font-bold text-[15px] tracking-tight shrink-0 shadow-sm`}
                >
                  {site.badgeText}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-[16px] font-bold text-[#111827] dark:text-[#F5F5F7] tracking-[-0.015em]">
                      {site.title}
                    </h3>
                    {site.featured && (
                      <span className="text-[11px] font-semibold text-[#1D4ED8] dark:text-[#60A5FA]">
                        · Featured
                      </span>
                    )}
                  </div>
                  <p className="text-[13px] font-medium text-[#2563EB] dark:text-[#60A5FA] mt-0.5">
                    {site.subtitle}
                  </p>
                  <p className="text-[13.5px] text-[#4B5563] dark:text-[#AEAEB2] leading-[1.58] mt-2">
                    {site.description}
                  </p>

                  <div className="mt-4 flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => onOpenInSafari('superdragon')}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[10px] bg-[#111827] dark:bg-white text-white dark:text-[#111827] text-[12.5px] font-medium hover:bg-[#1F2937] dark:hover:bg-[#E5E7EB] transition-colors"
                    >
                      <SafariAppIcon className="w-3.5 h-3.5" />
                      <span>{site.actionLabel}</span>
                    </button>

                    <a
                      href={site.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-3.5 py-2 rounded-[10px] bg-[#F3F4F6] dark:bg-[#2C2C2E] text-[#111827] dark:text-[#F5F5F7] text-[12.5px] font-medium hover:bg-[#E5E7EB] dark:hover:bg-[#3A3A3C] transition-colors"
                    >
                      <span>Visit live site</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
