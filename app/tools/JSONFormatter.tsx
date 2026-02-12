'use client';

import { useState } from 'react';
import { CardContent } from '@/app/components/Card';
import { Button } from '@/app/components/Button';
import { CopyButton } from '@/app/components/CopyButton';
import { Textarea } from '@/app/components/Input';

export function JSONFormatter() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [error, setError] = useState('');

  const formatJSON = () => {
    try {
      const parsed = JSON.parse(input);
      setOutput(JSON.stringify(parsed, null, 2));
      setError('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Invalid JSON');
      setOutput('');
    }
  };

  const minifyJSON = () => {
    try {
      const parsed = JSON.parse(input);
      setOutput(JSON.stringify(parsed));
      setError('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Invalid JSON');
      setOutput('');
    }
  };

  return (
    <CardContent>
      <Textarea
        label="Input JSON"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder='{"key": "value", "array": [1, 2, 3]}'
        className="h-40"
      />

      <div className="flex gap-3">
        <Button onClick={formatJSON} variant="primary" className="flex-1">
          Format
        </Button>
        <Button onClick={minifyJSON} variant="secondary" className="flex-1">
          Minify
        </Button>
      </div>

      {error && (
        <div className="px-4 py-3 rounded-xl bg-[rgba(248,113,113,0.08)] border border-[rgba(248,113,113,0.2)] text-[var(--error)] text-sm" role="alert">
          {error}
        </div>
      )}

      {output && (
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="tool-label mb-0">Output</span>
            <CopyButton text={output} size="sm" />
          </div>
          <Textarea
            value={output}
            readOnly
            className="h-40"
          />
        </div>
      )}
    </CardContent>
  );
}
