/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { PORTFOLIO_CONFIG, WindowId } from './data/portfolioData';
import { DesktopIcons, Dock, HeroWidget, MenuBar, Wallpaper } from './components/DesktopChrome';
import { ControlCenter, ControlCenterState } from './components/ControlCenter';
import { MacWindow, WindowPosition } from './components/MacWindow';
import { AboutWindow } from './components/windows/AboutWindow';
import { NotesWindow } from './components/windows/NotesWindow';
import { ServicesWindow } from './components/windows/ServicesWindow';
import { ContactWindow } from './components/windows/ContactWindow';
import { WebsitesWindow } from './components/windows/WebsitesWindow';
import { SafariWindow } from './components/windows/SafariWindow';
import { CaseStudiesWindow } from './components/windows/CaseStudiesWindow';
import { BlogsWindow } from './components/windows/BlogsWindow';
import { ResumeWindow } from './components/windows/ResumeWindow';

interface WindowMeta {
  title: string;
  width: number;
  height: number;
  defaultPos: (vw: number, vh: number) => WindowPosition;
}

const clampX = (x: number, w: number, vw: number) =>
  Math.max(16, Math.min(x, Math.max(16, vw - w - 16)));
const clampY = (y: number, h: number, vh: number) =>
  Math.max(40, Math.min(y, Math.max(40, vh - h - 94)));

const WINDOW_META: Record<WindowId, WindowMeta> = {
  about: {
    title: 'About me',
    width: 600,
    height: 560,
    defaultPos: (vw, vh) => {
      if (vw >= 1180) {
        return { x: clampX(Math.round(vw * 0.34), 600, vw), y: clampY(68, 560, vh) };
      }
      return { x: clampX(Math.round((vw - 600) / 2), 600, vw), y: clampY(64, 560, vh) };
    },
  },
  notes: {
    title: 'Notes',
    width: 780,
    height: 540,
    defaultPos: (vw, vh) => ({
      x: clampX(Math.round((vw - 780) / 2) + 20, 780, vw),
      y: clampY(76, 540, vh),
    }),
  },
  blogs: {
    title: 'Blogs',
    width: 860,
    height: 580,
    defaultPos: (vw, vh) => ({
      x: clampX(Math.round((vw - 860) / 2) + 10, 860, vw),
      y: clampY(62, 580, vh),
    }),
  },
  websites: {
    title: 'My Websites',
    width: 720,
    height: 500,
    defaultPos: (vw, vh) => ({
      x: clampX(Math.round((vw - 720) / 2) - 18, 720, vw),
      y: clampY(82, 500, vh),
    }),
  },
  safari: {
    title: 'Safari — superdragon.in',
    width: 900,
    height: 580,
    defaultPos: (vw, vh) => ({
      x: clampX(Math.round((vw - 900) / 2), 900, vw),
      y: clampY(58, 580, vh),
    }),
  },
  services: {
    title: 'Services',
    width: 620,
    height: 590,
    defaultPos: (vw, vh) => ({
      x: clampX(Math.round((vw - 620) / 2) + 32, 620, vw),
      y: clampY(66, 590, vh),
    }),
  },
  contact: {
    title: 'Contact',
    width: 520,
    height: 460,
    defaultPos: (vw, vh) => ({
      x: clampX(Math.round((vw - 520) / 2) + 48, 520, vw),
      y: clampY(108, 460, vh),
    }),
  },
  'case-studies': {
    title: 'Case Studies',
    width: 820,
    height: 560,
    defaultPos: (vw, vh) => ({
      x: clampX(Math.round((vw - 820) / 2) - 10, 820, vw),
      y: clampY(70, 560, vh),
    }),
  },
  resume: {
    title: 'Resume.pdf — Preview',
    width: 740,
    height: 590,
    defaultPos: (vw, vh) => ({
      x: clampX(Math.round((vw - 740) / 2) + 12, 740, vw),
      y: clampY(56, 590, vh),
    }),
  },
};

const ALL_WINDOW_IDS = Object.keys(WINDOW_META) as WindowId[];

interface WindowState {
  isOpen: boolean;
  isMinimized: boolean;
  isMaximized: boolean;
  zIndex: number;
  position: WindowPosition;
}

function createInitialWindows(vw: number, vh: number): Record<WindowId, WindowState> {
  const initial = {} as Record<WindowId, WindowState>;
  ALL_WINDOW_IDS.forEach((id) => {
    const isAbout = id === 'about';
    initial[id] = {
      isOpen: isAbout,
      isMinimized: false,
      isMaximized: false,
      zIndex: isAbout ? 20 : 10,
      position: WINDOW_META[id].defaultPos(vw, vh),
    };
  });
  return initial;
}

function getInitialTheme(): 'light' | 'dark' {
  if (typeof window === 'undefined') return 'light';
  try {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(getInitialTheme);
  const [controlCenterOpen, setControlCenterOpen] = useState<boolean>(false);
  const [ccState, setCcState] = useState<ControlCenterState>({
    wifi: true,
    bluetooth: true,
    airdrop: true,
    dnd: false,
    focus: false,
    brightness: 100,
    volume: 75,
    trackIndex: 0,
    isPlaying: false,
  });

  const [isMobile, setIsMobile] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );
  const [windows, setWindows] = useState<Record<WindowId, WindowState>>(() =>
    createInitialWindows(
      typeof window !== 'undefined' ? window.innerWidth : 1440,
      typeof window !== 'undefined' ? window.innerHeight : 900
    )
  );
  const [topZ, setTopZ] = useState<number>(21);
  const [selectedDesktopId, setSelectedDesktopId] = useState<string | null>(null);
  const [safariTabId, setSafariTabId] = useState<string>('superdragon');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Sync Tailwind v4 class-based dark mode on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const t = window.setTimeout(() => setToastMessage(null), 2400);
    return () => window.clearTimeout(t);
  }, [toastMessage]);

  const handleCopyEmail = useCallback(() => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(PORTFOLIO_CONFIG.email).catch(() => {});
    }
    if (!ccState.dnd) {
      showToast(`Copied ${PORTFOLIO_CONFIG.email}`);
    }
  }, [showToast, ccState.dnd]);

  const handleUpdateCc = useCallback((patch: Partial<ControlCenterState>) => {
    setCcState((prev) => ({ ...prev, ...patch }));
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const focusWindow = useCallback((id: WindowId) => {
    setTopZ((prevZ) => {
      const nextZ = prevZ + 1;
      setWindows((prev) => ({
        ...prev,
        [id]: { ...prev[id], zIndex: nextZ, isMinimized: false },
      }));
      return nextZ;
    });
  }, []);

  const openWindow = useCallback(
    (id: WindowId) => {
      setControlCenterOpen(false);
      setTopZ((prevZ) => {
        const nextZ = prevZ + 1;
        setWindows((prev) => {
          const current = prev[id];
          const pos = current.isOpen
            ? current.position
            : WINDOW_META[id].defaultPos(window.innerWidth, window.innerHeight);

          const updated: Record<WindowId, WindowState> = { ...prev };
          if (isMobile) {
            ALL_WINDOW_IDS.forEach((otherId) => {
              if (otherId !== id && updated[otherId].isOpen) {
                updated[otherId] = { ...updated[otherId], isMinimized: true };
              }
            });
          }

          updated[id] = {
            ...current,
            isOpen: true,
            isMinimized: false,
            zIndex: nextZ,
            position: pos,
          };
          return updated;
        });
        return nextZ;
      });
    },
    [isMobile]
  );

  const openInSafari = useCallback(
    (tabId: string) => {
      setSafariTabId(tabId);
      openWindow('safari');
    },
    [openWindow]
  );

  const closeWindow = useCallback((id: WindowId) => {
    setWindows((prev) => ({
      ...prev,
      [id]: { ...prev[id], isOpen: false, isMinimized: false, isMaximized: false },
    }));
  }, []);

  const minimizeWindow = useCallback((id: WindowId) => {
    setWindows((prev) => ({
      ...prev,
      [id]: { ...prev[id], isMinimized: true },
    }));
  }, []);

  const toggleMaximize = useCallback((id: WindowId) => {
    setWindows((prev) => ({
      ...prev,
      [id]: { ...prev[id], isMaximized: !prev[id].isMaximized },
    }));
  }, []);

  const moveWindow = useCallback((id: WindowId, pos: WindowPosition) => {
    setWindows((prev) => ({
      ...prev,
      [id]: { ...prev[id], position: pos },
    }));
  }, []);

  const activeWindow = useMemo<WindowId | null>(() => {
    let best: WindowId | null = null;
    let maxZ = -1;
    ALL_WINDOW_IDS.forEach((id) => {
      const w = windows[id];
      if (w.isOpen && !w.isMinimized && w.zIndex > maxZ) {
        maxZ = w.zIndex;
        best = id;
      }
    });
    return best;
  }, [windows]);

  // Escape closes Control Center first, otherwise the focused window
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (controlCenterOpen) {
          setControlCenterOpen(false);
        } else if (activeWindow) {
          closeWindow(activeWindow);
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeWindow, closeWindow, controlCenterOpen]);

  const dockOpenState = useMemo(() => {
    const map = {} as Record<WindowId, { isOpen: boolean; isMinimized: boolean }>;
    ALL_WINDOW_IDS.forEach((id) => {
      map[id] = { isOpen: windows[id].isOpen, isMinimized: windows[id].isMinimized };
    });
    return map;
  }, [windows]);

  const renderWindowContent = (id: WindowId) => {
    switch (id) {
      case 'about':
        return <AboutWindow onCopyEmail={handleCopyEmail} onOpenWindow={openWindow} />;
      case 'notes':
        return <NotesWindow onOpenWindow={openWindow} onCopyEmail={handleCopyEmail} />;
      case 'blogs':
        return <BlogsWindow />;
      case 'websites':
        return <WebsitesWindow onOpenInSafari={openInSafari} />;
      case 'safari':
        return <SafariWindow activeTabId={safariTabId} onChangeTab={setSafariTabId} />;
      case 'services':
        return <ServicesWindow onOpenWindow={openWindow} />;
      case 'contact':
        return <ContactWindow onCopyEmail={handleCopyEmail} onOpenWindow={openWindow} />;
      case 'case-studies':
        return <CaseStudiesWindow onOpenWindow={openWindow} />;
      case 'resume':
        return <ResumeWindow />;
    }
  };

  // Smooth non-blocking brightness dimming overlay (50% -> 100%)
  const dimOpacity = Math.max(0, ((100 - ccState.brightness) / 100) * 0.82);

  return (
    <MotionConfig reducedMotion="user">
      <div
        className="relative w-full h-full overflow-hidden transition-colors duration-500 ease-out"
        onClick={() => setSelectedDesktopId(null)}
      >
        <Wallpaper />

        <MenuBar
          activeWindow={activeWindow}
          controlCenterOpen={controlCenterOpen}
          onToggleControlCenter={() => setControlCenterOpen((v) => !v)}
          onOpenWindow={openWindow}
        />

        {/* Control Center Popover */}
        <AnimatePresence>
          {controlCenterOpen && (
            <ControlCenter
              theme={theme}
              state={ccState}
              onToggleTheme={toggleTheme}
              onUpdateState={handleUpdateCc}
              onClose={() => setControlCenterOpen(false)}
            />
          )}
        </AnimatePresence>

        {/* Desktop Canvas: Sonoma Hero Widget + Desktop Folders */}
        <main className="relative w-full h-full pt-12 pb-28 px-4 sm:px-7 flex flex-col items-center md:items-start justify-center md:justify-start gap-6 overflow-y-auto md:overflow-hidden scrollbar-none">
          <div className="w-full max-w-[360px] md:mt-3 md:ml-1">
            <HeroWidget onOpenWindow={openWindow} />
          </div>

          <div className="md:fixed md:top-14 md:right-6 md:z-[5]">
            <DesktopIcons
              selectedId={selectedDesktopId}
              onSelect={setSelectedDesktopId}
              onOpenWindow={openWindow}
            />
          </div>
        </main>

        {/* Interactive macOS Window Stack */}
        <AnimatePresence>
          {ALL_WINDOW_IDS.map((id) => {
            const state = windows[id];
            if (!state.isOpen || state.isMinimized) return null;
            const meta = WINDOW_META[id];

            return (
              <MacWindow
                key={id}
                id={id}
                title={meta.title}
                zIndex={state.zIndex}
                isFocused={activeWindow === id}
                isMaximized={state.isMaximized}
                position={state.position}
                width={meta.width}
                height={meta.height}
                onFocus={focusWindow}
                onClose={closeWindow}
                onMinimize={minimizeWindow}
                onToggleMaximize={toggleMaximize}
                onMove={moveWindow}
                isMobile={isMobile}
              >
                {renderWindowContent(id)}
              </MacWindow>
            );
          })}
        </AnimatePresence>

        {/* Floating Bottom macOS Dock */}
        <Dock openWindows={dockOpenState} onOpenWindow={openWindow} />

        {/* Copy-to-Clipboard macOS Toast */}
        <AnimatePresence>
          {toastMessage && (
            <motion.div
              role="status"
              aria-live="polite"
              initial={{ opacity: 0, y: -12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 360, damping: 28 }}
              className="fixed top-11 left-1/2 -translate-x-1/2 z-[1000] px-4 py-2 rounded-full bg-[#111827]/92 dark:bg-[#2C2C2E]/95 text-white text-[12.5px] font-medium shadow-lg backdrop-blur-md flex items-center gap-2 whitespace-nowrap border border-white/10"
            >
              <Check className="w-3.5 h-3.5 text-[#A3B833]" aria-hidden="true" />
              <span>{toastMessage}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Optional Focus Screen soft vignette */}
        <div
          aria-hidden="true"
          className={`fixed inset-0 z-[980] pointer-events-none transition-opacity duration-500 ${
            ccState.focus ? 'opacity-100' : 'opacity-0'
          }`}
          style={{
            boxShadow: 'inset 0 0 140px rgba(4, 11, 31, 0.36)',
          }}
        />

        {/* Real-time Display Brightness dimming overlay (pointer-events: none) */}
        <div
          aria-hidden="true"
          className="fixed inset-0 z-[999] bg-black pointer-events-none"
          style={{ opacity: dimOpacity }}
        />
      </div>
    </MotionConfig>
  );
}
