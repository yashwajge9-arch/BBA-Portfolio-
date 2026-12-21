import React from 'react';

interface IconProps {
  className?: string;
}

/**
 * Minimalist geometric "YW" monogram & abstract badge matching the royal-blue/cyan macOS palette.
 */
export const MonogramBadge: React.FC<IconProps & { variant?: 'hero' | 'about' | 'dock' }> = ({
  className = 'w-12 h-12',
  variant = 'hero',
}) => {
  const isHero = variant === 'hero';
  const radius = isHero ? 16 : variant === 'about' ? 22 : 15;
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Yash Wajge Monogram"
    >
      <defs>
        <linearGradient id={`yw-bg-${variant}`} x1="6" y1="4" x2="58" y2="60" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0A3D91" />
          <stop offset="52%" stopColor="#1D63DC" />
          <stop offset="100%" stopColor="#56B5DF" />
        </linearGradient>
        <radialGradient id={`yw-glow-${variant}`} cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(18 14) rotate(45) scale(40)">
          <stop stopColor="#FFFFFF" stopOpacity="0.42" />
          <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect x="2" y="2" width="60" height="60" rx={radius} fill={`url(#yw-bg-${variant})`} />
      <rect x="2" y="2" width="60" height="60" rx={radius} fill={`url(#yw-glow-${variant})`} />
      <rect x="2.75" y="2.75" width="58.5" height="58.5" rx={radius - 0.75} stroke="rgba(255,255,255,0.45)" strokeWidth="1.5" />
      {/* Subtle geometric arc motif */}
      <circle cx="48" cy="48" r="16" stroke="rgba(255,255,255,0.16)" strokeWidth="1.5" />
      <path d="M12 46C22 36 38 30 56 34" stroke="rgba(255,255,255,0.18)" strokeWidth="1.25" strokeLinecap="round" />
      {/* Clean YW Monogram */}
      <text
        x="32"
        y="39"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize={variant === 'about' ? '23' : '22'}
        fontWeight="700"
        letterSpacing="-0.04em"
        style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Plus Jakarta Sans", sans-serif' }}
      >
        YW
      </text>
    </svg>
  );
};

export const MacFolderIcon: React.FC<IconProps> = ({ className = 'w-14 h-14' }) => (
  <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="folder-back" x1="6" y1="12" x2="58" y2="54" gradientUnits="userSpaceOnUse">
        <stop stopColor="#4FA8F5" />
        <stop offset="1" stopColor="#1D6FE0" />
      </linearGradient>
      <linearGradient id="folder-front" x1="6" y1="20" x2="58" y2="56" gradientUnits="userSpaceOnUse">
        <stop stopColor="#7AD0FF" />
        <stop offset="0.45" stopColor="#43A4F5" />
        <stop offset="1" stopColor="#1B76E3" />
      </linearGradient>
      <filter id="folder-shadow" x="0" y="0" width="64" height="64" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
        <feDropShadow dx="0" dy="3" stdDeviation="2.5" floodColor="#0A2B66" floodOpacity="0.22" />
      </filter>
    </defs>
    <g filter="url(#folder-shadow)">
      <path
        d="M6 16C6 12.6863 8.68629 10 12 10H23.2C24.8548 10 26.4366 10.6836 27.5711 11.889L30.4289 14.9255C31.1852 15.7291 32.2398 16.1846 33.3431 16.1846H52C55.3137 16.1846 58 18.8709 58 22.1846V48C58 51.3137 55.3137 54 52 54H12C8.68629 54 6 51.3137 6 48V16Z"
        fill="url(#folder-back)"
      />
      <rect x="6" y="20" width="52" height="34" rx="6" fill="url(#folder-front)" />
      <rect x="6.5" y="20.5" width="51" height="1" rx="0.5" fill="rgba(255,255,255,0.52)" />
      <path d="M12 24H52" stroke="rgba(255,255,255,0.22)" strokeWidth="1" strokeLinecap="round" />
    </g>
  </svg>
);

export const NotesAppIcon: React.FC<IconProps> = ({ className = 'w-12 h-12' }) => (
  <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="notes-header" x1="0" y1="2" x2="0" y2="19" gradientUnits="userSpaceOnUse">
        <stop stopColor="#FFE168" />
        <stop offset="1" stopColor="#F5C32E" />
      </linearGradient>
    </defs>
    <rect x="2" y="2" width="60" height="60" rx="15" fill="#FFFFFF" />
    <path d="M2 17C2 8.71573 8.71573 2 17 2H47C55.2843 2 62 8.71573 62 17V19H2V17Z" fill="url(#notes-header)" />
    <line x1="2" y1="19.5" x2="62" y2="19.5" stroke="#E5E7EB" strokeWidth="1" />
    <line x1="2" y1="24" x2="62" y2="24" stroke="#E5E7EB" strokeWidth="1" strokeDasharray="2 3" />
    <line x1="10" y1="33" x2="54" y2="33" stroke="#D1D5DB" strokeWidth="2" strokeLinecap="round" />
    <line x1="10" y1="43" x2="54" y2="43" stroke="#D1D5DB" strokeWidth="2" strokeLinecap="round" />
    <line x1="10" y1="52" x2="38" y2="52" stroke="#E5E7EB" strokeWidth="2" strokeLinecap="round" />
    <rect x="2.5" y="2.5" width="59" height="59" rx="14.5" stroke="rgba(0,0,0,0.06)" />
  </svg>
);

export const SafariAppIcon: React.FC<IconProps> = ({ className = 'w-12 h-12' }) => (
  <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="safari-dial" x1="12" y1="10" x2="52" y2="54" gradientUnits="userSpaceOnUse">
        <stop stopColor="#42B6FF" />
        <stop offset="0.55" stopColor="#1D7CF2" />
        <stop offset="1" stopColor="#0E53C9" />
      </linearGradient>
    </defs>
    <rect x="2" y="2" width="60" height="60" rx="15" fill="#FFFFFF" />
    <rect x="2.5" y="2.5" width="59" height="59" rx="14.5" stroke="rgba(0,0,0,0.07)" />
    <circle cx="32" cy="32" r="23" fill="url(#safari-dial)" />
    <circle cx="32" cy="32" r="22.25" stroke="rgba(255,255,255,0.35)" strokeWidth="1.5" />
    {/* Subtle tick marks */}
    {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
      <line
        key={deg}
        x1="32"
        y1="12.5"
        x2="32"
        y2={deg % 90 === 0 ? '17.5' : '15.2'}
        stroke="rgba(255,255,255,0.85)"
        strokeWidth={deg % 90 === 0 ? '1.6' : '1.1'}
        strokeLinecap="round"
        transform={`rotate(${deg} 32 32)`}
      />
    ))}
    {/* Compass needle */}
    <g transform="rotate(38 32 32)">
      <path d="M32 14L36.2 32H27.8L32 14Z" fill="#FF4B45" />
      <path d="M32 50L36.2 32H27.8L32 50Z" fill="#FFFFFF" />
    </g>
    <circle cx="32" cy="32" r="2" fill="#E5E7EB" />
  </svg>
);

export const ServicesAppIcon: React.FC<IconProps> = ({ className = 'w-12 h-12' }) => (
  <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="services-teal" x1="14" y1="14" x2="50" y2="50" gradientUnits="userSpaceOnUse">
        <stop stopColor="#2DD4BF" />
        <stop offset="1" stopColor="#0D9488" />
      </linearGradient>
    </defs>
    <rect x="2" y="2" width="60" height="60" rx="15" fill="#FFFFFF" />
    <rect x="2.5" y="2.5" width="59" height="59" rx="14.5" stroke="rgba(0,0,0,0.08)" />
    {/* Crisp teal asterisk */}
    <g stroke="url(#services-teal)" strokeWidth="6" strokeLinecap="round">
      <line x1="32" y1="15" x2="32" y2="49" />
      <line x1="17.2" y1="23.5" x2="46.8" y2="40.5" />
      <line x1="46.8" y1="23.5" x2="17.2" y2="40.5" />
    </g>
  </svg>
);

export const MailAppIcon: React.FC<IconProps> = ({ className = 'w-12 h-12' }) => (
  <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="mail-bg" x1="0" y1="2" x2="0" y2="62" gradientUnits="userSpaceOnUse">
        <stop stopColor="#4BB0FF" />
        <stop offset="1" stopColor="#1A6BE8" />
      </linearGradient>
    </defs>
    <rect x="2" y="2" width="60" height="60" rx="15" fill="url(#mail-bg)" />
    <rect x="11" y="18" width="42" height="28" rx="4" fill="#FFFFFF" />
    <path d="M12.5 19.5L30.5858 34.4393C31.4048 35.1173 32.5952 35.1173 33.4142 34.4393L51.5 19.5" stroke="#BFDBFE" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M13 44.5L25 32.5" stroke="#DBEAFE" strokeWidth="2" strokeLinecap="round" />
    <path d="M51 44.5L39 32.5" stroke="#DBEAFE" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const InstagramAppIcon: React.FC<IconProps> = ({ className = 'w-12 h-12' }) => (
  <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
    <defs>
      <radialGradient id="ig-grad" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(18 58) rotate(-52) scale(72)">
        <stop offset="0%" stopColor="#FED576" />
        <stop offset="28%" stopColor="#F47133" />
        <stop offset="58%" stopColor="#BC3081" />
        <stop offset="100%" stopColor="#4C63D2" />
      </radialGradient>
    </defs>
    <rect x="2" y="2" width="60" height="60" rx="15" fill="url(#ig-grad)" />
    <rect x="14" y="14" width="36" height="36" rx="10" stroke="#FFFFFF" strokeWidth="3.5" />
    <circle cx="32" cy="32" r="8.5" stroke="#FFFFFF" strokeWidth="3.5" />
    <circle cx="42.5" cy="21.5" r="2.3" fill="#FFFFFF" />
  </svg>
);

export const LinkedInAppIcon: React.FC<IconProps> = ({ className = 'w-12 h-12' }) => (
  <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
    <rect x="2" y="2" width="60" height="60" rx="15" fill="#0A66C2" />
    <circle cx="20.5" cy="20.5" r="3.4" fill="#FFFFFF" />
    <rect x="17.5" y="27" width="6" height="19.5" rx="1" fill="#FFFFFF" />
    <path
      d="M28 27H33.6V29.8C34.8 28 37 26.5 40.3 26.5C45.3 26.5 47.5 29.7 47.5 35.1V46.5H41.5V36.4C41.5 33.4 40.5 31.8 38.2 31.8C35.5 31.8 34 33.7 34 36.4V46.5H28V27Z"
      fill="#FFFFFF"
    />
  </svg>
);

export const PdfDocumentIcon: React.FC<IconProps> = ({ className = 'w-14 h-14' }) => (
  <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
    <defs>
      <filter id="pdf-shadow" x="0" y="0" width="64" height="64" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
        <feDropShadow dx="0" dy="3" stdDeviation="2.5" floodColor="#0A2B66" floodOpacity="0.24" />
      </filter>
    </defs>
    <g filter="url(#pdf-shadow)">
      <path d="M13 8C13 5.79086 14.7909 4 17 4H39L51 16V56C51 58.2091 49.2091 60 47 60H17C14.7909 60 13 58.2091 13 56V8Z" fill="#FFFFFF" />
      <path d="M39 4V14C39 15.1046 39.8954 16 41 16H51L39 4Z" fill="#E5E7EB" />
      <rect x="19" y="21" width="17" height="2.4" rx="1.2" fill="#CBD5E1" />
      <rect x="19" y="27" width="26" height="2.2" rx="1.1" fill="#E2E8F0" />
      <rect x="19" y="32" width="23" height="2.2" rx="1.1" fill="#E2E8F0" />
      <rect x="19" y="37" width="19" height="2.2" rx="1.1" fill="#E2E8F0" />
      <rect x="10" y="42" width="32" height="12" rx="3" fill="#E11D48" />
      <text
        x="26"
        y="51"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="8.5"
        fontWeight="700"
        letterSpacing="0.06em"
        style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif' }}
      >
        PDF
      </text>
    </g>
  </svg>
);
