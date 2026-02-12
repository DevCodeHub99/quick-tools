'use client';

import { useState, useEffect, useCallback } from 'react';
import { CardContent } from '@/app/components/Card';
import { Input } from '@/app/components/Input';
import { Button } from '@/app/components/Button';
import { RefreshCw, AlertCircle } from 'lucide-react';

const defaultRates: Record<string, number> = {
  USD: 1,
  EUR: 0.92,
  GBP: 0.79,
  INR: 83.2,
  JPY: 149.5,
  AUD: 1.53,
  CAD: 1.35,
  CHF: 0.88,
  CNY: 7.19,
  NZD: 1.63,
};


const selectStyles =
  'w-full px-3.5 py-3 border-[1.5px] rounded-xl bg-[var(--background-surface)] border-[var(--glass-border)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-indigo)] focus:shadow-[0_0_0_3px_rgba(99,102,241,0.12)] transition-all duration-200 appearance-none cursor-pointer';

export function CurrencyConverter() {
  const [amount, setAmount] = useState('1');
  const [fromCurrency, setFromCurrency] = useState('USD');
  const [toCurrency, setToCurrency] = useState('INR');
  const [result, setResult] = useState<number | null>(null);
  const [rates, setRates] = useState<Record<string, number>>(defaultRates);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [lastUpdated, setLastUpdated] = useState<string | null>(null);

  const fetchRates = useCallback(async () => {
    setLoading(true);
    setError(false);
    try {
      const res = await fetch('https://open.er-api.com/v6/latest/USD');
      if (!res.ok) throw new Error('Failed to fetch rates');
      const data = await res.json();
      setRates(data.rates);
      setLastUpdated(new Date(data.time_last_update_utc).toLocaleDateString());
    } catch (err) {
      console.error('Currency API Error:', err);
      setError(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchRates();
  }, [fetchRates]);

  const convert = () => {
    const amountNum = parseFloat(amount);
    if (isNaN(amountNum)) return;

    const fromRate = rates[fromCurrency] || 1;
    const toRate = rates[toCurrency] || 1;
    // Base is USD in the API usually, or relative.
    // If base is USD: (Amount / FromRate) * ToRate
    // e.g. 10 EUR to INR. (10 / 0.92) * 83.2
    const converted = (amountNum / fromRate) * toRate;
    setResult(converted);
  };

  const currencies = Object.keys(rates).sort();

  return (
    <CardContent>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          {error ? (
            <span className="text-xs text-[var(--error)] flex items-center gap-1 bg-red-500/10 px-2 py-1 rounded-md">
              <AlertCircle size={12} /> Offline (Using fallback rates)
            </span>
          ) : loading ? (
            <span className="text-xs text-[var(--text-tertiary)] flex items-center gap-1">
              <RefreshCw size={12} className="animate-spin" /> Updating rates...
            </span>
          ) : (
            <span className="text-xs text-[var(--success)] bg-green-500/10 px-2 py-1 rounded-md">
              ● Live Rates {lastUpdated && `(${lastUpdated})`}
            </span>
          )}
        </div>
        <button
          onClick={fetchRates}
          className="text-xs text-[var(--accent-indigo)] hover:underline flex items-center gap-1"
          disabled={loading}
        >
          <RefreshCw size={10} className={loading ? 'animate-spin' : ''} /> Refresh
        </button>
      </div>

      <Input label="Amount" type="number" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="Enter amount" step="0.01" />

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label htmlFor="from-currency" className="tool-label">From</label>
          <select
            id="from-currency"
            value={fromCurrency}
            onChange={(e) => setFromCurrency(e.target.value)}
            className={selectStyles}
            disabled={loading && Object.keys(rates).length === 0}
          >
            {currencies.map((curr) => (
              <option key={curr} value={curr}>{curr}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="to-currency" className="tool-label">To</label>
          <select
            id="to-currency"
            value={toCurrency}
            onChange={(e) => setToCurrency(e.target.value)}
            className={selectStyles}
            disabled={loading && Object.keys(rates).length === 0}
          >
            {currencies.map((curr) => (
              <option key={curr} value={curr}>{curr}</option>
            ))}
          </select>
        </div>
      </div>

      <Button onClick={convert} variant="primary" className="w-full mt-4" disabled={loading && Object.keys(rates).length === 0}>
        Convert
      </Button>

      {result !== null && (
        <div className="result-card mt-4">
          <p className="text-[var(--text-tertiary)] text-sm mb-1">{amount} {fromCurrency} =</p>
          <p className="text-3xl font-bold text-[var(--text-primary)]">
            {result.toFixed(2)} <span className="text-lg text-[var(--text-tertiary)]">{toCurrency}</span>
          </p>
          {parseFloat(amount) !== 1 && (
            <p className="text-xs text-[var(--text-muted)] mt-2">
              1 {fromCurrency} = {(rates[toCurrency] / rates[fromCurrency]).toFixed(4)} {toCurrency}
            </p>
          )}
        </div>
      )}
    </CardContent>
  );
}
