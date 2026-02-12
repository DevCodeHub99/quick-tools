'use client';

import { useState } from 'react';
import { CardContent } from '@/app/components/Card';
import { Input } from '@/app/components/Input';
import { Button } from '@/app/components/Button';
import { CopyButton } from '@/app/components/CopyButton';

export function TimestampConverter() {
  const [timestamp, setTimestamp] = useState('');
  const [date, setDate] = useState('');
  const [mode, setMode] = useState<'toDate' | 'toTimestamp'>('toDate');

  const [error, setError] = useState('');

  const convertToDate = () => {
    const ts = parseInt(timestamp);
    if (isNaN(ts)) { setError('Please enter a valid number'); return; }
    const d = new Date(ts * 1000);
    if (isNaN(d.getTime())) { setError('Timestamp produces an invalid date'); return; }
    setError('');
    setDate(d.toISOString());
  };

  const convertToTimestamp = () => {
    const d = new Date(date).getTime();
    if (isNaN(d)) { setError('Please enter a valid date'); return; }
    setError('');
    setTimestamp(Math.floor(d / 1000).toString());
  };

  return (
    <CardContent>
      <div className="flex gap-2">
        <Button onClick={() => setMode('toDate')} variant={mode === 'toDate' ? 'primary' : 'secondary'} className="flex-1">
          To Date
        </Button>
        <Button onClick={() => setMode('toTimestamp')} variant={mode === 'toTimestamp' ? 'primary' : 'secondary'} className="flex-1">
          To Timestamp
        </Button>
      </div>

      {error && (
        <div className="px-4 py-3 rounded-xl bg-[rgba(248,113,113,0.08)] border border-[rgba(248,113,113,0.2)] text-[var(--error)] text-sm" role="alert">
          {error}
        </div>
      )}

      {mode === 'toDate' ? (
        <>
          <Input label="Unix Timestamp (seconds)" type="number" value={timestamp} onChange={(e) => setTimestamp(e.target.value)} placeholder="e.g. 1700000000" />
          <Button onClick={convertToDate} variant="primary" className="w-full">
            Convert to Date
          </Button>
          {date && (
            <div className="tool-output flex items-center justify-between gap-2">
              <code className="text-sm break-all">{date}</code>
              <CopyButton text={date} size="sm" />
            </div>
          )}
        </>
      ) : (
        <>
          <Input label="Date" type="datetime-local" value={date} onChange={(e) => setDate(e.target.value)} />
          <Button onClick={convertToTimestamp} variant="primary" className="w-full">
            Convert to Timestamp
          </Button>
          {timestamp && (
            <div className="tool-output flex items-center justify-between gap-2">
              <code className="text-sm break-all">{timestamp}</code>
              <CopyButton text={timestamp} size="sm" />
            </div>
          )}
        </>
      )}
    </CardContent>
  );
}
