import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Airplay,
  Bluetooth,
  FastForward,
  Focus,
  Moon,
  Pause,
  Play,
  Radio,
  Sun,
  Volume1,
  Volume2,
  VolumeX,
  Wifi,
} from 'lucide-react';
import { MUSIC_TRACKS } from '../data/portfolioData';

export interface ControlCenterState {
  wifi: boolean;
  bluetooth: boolean;
  airdrop: boolean;
  dnd: boolean;
  focus: boolean;
  brightness: number;
  volume: number;
  trackIndex: number;
  isPlaying: boolean;
}

interface ControlCenterProps {
  theme: 'light' | 'dark';
  state: ControlCenterState;
  onToggleTheme: () => void;
  onUpdateState: (patch: Partial<ControlCenterState>) => void;
  onClose: () => void;
}

interface AppleSliderProps {
  min: number;
  max: number;
  value: number;
  onChange: (value: number) => void;
  icon: React.ReactNode;
  ariaLabel: string;
}

/**
 * Thick Apple-style pill slider driven directly via pointer events for locked 60fps dragging.
 */
const AppleSlider: React.FC<AppleSliderProps> = ({
  min,
  max,
  value,
  onChange,
  icon,
  ariaLabel,
}) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);

  const percent = Math.max(0, Math.min(100, ((value - min) / (max - min)) * 100));

  const updateFromClientX = (clientX: number) => {
    const el = trackRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    const next = Math.round(min + ratio * (max - min));
    onChange(next);
  };

  return (
    <div
      ref={trackRef}
      role="slider"
      tabIndex={0}
      aria-label={ariaLabel}
      aria-valuemin={min}
      aria-valuemax={max}
      aria-valuenow={value}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
          e.preventDefault();
          onChange(Math.min(max, value + 5));
        } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
          e.preventDefault();
          onChange(Math.max(min, value - 5));
        }
      }}
      onPointerDown={(e) => {
        draggingRef.current = true;
        e.currentTarget.setPointerCapture(e.pointerId);
        updateFromClientX(e.clientX);
      }}
      onPointerMove={(e) => {
        if (!draggingRef.current) return;
        updateFromClientX(e.clientX);
      }}
      onPointerUp={(e) => {
        draggingRef.current = false;
        try {
          e.currentTarget.releasePointerCapture(e.pointerId);
        } catch {
          // ignore
        }
      }}
      className="relative flex-1 h-[26px] rounded-full bg-black/10 dark:bg-white/15 border border-black/8 dark:border-white/10 overflow-hidden cursor-pointer touch-none select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
    >
      {/* Smooth white fill */}
      <div
        className="absolute inset-y-0 left-0 bg-white dark:bg-[#F5F5F7] rounded-full shadow-[0_1px_4px_rgba(0,0,0,0.12)]"
        style={{ width: `calc(${Math.max(11, percent)}%)` }}
      />

      {/* Left icon inside slider track */}
      <div className="relative z-10 h-full px-2 flex items-center justify-between pointer-events-none">
        <span className="text-[#374151] dark:text-[#1C1C1E] flex items-center justify-center">
          {icon}
        </span>
      </div>

      {/* Tactile white circular thumb */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-[22px] h-[22px] rounded-full bg-white shadow-[0_1px_5px_rgba(0,0,0,0.22)] border border-black/6"
        style={{
          left: `clamp(13px, ${percent}%, calc(100% - 13px))`,
        }}
      />
    </div>
  );
};

export const ControlCenter: React.FC<ControlCenterProps> = ({
  theme,
  state,
  onToggleTheme,
  onUpdateState,
  onClose,
}) => {
  const [airplayOpen, setAirplayOpen] = useState(false);
  const currentTrack = MUSIC_TRACKS[state.trackIndex] ?? MUSIC_TRACKS[0];

  const handleNextTrack = () => {
    onUpdateState({ trackIndex: (state.trackIndex + 1) % MUSIC_TRACKS.length });
  };

  const renderVolumeIcon = () => {
    if (state.volume === 0) return <VolumeX className="w-3.5 h-3.5" />;
    if (state.volume < 50) return <Volume1 className="w-3.5 h-3.5" />;
    return <Volume2 className="w-3.5 h-3.5" />;
  };

  return (
    <>
      {/* Click-outside dismiss backdrop */}
      <div
        className="fixed inset-0 z-[920]"
        aria-hidden="true"
        onClick={onClose}
      />

      {/* Floating Frosted Control Center Panel */}
      <motion.aside
        role="dialog"
        aria-label="macOS Control Center"
        initial={{ opacity: 0, scale: 0.92, y: -8 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.92, y: -6 }}
        transition={{ type: 'spring', stiffness: 320, damping: 28, mass: 0.75 }}
        style={{ transformOrigin: 'top right' }}
        className="mac-control-center fixed top-9 right-2.5 sm:right-3.5 z-[930] w-[calc(100vw-20px)] max-w-[336px] rounded-[22px] p-3 text-[#111827] dark:text-[#F5F5F7] transition-colors duration-500 ease-out"
      >
        <div className="grid grid-cols-2 gap-2.5">
          {/* 1. Top-Left Tall Card: Connectivity Toggles */}
          <div className="mac-cc-card rounded-[14px] p-2.5 flex flex-col justify-between gap-2 transition-colors duration-500">
            {[
              {
                key: 'wifi' as const,
                label: 'Wi-Fi',
                sub: state.wifi ? 'Mumbai Fiber' : 'Off',
                active: state.wifi,
                icon: <Wifi className="w-3.5 h-3.5" strokeWidth={2.2} />,
              },
              {
                key: 'bluetooth' as const,
                label: 'Bluetooth',
                sub: state.bluetooth ? 'On' : 'Off',
                active: state.bluetooth,
                icon: <Bluetooth className="w-3.5 h-3.5" strokeWidth={2.2} />,
              },
              {
                key: 'airdrop' as const,
                label: 'AirDrop',
                sub: state.airdrop ? 'Everyone' : 'Off',
                active: state.airdrop,
                icon: <Radio className="w-3.5 h-3.5" strokeWidth={2.2} />,
              },
            ].map((item) => (
              <motion.button
                key={item.key}
                type="button"
                whileTap={{ scale: 0.94 }}
                onClick={() => onUpdateState({ [item.key]: !item.active })}
                className="flex items-center gap-2.5 w-full text-left rounded-[10px] p-1 hover:bg-black/4 dark:hover:bg-white/6 transition-colors"
              >
                <span
                  className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-colors duration-200 ${
                    item.active
                      ? 'bg-[#0A84FF] text-white shadow-sm'
                      : 'bg-black/10 dark:bg-white/14 text-[#374151] dark:text-[#D1D5DB]'
                  }`}
                >
                  {item.icon}
                </span>
                <span className="min-w-0">
                  <span className="block text-[12px] font-semibold leading-tight truncate">
                    {item.label}
                  </span>
                  <span className="block text-[10.5px] text-[#6B7280] dark:text-[#AEAEB2] leading-tight truncate">
                    {item.sub}
                  </span>
                </span>
              </motion.button>
            ))}
          </div>

          {/* 2. Top-Right Stacked Cards: Light/Dark Switcher + 2 Mini-Tiles */}
          <div className="flex flex-col gap-2.5">
            {/* Light / Dark Mode Switcher */}
            <motion.button
              type="button"
              whileTap={{ scale: 0.94 }}
              onClick={onToggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`}
              className="mac-cc-card rounded-[14px] px-3 py-2.5 flex items-center gap-2.5 w-full text-left transition-colors duration-500 flex-1"
            >
              <span
                className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-colors duration-300 ${
                  theme === 'dark'
                    ? 'bg-[#5E5CE6] text-white'
                    : 'bg-[#F59E0B] text-white'
                }`}
              >
                {theme === 'dark' ? (
                  <Moon className="w-3.5 h-3.5" strokeWidth={2.2} />
                ) : (
                  <Sun className="w-3.5 h-3.5" strokeWidth={2.2} />
                )}
              </span>
              <span className="min-w-0">
                <span className="block text-[12px] font-semibold leading-tight truncate">
                  {theme === 'dark' ? 'Dark Mode' : 'Light Mode'}
                </span>
                <span className="block text-[10.5px] text-[#6B7280] dark:text-[#AEAEB2] leading-tight">
                  Tap to switch
                </span>
              </span>
            </motion.button>

            {/* Bottom 2 Side-by-Side Mini-Tiles */}
            <div className="grid grid-cols-2 gap-2">
              <motion.button
                type="button"
                whileTap={{ scale: 0.94 }}
                onClick={() => onUpdateState({ dnd: !state.dnd })}
                aria-pressed={state.dnd}
                className={`mac-cc-card rounded-[14px] p-2.5 flex flex-col items-center justify-center gap-1 text-center transition-colors duration-200 ${
                  state.dnd ? '!bg-[#5E5CE6] !border-[#5E5CE6] text-white' : ''
                }`}
              >
                <Moon className="w-4 h-4" strokeWidth={2} />
                <span className="text-[10px] font-semibold leading-tight">
                  Do Not Disturb
                </span>
              </motion.button>

              <motion.button
                type="button"
                whileTap={{ scale: 0.94 }}
                onClick={() => onUpdateState({ focus: !state.focus })}
                aria-pressed={state.focus}
                className={`mac-cc-card rounded-[14px] p-2.5 flex flex-col items-center justify-center gap-1 text-center transition-colors duration-200 ${
                  state.focus ? '!bg-[#0A84FF] !border-[#0A84FF] text-white' : ''
                }`}
              >
                <Focus className="w-4 h-4" strokeWidth={2} />
                <span className="text-[10px] font-semibold leading-tight">
                  Focus Screen
                </span>
              </motion.button>
            </div>
          </div>

          {/* 3. Display (Brightness) Full-Width Sliding Box */}
          <div className="col-span-2 mac-cc-card rounded-[14px] px-3 py-2.5 transition-colors duration-500">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[11.5px] font-semibold">Display</span>
              <span className="text-[10.5px] text-[#6B7280] dark:text-[#AEAEB2] font-tabular">
                {state.brightness}%
              </span>
            </div>
            <AppleSlider
              min={50}
              max={100}
              value={state.brightness}
              onChange={(brightness) => onUpdateState({ brightness })}
              icon={<Sun className="w-3.5 h-3.5" strokeWidth={2.2} />}
              ariaLabel="Display brightness"
            />
          </div>

          {/* 4. Sound Adjustment Full-Width Sliding Box */}
          <div className="col-span-2 mac-cc-card rounded-[14px] px-3 py-2.5 transition-colors duration-500">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[11.5px] font-semibold">Sound</span>
              <span className="text-[10.5px] text-[#6B7280] dark:text-[#AEAEB2] font-tabular">
                {state.volume === 0 ? 'Muted' : `${state.volume}%`}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <AppleSlider
                min={0}
                max={100}
                value={state.volume}
                onChange={(volume) => onUpdateState({ volume })}
                icon={renderVolumeIcon()}
                ariaLabel="Sound volume"
              />
              <motion.button
                type="button"
                whileTap={{ scale: 0.92 }}
                onClick={() => setAirplayOpen((v) => !v)}
                aria-label="AirPlay output"
                title={airplayOpen ? 'AirPlay ready' : 'AirPlay'}
                className={`w-[28px] h-[28px] rounded-full flex items-center justify-center shrink-0 transition-colors ${
                  airplayOpen
                    ? 'bg-[#0A84FF] text-white'
                    : 'bg-black/8 dark:bg-white/14 text-[#374151] dark:text-[#E5E7EB]'
                }`}
              >
                <Airplay className="w-3.5 h-3.5" strokeWidth={2.1} />
              </motion.button>
            </div>
            {airplayOpen && (
              <p className="mt-1.5 text-[10.5px] text-[#6B7280] dark:text-[#AEAEB2]">
                Output: This Browser · Audio slot ready
              </p>
            )}
          </div>

          {/* 5. Music Panel Full-Width Card (Ready to wire MP3s later) */}
          <div className="col-span-2 mac-cc-card rounded-[14px] p-2.5 flex items-center gap-3 transition-colors duration-500">
            {/* Album Cover Thumbnail */}
            <div
              className="w-11 h-11 rounded-[10px] shrink-0 flex items-end justify-center p-2 shadow-sm overflow-hidden relative"
              style={{
                background: `linear-gradient(135deg, ${currentTrack.coverFrom}, ${currentTrack.coverTo})`,
              }}
              aria-hidden="true"
            >
              <div className="flex items-end gap-[2.5px] h-4">
                <span
                  className={`w-[2.5px] h-full rounded-full bg-white/90 origin-bottom ${
                    state.isPlaying ? 'animate-eq-1' : 'scale-y-[0.35]'
                  }`}
                />
                <span
                  className={`w-[2.5px] h-full rounded-full bg-white/90 origin-bottom ${
                    state.isPlaying ? 'animate-eq-2' : 'scale-y-[0.55]'
                  }`}
                />
                <span
                  className={`w-[2.5px] h-full rounded-full bg-white/90 origin-bottom ${
                    state.isPlaying ? 'animate-eq-3' : 'scale-y-[0.3]'
                  }`}
                />
              </div>
            </div>

            {/* Track Info */}
            <div className="flex-1 min-w-0">
              <div className="text-[12.5px] font-bold leading-tight truncate">
                {currentTrack.title}
              </div>
              <div className="text-[11px] text-[#6B7280] dark:text-[#AEAEB2] truncate mt-0.5">
                {currentTrack.artist}
              </div>
              <div className="text-[10px] text-[#9CA3AF] dark:text-[#8E8E93] mt-0.5 truncate">
                {state.isPlaying ? 'Preview queued · Audio coming soon' : 'Audio coming soon'}
              </div>
            </div>

            {/* Play/Pause & Next Track */}
            <div className="flex items-center gap-1 shrink-0">
              <motion.button
                type="button"
                whileTap={{ scale: 0.9 }}
                onClick={() => onUpdateState({ isPlaying: !state.isPlaying })}
                aria-label={state.isPlaying ? 'Pause track' : 'Play track'}
                className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-black/8 dark:hover:bg-white/12 transition-colors text-[#111827] dark:text-[#F5F5F7]"
              >
                {state.isPlaying ? (
                  <Pause className="w-4 h-4 fill-current" />
                ) : (
                  <Play className="w-4 h-4 fill-current ml-0.5" />
                )}
              </motion.button>
              <motion.button
                type="button"
                whileTap={{ scale: 0.9 }}
                onClick={handleNextTrack}
                aria-label="Next track"
                className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-black/8 dark:hover:bg-white/12 transition-colors text-[#111827] dark:text-[#F5F5F7]"
              >
                <FastForward className="w-4 h-4 fill-current" />
              </motion.button>
            </div>
          </div>
        </div>
      </motion.aside>
    </>
  );
};
