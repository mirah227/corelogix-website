import React from 'react';
import { Link } from 'react-router-dom';

type ButtonVariant = 'primary' | 'gold' | 'secondary' | 'outline';

interface BaseProps {
  variant?: ButtonVariant;
  className?: string;
  children: React.ReactNode;
}

interface ActionButtonProps extends BaseProps {
  to?: undefined;
  href?: undefined;
  type?: 'button' | 'submit' | 'reset';
  onClick?: () => void;
  disabled?: boolean;
}

interface RouterLinkButtonProps extends BaseProps {
  to: string;
  href?: undefined;
  onClick?: () => void;
}

interface ExternalLinkButtonProps extends BaseProps {
  href: string;
  to?: undefined;
  target?: string;
  rel?: string;
  ariaLabel?: string;
}

type ButtonProps = ActionButtonProps | RouterLinkButtonProps | ExternalLinkButtonProps;

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    'bg-[#292929] dark:bg-[#D8B337] hover:bg-[#141414] dark:hover:bg-[#e4c043] text-white dark:text-[#161616] border border-transparent focus-visible:ring-[#D8B337]',
  gold:
    'bg-[#D8B337] hover:bg-[#c9a42c] text-[#292929] border border-[#292929]/12 focus-visible:ring-[#292929] dark:focus-visible:ring-[#D8B337]',
  secondary:
    'bg-white dark:bg-[#242424] hover:bg-[#FFF2B8] dark:hover:bg-[#2F2A1A] text-[#292929] dark:text-[#FFFBEA] border border-[#292929]/15 dark:border-white/15 focus-visible:ring-[#D8B337]',
  outline:
    'bg-[#FFFBEA] dark:bg-[#1E1E1E] hover:bg-[#D8B337] dark:hover:bg-[#D8B337] text-[#292929] dark:text-[#FFFBEA] dark:hover:text-[#161616] border border-[#292929]/15 dark:border-white/15 focus-visible:ring-[#D8B337]',
};

const baseClasses =
  'inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-display font-semibold text-sm sm:text-base transition-all duration-150 active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFBEA] dark:focus-visible:ring-offset-[#141414]';

export const Button: React.FC<ButtonProps> = (props) => {
  const { variant = 'primary', className = '', children } = props;
  const classes = `${baseClasses} ${variantStyles[variant]} ${className}`;

  if (props.to !== undefined) {
    return (
      <Link to={props.to} onClick={props.onClick} className={classes}>
        {children}
      </Link>
    );
  }

  if (props.href !== undefined) {
    return (
      <a
        href={props.href}
        target={props.target || '_blank'}
        rel={props.rel || 'noopener noreferrer'}
        aria-label={props.ariaLabel}
        className={classes}
      >
        {children}
      </a>
    );
  }

  const buttonProps = props as ActionButtonProps;
  return (
    <button
      type={buttonProps.type || 'button'}
      onClick={buttonProps.onClick}
      disabled={buttonProps.disabled}
      className={classes}
    >
      {children}
    </button>
  );
};
