'use client';

import { useState } from 'react';
import { CardContent } from '@/app/components/Card';
import { Input } from '@/app/components/Input';
import { Button } from '@/app/components/Button';
import { CopyButton } from '@/app/components/CopyButton';

export function PasswordGenerator() {
  const [length, setLength] = useState('16');
  const [password, setPassword] = useState('');
  const [options, setOptions] = useState({
    uppercase: true,
    lowercase: true,
    numbers: true,
    symbols: true,
  });

  const generatePassword = () => {
    const len = parseInt(length);
    if (isNaN(len) || len < 1) return;

    const uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const lowercase = 'abcdefghijklmnopqrstuvwxyz';
    const numbers = '0123456789';
    const symbols = '!@#$%^&*()_+-=[]{}|;:,.<>?';

    let chars = '';
    if (options.uppercase) chars += uppercase;
    if (options.lowercase) chars += lowercase;
    if (options.numbers) chars += numbers;
    if (options.symbols) chars += symbols;

    if (chars === '') return;

    const array = new Uint32Array(len);
    crypto.getRandomValues(array);
    let pwd = '';
    for (let i = 0; i < len; i++) {
      pwd += chars.charAt(array[i] % chars.length);
    }
    setPassword(pwd);
  };

  return (
    <CardContent>
      <Input
        label="Password Length"
        type="number"
        value={length}
        onChange={(e) => setLength(e.target.value)}
        min="4"
        max="128"
      />

      <div>
        <span className="tool-label">Character Options</span>
        <div className="grid grid-cols-2 gap-2">
          {Object.entries(options).map(([key, value]) => (
            <label
              key={key}
              className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg bg-[var(--background-surface)] border border-[var(--glass-border)] cursor-pointer hover:border-[var(--glass-border-hover)] transition-all"
            >
              <input
                type="checkbox"
                checked={value}
                onChange={(e) => setOptions({ ...options, [key]: e.target.checked })}
                className="custom-checkbox"
              />
              <span className="text-sm text-[var(--text-secondary)] capitalize">
                {key.replace(/([A-Z])/g, ' $1').trim()}
              </span>
            </label>
          ))}
        </div>
      </div>

      <Button onClick={generatePassword} variant="primary" className="w-full">
        Generate Password
      </Button>

      {password && (
        <div className="tool-output flex items-center justify-between gap-3">
          <code className="text-sm break-all text-[var(--accent-indigo)]">{password}</code>
          <CopyButton text={password} size="sm" />
        </div>
      )}
    </CardContent>
  );
}
