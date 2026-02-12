'use client';

import clsx from 'clsx';
import { ReactNode, CSSProperties } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  interactive?: boolean;
  style?: CSSProperties;
}

export function Card({ children, className, onClick, interactive = false, style }: CardProps) {
  return (
    <div
      onClick={onClick}
      style={style}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={onClick ? (e) => { if (e.key === 'Enter' || e.key === ' ') onClick(); } : undefined}
      className={clsx(
        'rounded-2xl',
        'bg-[var(--background-surface)] border border-[var(--glass-border)]',
        'backdrop-blur-xl',
        'transition-all duration-200 ease-out',
        interactive && [
          'cursor-pointer',
          'hover:bg-[var(--glass-medium)]',
          'hover:border-[var(--glass-border-hover)]',
          'hover:-translate-y-0.5',
          'hover:shadow-lg hover:shadow-indigo-500/10',
        ],
        className
      )}
    >
      {children}
    </div>
  );
}

interface CardHeaderProps {
  children: ReactNode;
  className?: string;
}

export function CardHeader({ children, className }: CardHeaderProps) {
  return <div className={clsx('pb-4', className)}>{children}</div>;
}

interface CardContentProps {
  children: ReactNode;
  className?: string;
}

export function CardContent({ children, className }: CardContentProps) {
  return <div className={clsx('space-y-4', className)}>{children}</div>;
}

interface CardTitleProps {
  children: ReactNode;
  className?: string;
}

export function CardTitle({ children, className }: CardTitleProps) {
  return (
    <h3 className={clsx('text-[0.9375rem] font-semibold text-[var(--text-primary)] leading-snug', className)}>
      {children}
    </h3>
  );
}

interface CardDescriptionProps {
  children: ReactNode;
  className?: string;
}

export function CardDescription({ children, className }: CardDescriptionProps) {
  return (
    <p className={clsx('text-[0.8125rem] text-[var(--text-tertiary)] leading-relaxed mt-1', className)}>
      {children}
    </p>
  );
}
