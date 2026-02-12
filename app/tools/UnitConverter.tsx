'use client';

import { useState } from 'react';
import { CardContent } from '@/app/components/Card';
import { Input } from '@/app/components/Input';
import { Button } from '@/app/components/Button';

type UnitCategory = 'length' | 'weight' | 'temperature';

const selectStyles =
  'w-full px-3.5 py-3 border-[1.5px] rounded-xl bg-[var(--background-surface)] border-[var(--glass-border)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-indigo)] focus:shadow-[0_0_0_3px_rgba(99,102,241,0.12)] transition-all duration-200 appearance-none cursor-pointer';

export function UnitConverter() {
  const [category, setCategory] = useState<UnitCategory>('length');
  const [value, setValue] = useState('');
  const [fromUnit, setFromUnit] = useState('m');
  const [toUnit, setToUnit] = useState('ft');
  const [result, setResult] = useState<number | null>(null);

  const conversions: Record<UnitCategory, Record<string, number>> = {
    length: { m: 1, ft: 3.28084, in: 39.3701, cm: 100, km: 0.001, mi: 0.000621371 },
    weight: { kg: 1, lb: 2.20462, g: 1000, oz: 35.274 },
    temperature: { c: 1, f: 1, k: 1 },
  };

  const convert = () => {
    const num = parseFloat(value);
    if (isNaN(num)) return;

    if (category === 'temperature') {
      let celsius = num;
      if (fromUnit === 'f') celsius = ((num - 32) * 5) / 9;
      if (fromUnit === 'k') celsius = num - 273.15;

      let converted = celsius;
      if (toUnit === 'f') converted = (celsius * 9) / 5 + 32;
      if (toUnit === 'k') converted = celsius + 273.15;
      setResult(converted);
    } else {
      const base = num / conversions[category][fromUnit];
      setResult(base * conversions[category][toUnit]);
    }
  };

  const unitOptions = Object.keys(conversions[category]);

  return (
    <CardContent>
      <div>
        <label htmlFor="unit-category" className="tool-label">Category</label>
        <select
          id="unit-category"
          value={category}
          onChange={(e) => {
            const cat = e.target.value as UnitCategory;
            setCategory(cat);
            setFromUnit(Object.keys(conversions[cat])[0]);
            setToUnit(Object.keys(conversions[cat])[1]);
            setResult(null);
          }}
          className={selectStyles}
        >
          <option value="length">Length</option>
          <option value="weight">Weight</option>
          <option value="temperature">Temperature</option>
        </select>
      </div>

      <Input label="Value" type="number" value={value} onChange={(e) => setValue(e.target.value)} placeholder="Enter value" step="0.01" />

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label htmlFor="from-unit" className="tool-label">From</label>
          <select id="from-unit" value={fromUnit} onChange={(e) => setFromUnit(e.target.value)} className={selectStyles}>
            {unitOptions.map((unit) => <option key={unit} value={unit}>{unit.toUpperCase()}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="to-unit" className="tool-label">To</label>
          <select id="to-unit" value={toUnit} onChange={(e) => setToUnit(e.target.value)} className={selectStyles}>
            {unitOptions.map((unit) => <option key={unit} value={unit}>{unit.toUpperCase()}</option>)}
          </select>
        </div>
      </div>

      <Button onClick={convert} variant="primary" className="w-full">
        Convert
      </Button>

      {result !== null && (
        <div className="result-card">
          <p className="text-[var(--text-tertiary)] text-sm mb-1">Result</p>
          <p className="text-3xl font-bold text-[var(--text-primary)]">
            {result.toFixed(4)} <span className="text-lg text-[var(--text-tertiary)]">{toUnit.toUpperCase()}</span>
          </p>
        </div>
      )}
    </CardContent>
  );
}
