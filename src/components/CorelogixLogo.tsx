import React from 'react';

interface CorelogixLogoProps {
  variant?: 'dark' | 'light' | 'auto';
  size?: 'sm' | 'md' | 'lg';
  showWordmark?: boolean;
  className?: string;
}

export const CorelogixLogo: React.FC<CorelogixLogoProps> = ({
  variant = 'auto',
  size = 'md',
  showWordmark = true,
  className = '',
}) => {
  const iconSizes = {
    sm: 'w-7 h-7',
    md: 'w-9 h-9',
    lg: 'w-11 h-11',
  };

  const textSizes = {
    sm: 'text-base',
    md: 'text-lg',
    lg: 'text-xl',
  };

  const strokeClass =
    variant === 'dark'
      ? 'stroke-[#292929]'
      : variant === 'light'
      ? 'stroke-white'
      : 'stroke-[#292929] dark:stroke-[#FFFBEA]';

  const textClass =
    variant === 'dark'
      ? 'text-[#292929]'
      : variant === 'light'
      ? 'text-white'
      : 'text-[#292929] dark:text-[#FFFBEA]';

  return (
    <span className={`inline-flex items-center gap-2.5 select-none whitespace-nowrap shrink-0 ${className}`}>
      {/* Faithful geometric C-wheel/parcel hub mark inspired by the CORELOGIX emblem */}
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${iconSizes[size]} shrink-0`}
        aria-hidden="true"
      >
        {/* Outer C-frame with sharp geometric terminals */}
        <path
          d="M49.5 19.5C45.2 12.6 37.6 8.5 29.2 8.5C16.1 8.5 6.5 18.7 6.5 32C6.5 45.3 16.1 55.5 29.2 55.5C37.8 55.5 45.4 51.2 49.7 44.1"
          className={strokeClass}
          strokeWidth="5.5"
          strokeLinecap="butt"
        />
        {/* Top & bottom inward geometric return bars */}
        <path
          d="M50.5 18.5L43 22.8M50.5 45.5L43 41.2"
          className={strokeClass}
          strokeWidth="4.8"
          strokeLinecap="square"
        />
        {/* Inner modular ring */}
        <circle
          cx="29.5"
          cy="32"
          r="15.5"
          className={strokeClass}
          strokeWidth="3.5"
          strokeDasharray="18 6"
        />
        {/* Radial spokes connecting hub */}
        <path
          d="M29.5 16.5V25M29.5 39V47.5M14 32H22.5M36.5 32H45"
          className={strokeClass}
          strokeWidth="3.4"
          strokeLinecap="round"
        />
        {/* Central golden hub accent */}
        <circle
          cx="29.5"
          cy="32"
          r="5"
          fill="#D8B337"
          className={strokeClass}
          strokeWidth="2.5"
        />
      </svg>

      {showWordmark && (
        <span
          className={`font-display font-extrabold tracking-tight uppercase ${textSizes[size]} ${textClass}`}
        >
          CORELOGIX
        </span>
      )}
    </span>
  );
};
