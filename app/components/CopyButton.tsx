'use client';

import { Copy, Check } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';
import clsx from 'clsx';

interface CopyButtonProps {
  text: string;
  label?: string;
  size?: 'sm' | 'md';
}

export function CopyButton({ text, label = 'Copy', size = 'md' }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      toast.success('Copied to clipboard');
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error('Failed to copy');
    }
  };

  return (
    <button
      onClick={handleCopy}
      aria-label={copied ? 'Copied' : `Copy ${label}`}
      className={clsx(
        'inline-flex items-center gap-1.5 font-medium rounded-lg',
        'bg-[var(--background-elevated)] text-[var(--text-secondary)]',
        'border border-[var(--glass-border)]',
        'hover:bg-[var(--glass-medium)] hover:text-[var(--text-primary)] hover:border-[var(--glass-border-hover)]',
        'active:scale-95 transition-all duration-200',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-indigo)]',
        copied && 'text-[var(--success)] border-[rgba(52,211,153,0.3)]',
        size === 'sm' ? 'px-2.5 py-1 text-xs' : 'px-3 py-1.5 text-sm'
      )}
    >
      {copied ? (
        <>
          <Check size={size === 'sm' ? 12 : 14} />
          <span>Copied</span>
        </>
      ) : (
        <>
          <Copy size={size === 'sm' ? 12 : 14} />
          <span>{label}</span>
        </>
      )}
    </button>
  );
}
