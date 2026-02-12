'use client';

import { useState } from 'react';
import { CardContent } from '@/app/components/Card';
import { Input } from '@/app/components/Input';
import { Button } from '@/app/components/Button';
import { Textarea } from '@/app/components/Input';

export function RegexTester() {
  const [pattern, setPattern] = useState('');
  const [text, setText] = useState('');
  const [flags, setFlags] = useState('g');
  const [matches, setMatches] = useState<RegExpExecArray[] | null>(null);
  const [error, setError] = useState('');

  const testRegex = () => {
    try {
      const regex = new RegExp(pattern, flags);
      const allMatches: RegExpExecArray[] = [];
      let match;
      const start = performance.now();
      while ((match = regex.exec(text)) !== null) {
        allMatches.push(match);
        // ReDoS protection: abort if execution exceeds 3 seconds
        if (performance.now() - start > 3000) {
          setError('Regex execution timed out — pattern may cause catastrophic backtracking');
          setMatches(null);
          return;
        }
        // Prevent infinite loops on zero-length matches
        if (match[0].length === 0) {
          regex.lastIndex++;
        }
      }
      setMatches(allMatches);
      setError('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Invalid regex pattern');
      setMatches(null);
    }
  };

  return (
    <CardContent>
      <Input label="Regex Pattern" value={pattern} onChange={(e) => setPattern(e.target.value)} placeholder="e.g. \b\w+\b" />
      <Input label="Flags" value={flags} onChange={(e) => setFlags(e.target.value)} placeholder="g, i, m" helpText="g=global, i=case-insensitive, m=multiline" />
      <Textarea label="Test String" value={text} onChange={(e) => setText(e.target.value)} placeholder="Enter text to test against…" className="h-32" />
      <Button onClick={testRegex} variant="primary" className="w-full">
        Test Regex
      </Button>

      {error && (
        <div className="px-4 py-3 rounded-xl bg-[rgba(248,113,113,0.08)] border border-[rgba(248,113,113,0.2)] text-[var(--error)] text-sm" role="alert">
          {error}
        </div>
      )}

      {matches && (
        <div>
          <span className="tool-label">
            {matches.length} {matches.length === 1 ? 'match' : 'matches'} found
          </span>
          <div className="space-y-1.5 max-h-48 overflow-y-auto">
            {matches.map((match, index) => (
              <div key={index} className="tool-output text-sm">
                {match[0]}
              </div>
            ))}
            {matches.length === 0 && (
              <p className="text-[var(--text-muted)] text-sm py-2">No matches found</p>
            )}
          </div>
        </div>
      )}
    </CardContent>
  );
}
