'use client';

import { useState } from 'react';
import { CardContent } from '@/app/components/Card';
import { Input } from '@/app/components/Input';
import { Button } from '@/app/components/Button';

export function BillSplitter() {
  const [billAmount, setBillAmount] = useState('');
  const [numPeople, setNumPeople] = useState('1');
  const [result, setResult] = useState<number | null>(null);
  const [error, setError] = useState('');

  const handleCalculate = () => {
    const bill = parseFloat(billAmount);
    const people = parseInt(numPeople);
    if (!billAmount || isNaN(bill) || bill < 0) {
      setError('Please enter a valid bill amount');
      setResult(null);
      return;
    }
    if (isNaN(people) || people < 1) {
      setError('Number of people must be at least 1');
      setResult(null);
      return;
    }
    setError('');
    setResult(bill / people);
  };

  return (
    <CardContent>
      <Input label="Total Bill Amount" type="number" value={billAmount} onChange={(e) => setBillAmount(e.target.value)} placeholder="e.g. 2500" step="0.01" />
      <Input label="Number of People" type="number" value={numPeople} onChange={(e) => setNumPeople(e.target.value)} placeholder="e.g. 4" min="1" />
      <Button onClick={handleCalculate} variant="primary" className="w-full">
        Split Bill
      </Button>
      {error && (
        <div className="px-4 py-3 rounded-xl bg-[rgba(248,113,113,0.08)] border border-[rgba(248,113,113,0.2)] text-[var(--error)] text-sm" role="alert">
          {error}
        </div>
      )}
      {result !== null && (
        <div className="result-card">
          <p className="text-[var(--text-tertiary)] text-sm mb-1">Per Person</p>
          <p className="text-3xl font-bold text-[var(--text-primary)]">₹{result.toFixed(2)}</p>
        </div>
      )}
    </CardContent>
  );
}
