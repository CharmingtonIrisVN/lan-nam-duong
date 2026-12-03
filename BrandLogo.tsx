import React from 'react';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  showSubtext?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

/**
 * Nam Duong Diving Services Logo Mark
 * Preserves commercial diver silhouette and ocean wave motif in Ocean Blue Premium palette.
 * Replaceable with official raster/vector file at /assets/images/logo-nam-duong.png when deployed.
 */
export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'dark',
  showSubtext = false,
  size = 'md',
}) => {
  const iconDim = size === 'sm' ? 'w-9 h-9' : size === 'lg' ? 'w-14 h-14' : 'w-11 h-11';
  const titleClass =
    variant === 'light'
      ? 'text-white'
      : 'text-[#062443]';
  const subClass =
    variant === 'light'
      ? 'text-[#06B6D4]'
      : 'text-[#034C81]';

  return (
    <span className="inline-flex items-center gap-3 shrink-0">
      <svg
        viewBox="0 0 64 64"
        className={`${iconDim} shrink-0`}
        role="img"
        aria-label="Logo Lặn Nam Dương"
      >
        <defs>
          <linearGradient id="ndOceanRing" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#062443" />
            <stop offset="55%" stopColor="#034C81" />
            <stop offset="100%" stopColor="#008DC4" />
          </linearGradient>
          <linearGradient id="ndWaveCyan" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#008DC4" />
            <stop offset="100%" stopColor="#06B6D4" />
          </linearGradient>
        </defs>
        <circle cx="32" cy="32" r="30" fill="url(#ndOceanRing)" stroke="#06B6D4" strokeWidth="1.5" />
        {/* Commercial Diving Helmet & Diver Silhouette */}
        <circle cx="32" cy="21" r="7.2" fill="#FFFFFF" />
        <rect x="27.2" y="18.2" width="9.6" height="5.2" rx="2.2" fill="#034C81" />
        <circle cx="32" cy="20.8" r="1.4" fill="#06B6D4" />
        {/* Diver shoulders & torso */}
        <path
          d="M21 37 C21 31.2 25.5 29 32 29 C38.5 29 43 31.2 43 37 L40 42 L24 42 Z"
          fill="#FFFFFF"
        />
        {/* Rising air bubbles */}
        <circle cx="42" cy="14" r="1.6" fill="#06B6D4" />
        <circle cx="45" cy="10" r="1.1" fill="#EAF6FC" />
        {/* Dual Ocean Waves */}
        <path
          d="M9 44 Q18 39 27 44 T45 44 T56 43 L56 49 Q45 50 35 47 T18 47 T9 49 Z"
          fill="url(#ndWaveCyan)"
        />
        <path
          d="M12 51 Q22 47 32 51 T52 50 L50 54 Q40 56 31 53 T14 54 Z"
          fill="#EAF6FC"
          opacity="0.88"
        />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className={`font-display font-extrabold tracking-tight whitespace-nowrap ${
            size === 'lg' ? 'text-xl' : 'text-base md:text-lg'
          } ${titleClass}`}
        >
          LẶN NAM DƯƠNG
        </span>
        {showSubtext && (
          <span className={`text-[11px] font-semibold tracking-wider uppercase mt-1 whitespace-nowrap ${subClass}`}>
            NAM DUONG DIVING SERVICES
          </span>
        )}
      </span>
    </span>
  );
};
