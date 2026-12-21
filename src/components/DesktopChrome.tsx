import React, { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowUpRight, BatteryCharging, Wifi } from 'lucide-react';
import { PORTFOLIO_CONFIG, WindowId } from '../data/portfolioData';
import {
  InstagramAppIcon,
  LinkedInAppIcon,
  MacFolderIcon,
  MailAppIcon,
  MonogramBadge,
  NotesAppIcon,
  PdfDocumentIcon,
  SafariAppIcon,
  ServicesAppIcon,
} from './MacIcons';

/* ─────────────────────────── Animated Dual-Theme Mesh Wallpaper ─────────────────────────── */

export const Wallpaper: React.FC = () => {
  return (
    <div
      className="fixed inset-0 -z-10 overflow-hidden pointer-events-none"
      aria-hidden="true"
    >
      {/* Light Mode Sonoma Mesh */}
      <div
        className="absolute inset-0 transition-opacity duration-500 ease-out opacity-100 dark:opacity-0"
        style={{
          background:
            'linear-gradient(135deg, #0A3D91 0%, #1654C4 38%, #1D63DC 60%, #4FA7D8 88%, #DCEFFA 100%)',
        }}
      >
        <div
          className="animate-wave-a absolute -top-[18%] -left-[12%] w-[78vw] h-[72vh] rounded-[48%]"
          style={{
            background:
              'radial-gradient(ellipse at 35% 40%, rgba(10, 61, 145, 0.92) 0%, rgba(29, 99, 220, 0.65) 55%, rgba(29, 99, 220, 0) 100%)',
            filter: 'blur(72px)',
          }}
        />
        <div
          className="animate-wave-b absolute top-[12%] -right-[14%] w-[74vw] h-[68vh] rounded-[44%]"
          style={{
            background:
              'radial-gradient(ellipse at 55% 45%, rgba(110, 193, 228, 0.88) 0%, rgba(29, 99, 220, 0.38) 58%, rgba(10, 61, 145, 0) 100%)',
            filter: 'blur(82px)',
          }}
        />
        <div
          className="animate-wave-c absolute -bottom-[22%] left-[12%] w-[82vw] h-[58vh] rounded-[50%]"
          style={{
            background:
              'linear-gradient(125deg, rgba(250, 248, 242, 0.56) 0%, rgba(110, 193, 228, 0.44) 48%, rgba(29, 99, 220, 0) 85%)',
            filter: 'blur(86px)',
          }}
        />
        <div
          className="absolute -top-[10%] right-[8%] w-[46vw] h-[42vh] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(255, 252, 244, 0.48) 0%, rgba(110, 193, 228, 0) 70%)',
            filter: 'blur(68px)',
          }}
        />
      </div>

      {/* Dark Mode Midnight Indigo Mesh */}
      <div
        className="absolute inset-0 transition-opacity duration-500 ease-out opacity-0 dark:opacity-100"
        style={{
          background:
            'linear-gradient(135deg, #040B1F 0%, #091B48 42%, #132C66 68%, #0E2347 100%)',
        }}
      >
        <div
          className="animate-wave-a absolute -top-[18%] -left-[12%] w-[78vw] h-[72vh] rounded-[48%]"
          style={{
            background:
              'radial-gradient(ellipse at 35% 40%, rgba(37, 99, 235, 0.34) 0%, rgba(30, 58, 138, 0.28) 55%, rgba(4, 11, 31, 0) 100%)',
            filter: 'blur(78px)',
          }}
        />
        <div
          className="animate-wave-b absolute top-[12%] -right-[14%] w-[74vw] h-[68vh] rounded-[44%]"
          style={{
            background:
              'radial-gradient(ellipse at 55% 45%, rgba(56, 189, 248, 0.22) 0%, rgba(67, 56, 202, 0.26) 58%, rgba(4, 11, 31, 0) 100%)',
            filter: 'blur(86px)',
          }}
        />
        <div
          className="animate-wave-c absolute -bottom-[22%] left-[12%] w-[82vw] h-[58vh] rounded-[50%]"
          style={{
            background:
              'linear-gradient(125deg, rgba(99, 102, 241, 0.22) 0%, rgba(14, 116, 144, 0.2) 48%, rgba(4, 11, 31, 0) 85%)',
            filter: 'blur(90px)',
          }}
        />
      </div>
    </div>
  );
};

/* ─────────────────────────── Authentic macOS Control Center Icon ─────────────────────────── */

const ControlCenterIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
    {/* Top pill slider */}
    <rect x="2.5" y="4" width="15" height="5" rx="2.5" stroke="currentColor" strokeWidth="1.4" />
    <circle cx="6.2" cy="6.5" r="1.5" fill="currentColor" />
    {/* Bottom pill slider */}
    <rect x="2.5" y="11" width="15" height="5" rx="2.5" stroke="currentColor" strokeWidth="1.4" />
    <circle cx="13.8" cy="13.5" r="1.5" fill="currentColor" />
  </svg>
);

/* ─────────────────────────── Top macOS Menu Bar ─────────────────────────── */

interface MenuBarProps {
  activeWindow: WindowId | null;
  controlCenterOpen: boolean;
  onToggleControlCenter: () => void;
  onOpenWindow: (id: WindowId) => void;
}

const MENU_ITEMS: { id: WindowId; label: string }[] = [
  { id: 'about', label: 'About' },
  { id: 'notes', label: 'Notes' },
  { id: 'blogs', label: 'Blogs' },
  { id: 'websites', label: 'Websites' },
  { id: 'safari', label: 'Safari' },
  { id: 'contact', label: 'Contact' },
];

export const MenuBar: React.FC<MenuBarProps> = ({
  activeWindow,
  controlCenterOpen,
  onToggleControlCenter,
  onOpenWindow,
}) => {
  const [istTime, setIstTime] = useState<string>('');

  useEffect(() => {
    const updateClock = () => {
      try {
        const now = new Date();
        const formatted = new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          weekday: 'short',
          day: 'numeric',
          month: 'short',
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
        }).format(now);
        setIstTime(`${formatted} IST`);
      } catch {
        setIstTime('Mumbai IST');
      }
    };
    updateClock();
    const timer = window.setInterval(updateClock, 15000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <header className="mac-glass-menubar fixed top-0 left-0 right-0 h-7 z-[940] px-3 sm:px-4 flex items-center justify-between text-[12.5px] text-white transition-colors duration-500 ease-out">
      <div className="flex items-center gap-3.5 min-w-0">
        <button
          type="button"
          onClick={() => onOpenWindow('about')}
          className="font-bold tracking-[-0.015em] text-white hover:opacity-80 transition-opacity whitespace-nowrap shrink-0 flex items-center gap-1.5"
        >
          <span>{PORTFOLIO_CONFIG.name}</span>
        </button>

        <nav className="hidden md:flex items-center gap-1" aria-label="Menu bar navigation">
          {MENU_ITEMS.map((item) => {
            const isActive = activeWindow === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onOpenWindow(item.id)}
                className={`px-2 py-0.5 rounded-[5px] text-[12.5px] font-medium whitespace-nowrap shrink-0 transition-colors ${
                  isActive
                    ? 'bg-white/25 text-white'
                    : 'text-white/90 hover:bg-white/18 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      </div>

      <div className="flex items-center gap-2 sm:gap-2.5 shrink-0 text-white/95">
        <Wifi className="w-3.5 h-3.5 hidden sm:block opacity-90" strokeWidth={2.2} aria-hidden="true" />
        <BatteryCharging className="w-4 h-4 hidden sm:block opacity-90" strokeWidth={2} aria-hidden="true" />
        <button
          type="button"
          onClick={onToggleControlCenter}
          aria-expanded={controlCenterOpen}
          aria-label="Toggle Control Center"
          title="Control Center"
          className={`p-1 rounded-[5px] transition-colors flex items-center justify-center ${
            controlCenterOpen ? 'bg-white/28 text-white' : 'hover:bg-white/18 text-white/95'
          }`}
        >
          <ControlCenterIcon className="w-4 h-4" />
        </button>
        <span className="font-medium font-tabular text-[12px] tracking-[0.005em] whitespace-nowrap">
          {istTime || 'Mumbai IST'}
        </span>
      </div>
    </header>
  );
};

/* ─────────────────────────── Sonoma Hero Desktop Widget ─────────────────────────── */

interface HeroWidgetProps {
  onOpenWindow: (id: WindowId) => void;
}

export const HeroWidget: React.FC<HeroWidgetProps> = ({ onOpenWindow }) => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 14, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ type: 'spring', stiffness: 240, damping: 24, mass: 0.8 }}
      aria-label="Profile desktop widget"
      className="mac-glass-widget rounded-[24px] p-5 sm:p-6 w-full max-w-[360px] transition-colors duration-500 ease-out"
    >
      {/* Header Row: Avatar monogram + pulsing availability indicator */}
      <div className="flex items-center gap-3.5 mb-4">
        <div className="shrink-0 drop-shadow-sm">
          <MonogramBadge variant="hero" className="w-12 h-12" />
        </div>
        <div className="min-w-0">
          <div className="inline-flex items-center gap-1.5 text-[11.5px] font-medium text-[#111827]/85 dark:text-[#F5F5F7]/90 leading-tight transition-colors duration-500">
            <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-70" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span className="truncate">{PORTFOLIO_CONFIG.availability}</span>
          </div>
          <p className="text-[11px] text-[#4B5563] dark:text-[#AEAEB2] mt-0.5 truncate transition-colors duration-500">
            {PORTFOLIO_CONFIG.location}
          </p>
        </div>
      </div>

      {/* Main Headline */}
      <h1 className="text-[28px] sm:text-[31px] font-bold tracking-[-0.03em] text-[#111827] dark:text-[#F5F5F7] leading-[1.08] transition-colors duration-500">
        {PORTFOLIO_CONFIG.name}
      </h1>

      {/* Subtitle */}
      <p className="mt-1.5 text-[13px] font-semibold text-[#1D4ED8] dark:text-[#60A5FA] leading-snug transition-colors duration-500">
        {PORTFOLIO_CONFIG.roleLine}
      </p>

      {/* Short 2-line intro */}
      <p className="mt-2.5 text-[13.5px] text-[#374151] dark:text-[#D1D5DB] leading-[1.52] transition-colors duration-500">
        {PORTFOLIO_CONFIG.introShort}
      </p>

      {/* Quick-action buttons */}
      <div className="mt-5 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => onOpenWindow('about')}
          className="px-3.5 py-1.5 rounded-full bg-[#111827] dark:bg-white text-white dark:text-[#111827] text-[12px] font-medium hover:bg-[#1F2937] dark:hover:bg-[#E5E7EB] active:scale-[0.97] transition-all whitespace-nowrap shrink-0"
        >
          About Me
        </button>
        <button
          type="button"
          onClick={() => onOpenWindow('websites')}
          className="px-3.5 py-1.5 rounded-full bg-white/80 dark:bg-white/12 text-[#111827] dark:text-[#F5F5F7] text-[12px] font-medium hover:bg-white dark:hover:bg-white/20 border border-black/8 dark:border-white/15 active:scale-[0.97] transition-all whitespace-nowrap shrink-0"
        >
          My Websites
        </button>
        <a
          href={PORTFOLIO_CONFIG.bookingUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-white/65 dark:bg-white/8 text-[#111827] dark:text-[#F5F5F7] text-[12px] font-medium hover:bg-white dark:hover:bg-white/16 border border-black/8 dark:border-white/14 active:scale-[0.97] transition-all whitespace-nowrap shrink-0"
        >
          <span>Book a Call</span>
          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      </div>
    </motion.section>
  );
};

/* ─────────────────────────── Desktop Folders & Files ─────────────────────────── */

interface DesktopIconsProps {
  selectedId: string | null;
  onSelect: (id: string | null) => void;
  onOpenWindow: (id: WindowId) => void;
}

const DESKTOP_ITEMS: {
  id: WindowId;
  label: string;
  renderIcon: () => React.ReactNode;
}[] = [
  { id: 'websites', label: 'My Websites', renderIcon: () => <MacFolderIcon className="w-14 h-14" /> },
  { id: 'case-studies', label: 'Case Studies', renderIcon: () => <MacFolderIcon className="w-14 h-14" /> },
  { id: 'blogs', label: 'Blogs', renderIcon: () => <MacFolderIcon className="w-14 h-14" /> },
  { id: 'resume', label: 'Resume.pdf', renderIcon: () => <PdfDocumentIcon className="w-13 h-13" /> },
];

export const DesktopIcons: React.FC<DesktopIconsProps> = ({
  selectedId,
  onSelect,
  onOpenWindow,
}) => {
  return (
    <div
      className="flex flex-wrap justify-center md:flex-col items-start gap-3 sm:gap-4 md:gap-4"
      role="group"
      aria-label="Desktop items"
    >
      {DESKTOP_ITEMS.map((item) => {
        const isSelected = selectedId === item.id;
        return (
          <button
            key={item.id}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSelect(item.id);
              onOpenWindow(item.id);
            }}
            onDoubleClick={(e) => {
              e.stopPropagation();
              onOpenWindow(item.id);
            }}
            className="group flex flex-col items-center gap-1.5 w-[84px] focus:outline-none focus-visible:ring-2 focus-visible:ring-white/80 rounded-xl p-1.5 transition-transform active:scale-95"
          >
            <div
              className={`p-1 rounded-xl transition-colors ${
                isSelected ? 'bg-white/20 ring-1 ring-white/35' : 'group-hover:bg-white/10'
              }`}
            >
              {item.renderIcon()}
            </div>
            <span
              className={`desktop-label-shadow text-[11.5px] font-medium text-white text-center leading-tight px-1.5 py-0.5 rounded-[5px] transition-colors ${
                isSelected ? 'bg-[#1D63DC]/85' : ''
              }`}
            >
              {item.label}
            </span>
          </button>
        );
      })}
    </div>
  );
};

/* ─────────────────────────── Floating Magnifying Dock ─────────────────────────── */

interface DockItemConfig {
  id: string;
  label: string;
  windowId?: WindowId;
  href?: string;
  icon: React.ReactNode;
}

const DOCK_ITEMS: DockItemConfig[] = [
  { id: 'about', label: 'About Me', windowId: 'about', icon: <MonogramBadge variant="dock" className="w-full h-full" /> },
  { id: 'notes', label: 'Notes / Portfolio', windowId: 'notes', icon: <NotesAppIcon className="w-full h-full" /> },
  { id: 'websites', label: 'My Websites', windowId: 'websites', icon: <MacFolderIcon className="w-full h-full" /> },
  { id: 'safari', label: 'Safari — superdragon.in', windowId: 'safari', icon: <SafariAppIcon className="w-full h-full" /> },
  { id: 'services', label: 'Services / Skills', windowId: 'services', icon: <ServicesAppIcon className="w-full h-full" /> },
  { id: 'contact', label: 'Contact / Mail', windowId: 'contact', icon: <MailAppIcon className="w-full h-full" /> },
  { id: 'instagram', label: 'Instagram (@btw_me_yash)', href: PORTFOLIO_CONFIG.instagramUrl, icon: <InstagramAppIcon className="w-full h-full" /> },
  { id: 'linkedin', label: 'LinkedIn', href: PORTFOLIO_CONFIG.linkedinUrl, icon: <LinkedInAppIcon className="w-full h-full" /> },
];

interface DockIconProps {
  item: DockItemConfig;
  mouseX: ReturnType<typeof useMotionValue<number>>;
  isOpen: boolean;
  onClick: () => void;
}

const DockIcon: React.FC<DockIconProps> = ({ item, mouseX, isOpen, onClick }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);
  const [bouncing, setBouncing] = useState(false);

  const distance = useTransform(mouseX, (val: number) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });

  const widthSync = useTransform(distance, [-120, 0, 120], [44, 62, 44]);
  const width = useSpring(widthSync, { mass: 0.14, stiffness: 260, damping: 18 });
  const liftSync = useTransform(distance, [-120, 0, 120], [0, -10, 0]);
  const y = useSpring(liftSync, { mass: 0.14, stiffness: 260, damping: 18 });

  const handleTrigger = () => {
    setBouncing(true);
    window.setTimeout(() => setBouncing(false), 420);
    onClick();
  };

  const innerContent = (
    <motion.div
      ref={ref}
      style={{ width, height: width, y }}
      animate={bouncing ? { y: [0, -14, 0, -5, 0] } : undefined}
      transition={bouncing ? { duration: 0.42, ease: 'easeOut' } : undefined}
      className="relative flex items-center justify-center rounded-[13px] drop-shadow-[0_6px_12px_rgba(8,30,72,0.22)]"
    >
      {item.icon}
    </motion.div>
  );

  return (
    <div
      className="relative flex flex-col items-center justify-end shrink-0"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <motion.span
        initial={false}
        animate={{ opacity: hovered ? 1 : 0, y: hovered ? -6 : 2, scale: hovered ? 1 : 0.94 }}
        transition={{ duration: 0.14 }}
        className="pointer-events-none hidden md:block absolute -top-11 px-2.5 py-1 rounded-lg bg-[#111827]/90 dark:bg-[#2C2C2E]/95 text-white text-[11px] font-medium whitespace-nowrap backdrop-blur-md shadow-md border border-white/10"
      >
        {item.label}
      </motion.span>

      {item.href ? (
        <a
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={item.label}
          onClick={() => {
            setBouncing(true);
            window.setTimeout(() => setBouncing(false), 420);
          }}
          className="focus:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-[14px]"
        >
          {innerContent}
        </a>
      ) : (
        <button
          type="button"
          aria-label={item.label}
          onClick={handleTrigger}
          className="focus:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-[14px]"
        >
          {innerContent}
        </button>
      )}

      <span
        aria-hidden="true"
        className={`mt-1 h-1 w-1 rounded-full transition-all duration-200 ${
          isOpen
            ? 'bg-[#111827]/80 dark:bg-white/90 opacity-100 scale-100'
            : 'opacity-0 scale-0'
        }`}
      />
    </div>
  );
};

interface DockProps {
  openWindows: Record<WindowId, { isOpen: boolean; isMinimized: boolean }>;
  onOpenWindow: (id: WindowId) => void;
}

export const Dock: React.FC<DockProps> = ({ openWindows, onOpenWindow }) => {
  const mouseX = useMotionValue(Infinity);

  return (
    <div className="fixed bottom-3 left-0 right-0 z-[850] flex justify-center px-3 pointer-events-none">
      <motion.nav
        aria-label="Application Dock"
        onMouseMove={(e) => mouseX.set(e.pageX)}
        onMouseLeave={() => mouseX.set(Infinity)}
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 240, damping: 24, delay: 0.08 }}
        className="mac-glass-dock pointer-events-auto rounded-[22px] px-2.5 sm:px-3 pt-2 pb-1.5 flex items-end gap-2 sm:gap-2.5 max-w-full overflow-x-auto scrollbar-none transition-colors duration-500 ease-out"
      >
        {DOCK_ITEMS.map((item) => {
          const isExternal = Boolean(item.href);
          const windowState = item.windowId ? openWindows[item.windowId] : null;
          return (
            <React.Fragment key={item.id}>
              {item.id === 'instagram' && (
                <div
                  className="hidden sm:block w-px h-9 bg-white/40 dark:bg-white/20 self-center mx-0.5 shrink-0"
                  aria-hidden="true"
                />
              )}
              <DockIcon
                item={item}
                mouseX={mouseX}
                isOpen={Boolean(!isExternal && windowState?.isOpen)}
                onClick={() => {
                  if (item.windowId) {
                    onOpenWindow(item.windowId);
                  }
                }}
              />
            </React.Fragment>
          );
        })}
      </motion.nav>
    </div>
  );
};
