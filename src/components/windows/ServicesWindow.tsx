import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES, WindowId } from '../../data/portfolioData';

interface ServicesWindowProps {
  onOpenWindow: (id: WindowId) => void;
}

export const ServicesWindow: React.FC<ServicesWindowProps> = ({ onOpenWindow }) => {
  return (
    <div className="mac-scroll flex-1 overflow-y-auto px-6 sm:px-9 py-6 sm:py-8 selectable-text transition-colors duration-500 ease-out">
      <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#9CA3AF] dark:text-[#8E8E93]">
        What I can help with
      </div>

      <h2
        className="mt-2 text-[28px] sm:text-[34px] font-bold tracking-[-0.03em] text-[#111827] dark:text-[#F5F5F7] leading-[1.12]"
        style={{ textWrap: 'balance' }}
      >
        Digital strategy for online growth.
      </h2>

      <div className="mt-7 divide-y divide-[#E5E7EB] dark:divide-white/10 border-t border-b border-[#E5E7EB] dark:border-white/10">
        {SERVICES.map((service) => (
          <div
            key={service.number}
            className="py-5 flex items-start gap-4 sm:gap-6 group"
          >
            <span className="text-[13px] font-semibold text-[#9CA3AF] dark:text-[#8E8E93] font-tabular pt-1 shrink-0 w-6">
              {service.number}
            </span>
            <div className="min-w-0">
              <h3 className="text-[17px] font-semibold tracking-[-0.015em] text-[#111827] dark:text-[#F5F5F7] group-hover:text-[#1D4ED8] dark:group-hover:text-[#60A5FA] transition-colors">
                {service.title}
              </h3>
              <p className="mt-1 text-[14.5px] text-[#4B5563] dark:text-[#AEAEB2] leading-[1.6]">
                {service.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-7 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => onOpenWindow('contact')}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-[12px] bg-[#111827] dark:bg-white text-white dark:text-[#111827] text-[14px] font-medium hover:bg-[#1F2937] dark:hover:bg-[#E5E7EB] active:scale-[0.98] transition-all"
        >
          <span>Discuss a project</span>
          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => onOpenWindow('case-studies')}
          className="px-4 py-3 rounded-[12px] bg-[#F3F4F6] dark:bg-[#2C2C2E] text-[#111827] dark:text-[#F5F5F7] text-[14px] font-medium hover:bg-[#E5E7EB] dark:hover:bg-[#3A3A3C] transition-colors"
        >
          See case studies
        </button>
      </div>
    </div>
  );
};
