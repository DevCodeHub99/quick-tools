'use client';

import { useState } from 'react';
import { CardContent } from '@/app/components/Card';
import { Input } from '@/app/components/Input';
import { Button } from '@/app/components/Button';

export function PercentageCalculator() {
  const [mode, setMode] = useState<'of' | 'increase' | 'decrease'>('of');
  const [value1, setValue1] = useState('');
  const [value2, setValue2] = useState('');
  const [result, setResult] = useState<number | null>(null);
  const [label, setLabel] = useState('');

  const calculate = () => {
    const v1 = parseFloat(value1);
    const v2 = parseFloat(value2);
    if (isNaN(v1) || isNaN(v2)) return;

    if (mode === 'of') {
      setResult((v1 / 100) * v2);
      setLabel(`${v1}% of ${v2}`);
    } else if (mode === 'increase') {
      setResult(v1 + (v1 * v2) / 100);
      setLabel(`${v1} increased by ${v2}%`);
    } else {
      setResult(v1 - (v1 * v2) / 100);
      setLabel(`${v1} decreased by ${v2}%`);
    }
  };

  return (
    <CardContent>
      <div className="flex gap-2">
        <Button onClick={() => setMode('of')} variant={mode === 'of' ? 'primary' : 'secondary'} className="flex-1 text-sm">
          % of
        </Button>
        <Button onClick={() => setMode('increase')} variant={mode === 'increase' ? 'primary' : 'secondary'} className="flex-1 text-sm">
          Increase
        </Button>
        <Button onClick={() => setMode('decrease')} variant={mode === 'decrease' ? 'primary' : 'secondary'} className="flex-1 text-sm">
          Decrease
        </Button>
      </div>

      {mode === 'of' ? (
        <>
          <Input label="Percentage (%)" type="number" value={value1} onChange={(e) => setValue1(e.target.value)} placeholder="e.g. 25" step="0.01" />
          <Input label="Of Value" type="number" value={value2} onChange={(e) => setValue2(e.target.value)} placeholder="e.g. 200" step="0.01" />
        </>
      ) : (
        <>
          <Input label="Value" type="number" value={value1} onChange={(e) => setValue1(e.target.value)} placeholder="e.g. 500" step="0.01" />
          <Input label={mode === 'increase' ? 'Increase by (%)' : 'Decrease by (%)'} type="number" value={value2} onChange={(e) => setValue2(e.target.value)} placeholder="e.g. 10" step="0.01" />
        </>
      )}

      <Button onClick={calculate} variant="primary" className="w-full">
        Calculate
      </Button>

      {result !== null && (
        <div className="result-card">
          <p className="text-[var(--text-tertiary)] text-sm mb-1">{label}</p>
          <p className="text-3xl font-bold text-[var(--text-primary)]">{result.toFixed(2)}</p>
        </div>
      )}
    </CardContent>
  );
}
