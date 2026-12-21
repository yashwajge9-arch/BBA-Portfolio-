import React, { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Eye,
  Globe,
  Lock,
  RotateCw,
} from 'lucide-react';
import { SAFARI_TABS, SafariTab } from '../../data/portfolioData';

interface SafariWindowProps {
  activeTabId: string;
  onChangeTab: (tabId: string) => void;
}

export const SafariWindow: React.FC<SafariWindowProps> = ({ activeTabId, onChangeTab }) => {
  const [reloadKey, setReloadKey] = useState<number>(0);
  const [viewMode, setViewMode] = useState<'live' | 'preview'>('live');
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [showEmbedTip, setShowEmbedTip] = useState<boolean>(false);

  const currentTab: SafariTab =
    SAFARI_TABS.find((t) => t.id === activeTabId) ?? SAFARI_TABS[0];

  useEffect(() => {
    setIsLoading(true);
    setShowEmbedTip(false);
    const tipTimer = window.setTimeout(() => {
      setShowEmbedTip(true);
    }, 3200);
    return () => window.clearTimeout(tipTimer);
  }, [activeTabId, reloadKey, viewMode]);

  const handleReload = () => {
    setViewMode('live');
    setReloadKey((k) => k + 1);
  };

  return (
    <div className="flex-1 min-h-0 flex flex-col bg-[#F8FAFC] dark:bg-[#1C1C1E] transition-colors duration-500">
      {/* Safari Unified Toolbar */}
      <div className="shrink-0 bg-[#F3F4F6] dark:bg-[#252528] border-b border-[#E5E7EB] dark:border-white/10 px-3 py-2 flex items-center gap-2 sm:gap-3 transition-colors duration-500">
        <div className="flex items-center gap-0.5 shrink-0">
          <button
            type="button"
            disabled
            aria-label="Go back"
            className="p-1.5 rounded-md text-[#374151] dark:text-[#D1D5DB] opacity-30"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            disabled
            aria-label="Go forward"
            className="p-1.5 rounded-md text-[#374151] dark:text-[#D1D5DB] opacity-30"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Address Bar */}
        <div className="flex-1 min-w-0 h-8 rounded-[9px] bg-white dark:bg-[#1C1C1E] border border-[#E5E7EB] dark:border-white/12 px-3 flex items-center gap-2 shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition-colors duration-500">
          <Lock className="w-3 h-3 text-[#6B7280] dark:text-[#AEAEB2] shrink-0" aria-hidden="true" />
          <span className="text-[12.5px] font-medium text-[#111827] dark:text-[#F5F5F7] truncate flex-1 text-center select-text">
            {currentTab.displayUrl}
          </span>
          <button
            type="button"
            onClick={handleReload}
            aria-label="Reload page"
            title="Reload"
            className="text-[#6B7280] dark:text-[#AEAEB2] hover:text-[#111827] dark:hover:text-white transition-colors shrink-0"
          >
            <RotateCw className={`w-3.5 h-3.5 ${isLoading && viewMode === 'live' ? 'animate-spin' : ''}`} />
          </button>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => setViewMode((m) => (m === 'live' ? 'preview' : 'live'))}
            title={viewMode === 'live' ? 'Switch to summary card' : 'Switch to live browser view'}
            className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1.5 rounded-[8px] text-[12px] font-medium text-[#374151] dark:text-[#E5E7EB] hover:bg-black/6 dark:hover:bg-white/10 transition-colors"
          >
            {viewMode === 'live' ? <Eye className="w-3.5 h-3.5" /> : <Globe className="w-3.5 h-3.5" />}
            <span>{viewMode === 'live' ? 'Card View' : 'Live View'}</span>
          </button>

          <a
            href={currentTab.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-[8px] bg-[#111827] dark:bg-white text-white dark:text-[#111827] text-[12px] font-medium hover:bg-[#1F2937] dark:hover:bg-[#E5E7EB] transition-colors whitespace-nowrap"
          >
            <span className="hidden sm:inline">Open</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* Single Focused Tab Strip */}
      {SAFARI_TABS.length > 1 && (
        <div className="shrink-0 bg-[#EBEEF2] dark:bg-[#2C2C2E] border-b border-[#E5E7EB] dark:border-white/10 px-2 pt-1.5 flex items-center gap-1">
          {SAFARI_TABS.map((tab) => {
            const isActive = tab.id === activeTabId;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onChangeTab(tab.id)}
                className={`flex-1 max-w-[320px] px-3 py-1.5 rounded-t-[8px] text-[12px] font-medium truncate transition-colors flex items-center justify-center gap-1.5 ${
                  isActive
                    ? 'bg-white dark:bg-[#1C1C1E] text-[#111827] dark:text-[#F5F5F7]'
                    : 'text-[#6B7280] dark:text-[#AEAEB2]'
                }`}
              >
                <Globe className="w-3 h-3 shrink-0 opacity-70" aria-hidden="true" />
                <span className="truncate">{tab.displayUrl}</span>
              </button>
            );
          })}
        </div>
      )}

      {/* Browser Viewport */}
      <div className="relative flex-1 min-h-0 bg-white dark:bg-[#1C1C1E] overflow-hidden">
        {viewMode === 'live' ? (
          <>
            <iframe
              key={`${currentTab.id}-${reloadKey}`}
              src={currentTab.url}
              title={currentTab.title}
              onLoad={() => setIsLoading(false)}
              className="w-full h-full border-0 bg-white"
              sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
              referrerPolicy="no-referrer-when-downgrade"
            />

            {showEmbedTip && (
              <div className="absolute bottom-3 left-3 right-3 sm:left-auto sm:right-3 sm:max-w-[390px] rounded-[14px] bg-white/95 dark:bg-[#252528]/95 backdrop-blur-md border border-[#E5E7EB] dark:border-white/12 shadow-lg px-4 py-3 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-[12px] font-semibold text-[#111827] dark:text-[#F5F5F7] truncate">
                    Trouble viewing {currentTab.displayUrl}?
                  </p>
                  <p className="text-[11px] text-[#6B7280] dark:text-[#AEAEB2] leading-snug">
                    Some sites restrict embedded previewing.
                  </p>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => setViewMode('preview')}
                    className="px-2.5 py-1.5 rounded-lg bg-[#F3F4F6] dark:bg-[#3A3A3C] text-[#111827] dark:text-white text-[11.5px] font-medium hover:bg-[#E5E7EB] dark:hover:bg-[#48484A]"
                  >
                    Card
                  </button>
                  <a
                    href={currentTab.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-2.5 py-1.5 rounded-lg bg-[#2563EB] text-white text-[11.5px] font-medium hover:bg-[#1D4ED8] inline-flex items-center gap-0.5"
                  >
                    <span>Open</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                </div>
              </div>
            )}
          </>
        ) : (
          <div className="mac-scroll h-full overflow-y-auto flex items-center justify-center p-6 sm:p-10 bg-gradient-to-br from-[#F8FAFC] via-[#EFF6FF] to-[#FFFFFF] dark:from-[#1C1C1E] dark:via-[#162038] dark:to-[#1C1C1E]">
            <div className="w-full max-w-[520px] rounded-[20px] bg-white dark:bg-[#252528] border border-[#E5E7EB] dark:border-white/12 shadow-sm p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <div
                  className="w-11 h-11 rounded-[12px] flex items-center justify-center text-white font-bold text-[14px] shrink-0"
                  style={{ backgroundColor: currentTab.accent }}
                >
                  SD
                </div>
                <div className="min-w-0">
                  <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#9CA3AF] dark:text-[#8E8E93]">
                    Safari Preview
                  </div>
                  <h3 className="text-[18px] font-bold text-[#111827] dark:text-[#F5F5F7] truncate">
                    {currentTab.displayUrl}
                  </h3>
                </div>
              </div>

              <p className="mt-4 text-[14px] font-semibold text-[#2563EB] dark:text-[#60A5FA]">
                {currentTab.subtitle}
              </p>
              <p className="mt-2 text-[14.5px] text-[#374151] dark:text-[#D1D5DB] leading-[1.65]">
                {currentTab.description}
              </p>

              <ul className="mt-5 space-y-2 border-t border-[#E5E7EB] dark:border-white/10 pt-4">
                {currentTab.highlights.map((item) => (
                  <li key={item} className="text-[13.5px] text-[#4B5563] dark:text-[#AEAEB2] flex items-start gap-2">
                    <span className="text-[#2563EB] dark:text-[#60A5FA] font-bold mt-0.5">·</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap items-center gap-2.5">
                <a
                  href={currentTab.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-[12px] bg-[#111827] dark:bg-white text-white dark:text-[#111827] text-[13.5px] font-medium hover:bg-[#1F2937] dark:hover:bg-[#E5E7EB] transition-colors"
                >
                  <span>Visit {currentTab.displayUrl}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <button
                  type="button"
                  onClick={() => setViewMode('live')}
                  className="px-4 py-2.5 rounded-[12px] bg-[#F3F4F6] dark:bg-[#2C2C2E] text-[#111827] dark:text-[#F5F5F7] text-[13.5px] font-medium hover:bg-[#E5E7EB] dark:hover:bg-[#3A3A3C] transition-colors"
                >
                  Try Live Embed
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
