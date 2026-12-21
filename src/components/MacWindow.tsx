import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { WindowId } from '../data/portfolioData';

export interface WindowPosition {
  x: number;
  y: number;
}

interface MacWindowProps {
  id: WindowId;
  title: string;
  subtitle?: string;
  zIndex: number;
  isFocused: boolean;
  isMaximized: boolean;
  position: WindowPosition;
  width: number;
  height: number;
  onFocus: (id: WindowId) => void;
  onClose: (id: WindowId) => void;
  onMinimize: (id: WindowId) => void;
  onToggleMaximize: (id: WindowId) => void;
  onMove: (id: WindowId, pos: WindowPosition) => void;
  toolbarExtra?: React.ReactNode;
  hideTitleOnCenter?: boolean;
  isMobile: boolean;
  children: React.ReactNode;
}

export const WINDOW_SPRING = {
  type: 'spring' as const,
  stiffness: 260,
  damping: 26,
  mass: 0.8,
};

export const MacWindow: React.FC<MacWindowProps> = ({
  id,
  title,
  zIndex,
  isFocused,
  isMaximized,
  position,
  width,
  height,
  onFocus,
  onClose,
  onMinimize,
  onToggleMaximize,
  onMove,
  toolbarExtra,
  hideTitleOnCenter = false,
  isMobile,
  children,
}) => {
  const dragState = useRef<{
    dragging: boolean;
    startX: number;
    startY: number;
    origX: number;
    origY: number;
  }>({ dragging: false, startX: 0, startY: 0, origX: 0, origY: 0 });

  const handlePointerDownTitleBar = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isMobile || isMaximized) return;
    if ((e.target as HTMLElement).closest('button, a, input')) return;
    onFocus(id);
    e.currentTarget.setPointerCapture(e.pointerId);
    dragState.current = {
      dragging: true,
      startX: e.clientX,
      startY: e.clientY,
      origX: position.x,
      origY: position.y,
    };
  };

  const handlePointerMoveTitleBar = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragState.current.dragging) return;
    const dx = e.clientX - dragState.current.startX;
    const dy = e.clientY - dragState.current.startY;
    const maxX = Math.max(0, window.innerWidth - 180);
    const maxY = Math.max(36, window.innerHeight - 130);
    const nextX = Math.min(maxX, Math.max(-width + 180, dragState.current.origX + dx));
    const nextY = Math.min(maxY, Math.max(34, dragState.current.origY + dy));
    onMove(id, { x: nextX, y: nextY });
  };

  const handlePointerUpTitleBar = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragState.current.dragging) return;
    dragState.current.dragging = false;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // ignore if capture already released
    }
  };

  // Responsive layout positioning
  const desktopStyle: React.CSSProperties = isMaximized
    ? {
        position: 'fixed',
        top: 34,
        left: 14,
        right: 14,
        bottom: 86,
        zIndex,
      }
    : {
        position: 'fixed',
        top: position.y,
        left: position.x,
        width: `min(${width}px, calc(100vw - 28px))`,
        height: `min(${height}px, calc(100vh - 128px))`,
        zIndex,
      };

  const mobileStyle: React.CSSProperties = {
    position: 'fixed',
    top: 38,
    left: 10,
    right: 10,
    bottom: 86,
    zIndex,
  };

  return (
    <motion.section
      role="dialog"
      aria-label={title}
      style={isMobile ? mobileStyle : desktopStyle}
      initial={{ opacity: 0, scale: 0.92, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.92, y: 10 }}
      transition={WINDOW_SPRING}
      onMouseDown={() => onFocus(id)}
      className={`mac-window-shadow bg-white dark:bg-[#1C1C1E] text-[#111827] dark:text-[#F5F5F7] rounded-[20px] flex flex-col overflow-hidden transition-colors duration-500 ease-out ${
        isFocused ? 'ring-1 ring-black/5 dark:ring-white/12' : 'opacity-[0.98]'
      }`}
    >
      {/* Window Title Bar */}
      <div
        onPointerDown={handlePointerDownTitleBar}
        onPointerMove={handlePointerMoveTitleBar}
        onPointerUp={handlePointerUpTitleBar}
        onDoubleClick={() => {
          if (!isMobile) onToggleMaximize(id);
        }}
        className={`h-11 shrink-0 px-4 flex items-center justify-between border-b border-[#F1F5F9] dark:border-white/10 bg-white/95 dark:bg-[#232326]/95 select-none transition-colors duration-500 ease-out ${
          !isMobile && !isMaximized ? 'cursor-grab active:cursor-grabbing' : ''
        }`}
      >
        {/* Classic macOS Traffic Lights */}
        <div className="flex items-center gap-2 shrink-0 group">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onClose(id);
            }}
            aria-label={`Close ${title}`}
            title="Close"
            className="w-3 h-3 rounded-full bg-[#FF5F56] hover:brightness-95 transition-all flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5F56]"
          >
            <span className="opacity-0 group-hover:opacity-100 text-[9px] font-bold leading-none text-[#7A0C06]">
              ×
            </span>
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onMinimize(id);
            }}
            aria-label={`Minimize ${title}`}
            title="Minimize"
            className="w-3 h-3 rounded-full bg-[#FFBD2E] hover:brightness-95 transition-all flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFBD2E]"
          >
            <span className="opacity-0 group-hover:opacity-100 text-[9px] font-bold leading-none text-[#784A00]">
              −
            </span>
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              if (!isMobile) onToggleMaximize(id);
            }}
            aria-label={`${isMaximized ? 'Restore' : 'Expand'} ${title}`}
            title={isMaximized ? 'Restore' : 'Expand'}
            className="hidden sm:flex w-3 h-3 rounded-full bg-[#27C93F] hover:brightness-95 transition-all items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#27C93F]"
          >
            <span className="opacity-0 group-hover:opacity-100 text-[8px] font-bold leading-none text-[#0B5A18]">
              +
            </span>
          </button>
        </div>

        {/* Center Title or custom toolbar */}
        <div className="flex-1 flex items-center justify-center px-3 min-w-0">
          {toolbarExtra ? (
            toolbarExtra
          ) : !hideTitleOnCenter ? (
            <span className="text-[13px] font-semibold text-[#374151] dark:text-[#E5E7EB] truncate transition-colors duration-500">
              {title}
            </span>
          ) : null}
        </div>

        {/* Right spacer to balance traffic lights */}
        <div className="w-[52px] shrink-0" aria-hidden="true" />
      </div>

      {/* Window Body */}
      <div className="flex-1 min-h-0 flex flex-col overflow-hidden bg-white dark:bg-[#1C1C1E] transition-colors duration-500 ease-out">
        {children}
      </div>
    </motion.section>
  );
};
