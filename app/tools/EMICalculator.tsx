'use client';

import { useState } from 'react';
import { CardContent } from '@/app/components/Card';
import { Input } from '@/app/components/Input';
import { Button } from '@/app/components/Button';

export function EMICalculator() {
  const [principal, setPrincipal] = useState('');
  const [rate, setRate] = useState('');
  const [months, setMonths] = useState('');
  const [result, setResult] = useState<{ emi: number; totalAmount: number; totalInterest: number } | null>(null);
  const [error, setError] = useState('');

  const handleCalculate = () => {
    const p = parseFloat(principal);
    const r = parseFloat(rate);
    const n = parseInt(months);

    if (!principal || isNaN(p) || p <= 0) {
      setError('Please enter a valid loan amount');
      setResult(null);
      return;
    }
    if (isNaN(r) || r < 0) {
      setError('Please enter a valid interest rate');
      setResult(null);
      return;
    }
    if (isNaN(n) || n < 1) {
      setError('Loan period must be at least 1 month');
      setResult(null);
      return;
    }

    setError('');

    if (r === 0) {
      // Zero interest — simple division
      const emi = p / n;
      setResult({ emi, totalAmount: p, totalInterest: 0 });
      return;
    }

    const ratePerMonth = r / 12 / 100;
    const emi = (p * ratePerMonth * Math.pow(1 + ratePerMonth, n)) / (Math.pow(1 + ratePerMonth, n) - 1);
    const totalAmount = emi * n;
    const totalInterest = totalAmount - p;
    setResult({ emi, totalAmount, totalInterest });
  };

  return (
    <CardContent>
      <Input label="Loan Principal (₹)" type="number" value={principal} onChange={(e) => setPrincipal(e.target.value)} placeholder="e.g. 500000" step="100" />
      <Input label="Annual Interest Rate (%)" type="number" value={rate} onChange={(e) => setRate(e.target.value)} placeholder="e.g. 8.5" step="0.01" />
      <Input label="Loan Period (Months)" type="number" value={months} onChange={(e) => setMonths(e.target.value)} placeholder="e.g. 36" min="1" />
      <Button onClick={handleCalculate} variant="primary" className="w-full">
        Calculate EMI
      </Button>
      {error && (
        <div className="px-4 py-3 rounded-xl bg-[rgba(248,113,113,0.08)] border border-[rgba(248,113,113,0.2)] text-[var(--error)] text-sm" role="alert">
          {error}
        </div>
      )}
      {result && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="stat-card">
            <p className="stat-value">₹{result.emi.toFixed(0)}</p>
            <p className="stat-label">Monthly EMI</p>
          </div>
          <div className="stat-card">
            <p className="stat-value">₹{result.totalInterest.toFixed(0)}</p>
            <p className="stat-label">Total Interest</p>
          </div>
          <div className="stat-card">
            <p className="stat-value">₹{result.totalAmount.toFixed(0)}</p>
            <p className="stat-label">Total Payable</p>
          </div>
        </div>
      )}
    </CardContent>
  );
}
