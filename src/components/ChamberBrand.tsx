import type { ReactNode } from 'react';
import { ArrowUpRight } from '@phosphor-icons/react';

export function ChamberCrest({ size = 40, dark = true }: { size?: number; dark?: boolean }) {
  return (
    <div
      style={{ width: size, height: size }}
      className={`relative shrink-0 overflow-hidden rounded-lg flex items-center justify-center border transition-transform duration-500 ease-chamber ${
        dark
          ? 'bg-emerald-deep border-brass/45 text-brass-pale'
          : 'bg-emerald-rich border-brass/55 text-parchment'
      }`}
      aria-hidden="true"
    >
      <img
        src={`${import.meta.env.BASE_URL}favicon.svg`}
        alt=""
        className="w-full h-full object-contain p-1"
      />
    </div>
  );
}

interface PillButtonProps {
  children: ReactNode;
  onClick?: () => void;
  href?: string;
  target?: string;
  rel?: string;
  variant?: 'gold' | 'emerald' | 'outline-light' | 'outline-dark';
  icon?: ReactNode;
  className?: string;
  type?: 'button' | 'submit';
  disabled?: boolean;
  ariaLabel?: string;
}

export function PillButton({
  children,
  onClick,
  href,
  target,
  rel,
  variant = 'gold',
  icon,
  className = '',
  type = 'button',
  disabled = false,
  ariaLabel,
}: PillButtonProps) {
  const styles: Record<string, string> = {
    gold: 'bg-brass text-emerald-deep hover:bg-brass-light border border-brass-pale/40',
    emerald: 'bg-emerald-deep text-parchment hover:bg-emerald-rich border border-brass/30',
    'outline-light':
      'bg-transparent text-parchment border border-brass/45 hover:bg-brass/12 hover:border-brass',
    'outline-dark':
      'bg-transparent text-emerald-deep border border-emerald-deep/25 hover:bg-emerald-deep/5 hover:border-emerald-deep/55',
  };

  const iconBg: Record<string, string> = {
    gold: 'bg-emerald-deep/12 text-emerald-deep',
    emerald: 'bg-brass/20 text-brass-pale',
    'outline-light': 'bg-brass/18 text-brass-pale',
    'outline-dark': 'bg-emerald-deep/8 text-emerald-deep',
  };

  const content = (
    <>
      <span className="font-medium tracking-[0.01em] text-left leading-tight sm:whitespace-nowrap">{children}</span>
      <span
        className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-500 ease-chamber group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:scale-105 ${iconBg[variant]}`}
      >
        {icon ?? <ArrowUpRight size={15} weight="bold" aria-hidden="true" />}
      </span>
    </>
  );

  const baseClass = `group inline-flex items-center justify-between gap-2.5 sm:gap-3 rounded-full pl-4 sm:pl-5 pr-1.5 py-1.5 min-h-[44px] max-w-full text-sm cursor-pointer transition-[transform,background-color,border-color,color] duration-500 ease-chamber active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none ${styles[variant]} ${className}`;

  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={rel}
        aria-label={ariaLabel}
        className={baseClass}
        onClick={onClick}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      className={baseClass}
    >
      {content}
    </button>
  );
}
