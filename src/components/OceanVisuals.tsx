import React, { useState } from 'react';
import { Anchor } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  width?: number;
  height?: number;
  priority?: boolean;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = '',
  width = 1200,
  height = 675,
  priority = false,
}) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`ocean-gradient flex flex-col items-center justify-center p-6 text-center text-white ${className}`}
        role="img"
        aria-label={alt}
      >
        <Anchor className="w-8 h-8 text-[#06B6D4] mb-2" aria-hidden="true" />
        <span className="text-xs font-medium text-[#EAF6FC]/90 max-w-[24ch]">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      fetchPriority={priority ? 'high' : 'auto'}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};

interface OceanWaveDividerProps {
  topColor?: string;
  bottomColor?: string;
  flip?: boolean;
}

export const OceanWaveDivider: React.FC<OceanWaveDividerProps> = ({
  topColor = 'transparent',
  bottomColor = '#FFFFFF',
  flip = false,
}) => {
  return (
    <div
      className="w-full overflow-hidden leading-none select-none pointer-events-none"
      style={{ backgroundColor: topColor }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 56"
        preserveAspectRatio="none"
        className={`block w-[104%] -ml-[2%] h-8 md:h-12 ocean-wave-motion ${flip ? 'rotate-180' : ''}`}
      >
        <path
          d="M0,24 C240,56 480,0 720,28 C960,56 1200,10 1440,30 L1440,56 L0,56 Z"
          fill={bottomColor}
        />
      </svg>
    </div>
  );
};
