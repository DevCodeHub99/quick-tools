'use client';

import { ButtonHTMLAttributes, forwardRef } from 'react';
import clsx from 'clsx';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', size = 'md', className, disabled, ...props }, ref) => {
    return (
      <button
        ref={ref}
        disabled={disabled}
        className={clsx(
          'font-semibold rounded-xl transition-all duration-200 ease-out',
          'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-indigo)]',
          'active:scale-[0.97]',
          'disabled:opacity-40 disabled:pointer-events-none',
          'touch-target',
          'inline-flex items-center justify-center gap-2',
          {
            'px-3 py-1.5 text-xs': size === 'sm',
            'px-4 py-2.5 text-sm': size === 'md',
            'px-5 py-3 text-base min-h-12': size === 'lg',
          },
          {
            // Primary — Bold gradient
            'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md shadow-indigo-500/20 hover:shadow-lg hover:shadow-indigo-500/30 hover:-translate-y-px':
              variant === 'primary',
            // Secondary — Subtle blue
            'bg-[var(--background-elevated)] text-[var(--text-secondary)] border border-[var(--glass-border)] hover:bg-[var(--glass-medium)] hover:text-[var(--text-primary)] hover:border-[var(--glass-border-hover)]':
              variant === 'secondary',
            // Outline — Wire
            'border-[1.5px] border-[var(--glass-border-hover)] text-[var(--text-secondary)] hover:border-[var(--accent-indigo)] hover:text-[var(--accent-indigo)] hover:bg-indigo-500/5':
              variant === 'outline',
            // Ghost — Minimal
            'text-[var(--text-tertiary)] hover:bg-white/5 hover:text-[var(--text-primary)]':
              variant === 'ghost',
          },
          className
        )}
        {...props}
      />
    );
  }
);

Button.displayName = 'Button';
