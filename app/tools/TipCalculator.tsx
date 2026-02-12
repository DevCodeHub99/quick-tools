'use client';

import { useState } from 'react';
import { CardContent } from '@/app/components/Card';
import { Input } from '@/app/components/Input';
import { Button } from '@/app/components/Button';

export function TipCalculator() {
  const [billAmount, setBillAmount] = useState('');
  const [tipPercent, setTipPercent] = useState('15');
  const [result, setResult] = useState<{ tip: number; total: number } | null>(null);
  const [error, setError] = useState('');

  const handleCalculate = () => {
    const bill = parseFloat(billAmount);
    const percent = parseFloat(tipPercent);
    if (!billAmount || isNaN(bill) || bill < 0) {
      setError('Please enter a valid bill amount');
      setResult(null);
      return;
    }
    if (isNaN(percent) || percent < 0) {
      setError('Please enter a valid tip percentage');
      setResult(null);
      return;
    }
    setError('');
    const tip = bill * (percent / 100);
    setResult({ tip, total: bill + tip });
  };

  return (
    <CardContent>
      <Input label="Bill Amount" type="number" value={billAmount} onChange={(e) => setBillAmount(e.target.value)} placeholder="e.g. 1200" step="0.01" />
      <Input label="Tip Percentage" type="number" value={tipPercent} onChange={(e) => setTipPercent(e.target.value)} placeholder="e.g. 15" step="0.1" />
      <Button onClick={handleCalculate} variant="primary" className="w-full">
        Calculate Tip
      </Button>
      {error && (
        <div className="px-4 py-3 rounded-xl bg-[rgba(248,113,113,0.08)] border border-[rgba(248,113,113,0.2)] text-[var(--error)] text-sm" role="alert">
          {error}
        </div>
      )}
      {result && (
        <div className="grid grid-cols-2 gap-3">
          <div className="stat-card">
            <p className="stat-value">₹{result.tip.toFixed(2)}</p>
            <p className="stat-label">Tip Amount</p>
          </div>
          <div className="stat-card">
            <p className="stat-value">₹{result.total.toFixed(2)}</p>
            <p className="stat-label">Total</p>
          </div>
        </div>
      )}
    </CardContent>
  );
}
