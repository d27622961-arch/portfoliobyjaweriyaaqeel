import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

interface GradientPillButtonProps {
  children: ReactNode;
  onClick?: () => void;
  href?: string;
  to?: string;
  external?: boolean;
  variant?: 'outline' | 'solid' | 'surface';
  className?: string;
  innerClassName?: string;
  ariaLabel?: string;
}

export function GradientPillButton({
  children,
  onClick,
  href,
  to,
  external = false,
  variant = 'outline',
  className = '',
  innerClassName = '',
  ariaLabel,
}: GradientPillButtonProps) {
  const outerClasses = `group relative inline-flex items-center justify-center rounded-full cursor-pointer transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0 ${className}`;

  const variantInner =
    variant === 'solid'
      ? 'bg-[#0866F5] text-white border border-[#0866F5] shadow-[0_10px_24px_rgba(8,102,245,0.28)] group-hover:bg-[#0654CC] group-hover:shadow-[0_14px_30px_rgba(8,102,245,0.36)]'
      : variant === 'surface'
        ? 'bg-[#EEF5FF] text-[#071B45] border border-[#B8D4FF] shadow-[0_6px_18px_rgba(8,102,245,0.1)] group-hover:bg-[#DCEAFF] group-hover:text-[#0866F5]'
        : 'bg-white text-[#071B45] border-2 border-[#0866F5] shadow-[0_8px_20px_rgba(8,102,245,0.1)] group-hover:bg-[#EEF5FF] group-hover:text-[#0866F5]';

  const content = (
    <span
      className={`relative z-10 inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-200 ${variantInner} ${innerClassName || 'px-7 py-3 text-sm'}`}
    >
      {children}
    </span>
  );

  if (to) {
    return (
      <Link to={to} className={outerClasses} aria-label={ariaLabel} onClick={onClick}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        className={outerClasses}
        aria-label={ariaLabel}
        onClick={onClick}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      className={outerClasses}
      aria-label={ariaLabel}
    >
      {content}
    </button>
  );
}
