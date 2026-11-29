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
  const heightClasses = {
    sm: 'h-5',
    md: 'h-7 sm:h-8',
    lg: 'h-9 sm:h-10',
  };

  const badgePadding = {
    sm: 'px-2 py-1 rounded-lg',
    md: 'px-3 py-1.5 rounded-xl',
    lg: 'px-3.5 py-2 rounded-xl',
  };

  // On light surfaces (e.g. warm cream header/hero), frame the exact golden logo
  // inside a crisp charcoal plate so its exact color and readability hold;
  // on dark surfaces (dark mode or charcoal footer), render directly with no plate.
  const wrapperStyle =
    variant === 'light'
      ? ''
      : variant === 'dark'
      ? `bg-[#161616] ${badgePadding[size]} shadow-xs`
      : `bg-[#161616] ${badgePadding[size]} shadow-xs dark:bg-transparent dark:p-0 dark:shadow-none`;

  const assetSrc = showWordmark
    ? '/assets/corelogix-logo-gold.png'
    : '/assets/corelogix-symbol-gold.png';

  return (
    <span
      className={`inline-flex items-center justify-center select-none whitespace-nowrap shrink-0 transition-colors duration-200 ${wrapperStyle} ${className}`}
    >
      <img
        src={assetSrc}
        alt="CORELOGIX"
        className={`${heightClasses[size]} w-auto object-contain block`}
        draggable={false}
      />
    </span>
  );
};
