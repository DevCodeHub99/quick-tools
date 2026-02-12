'use client';

import { InputHTMLAttributes, TextareaHTMLAttributes, forwardRef } from 'react';
import clsx from 'clsx';

interface BaseInputProps {
  label?: string;
  error?: string;
  helpText?: string;
}

export interface InputProps extends InputHTMLAttributes<HTMLInputElement>, BaseInputProps { }
export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement>, BaseInputProps { }

const inputStyles = clsx(
  'w-full px-3.5 py-3 border-[1.5px] rounded-xl',
  'bg-[var(--background-surface)] backdrop-blur-sm border-[var(--glass-border)]',
  'text-sm text-[var(--text-primary)]',
  'placeholder:text-[var(--text-muted)]',
  'focus:outline-none focus:border-[var(--accent-indigo)]',
  'focus:shadow-[0_0_0_3px_rgba(99,102,241,0.12)]',
  'focus:bg-[rgba(255,255,255,0.06)]',
  'transition-all duration-200'
);

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, helpText, className, id, ...props }, ref) => {
    const inputId = id || (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined);
    return (
      <div className="w-full">
        {label && (
          <label htmlFor={inputId} className="tool-label">
            {label}
          </label>
        )}
        <input
          ref={ref}
          id={inputId}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${inputId}-error` : helpText ? `${inputId}-help` : undefined}
          className={clsx(
            inputStyles,
            error && 'border-[var(--error)] focus:border-[var(--error)] focus:shadow-[0_0_0_3px_rgba(248,113,113,0.12)]',
            className
          )}
          {...props}
        />
        {error && (
          <p id={`${inputId}-error`} role="alert" className="text-[var(--error)] text-xs font-medium mt-1.5">
            {error}
          </p>
        )}
        {helpText && !error && (
          <p id={`${inputId}-help`} className="text-[var(--text-muted)] text-xs mt-1.5">
            {helpText}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, error, helpText, className, id, ...props }, ref) => {
    const inputId = id || (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined);
    return (
      <div className="w-full">
        {label && (
          <label htmlFor={inputId} className="tool-label">
            {label}
          </label>
        )}
        <textarea
          ref={ref}
          id={inputId}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${inputId}-error` : helpText ? `${inputId}-help` : undefined}
          className={clsx(
            inputStyles,
            'resize-vertical min-h-[120px] font-mono text-[0.8125rem]',
            error && 'border-[var(--error)] focus:border-[var(--error)] focus:shadow-[0_0_0_3px_rgba(248,113,113,0.12)]',
            className
          )}
          {...props}
        />
        {error && (
          <p id={`${inputId}-error`} role="alert" className="text-[var(--error)] text-xs font-medium mt-1.5">
            {error}
          </p>
        )}
        {helpText && !error && (
          <p id={`${inputId}-help`} className="text-[var(--text-muted)] text-xs mt-1.5">
            {helpText}
          </p>
        )}
      </div>
    );
  }
);

Textarea.displayName = 'Textarea';
