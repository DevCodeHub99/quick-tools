'use client';

import { useState } from 'react';
import { CardContent } from '@/app/components/Card';
import { Button } from '@/app/components/Button';
import { CopyButton } from '@/app/components/CopyButton';
import { Textarea } from '@/app/components/Input';

export function TextCaseConverter() {
  const [input, setInput] = useState('');
  const [results, setResults] = useState<Record<string, string>>({});

  const convert = () => {
    if (!input) return;
    setResults({
      lowercase: input.toLowerCase(),
      UPPERCASE: input.toUpperCase(),
      'Title Case': input
        .split(' ')
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
        .join(' '),
      camelCase: input
        .split(' ')
        .map((word, i) =>
          i === 0 ? word.toLowerCase() : word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
        )
        .join(''),
      PascalCase: input
        .split(' ')
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
        .join(''),
      snake_case: input.toLowerCase().split(' ').join('_'),
      'kebab-case': input.toLowerCase().split(' ').join('-'),
      CONSTANT_CASE: input.toUpperCase().split(' ').join('_'),
    });
  };

  return (
    <CardContent>
      <Textarea
        label="Input Text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Enter text to convert…"
        className="h-24 font-sans"
      />
      <Button onClick={convert} variant="primary" className="w-full">
        Convert All Cases
      </Button>
      {Object.entries(results).length > 0 && (
        <div className="space-y-2.5">
          {Object.entries(results).map(([format, text]) => (
            <div key={format}>
              <span className="tool-label text-[0.6875rem]">{format}</span>
              <div className="tool-output flex items-center justify-between gap-2">
                <code className="text-sm break-all">{text}</code>
                <CopyButton text={text} size="sm" />
              </div>
            </div>
          ))}
        </div>
      )}
    </CardContent>
  );
}
