'use client';

import { useState } from 'react';
import { CardContent } from '@/app/components/Card';
import { Input } from '@/app/components/Input';
import { Button } from '@/app/components/Button';

export function BMICalculator() {
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [unit, setUnit] = useState<'metric' | 'imperial'>('metric');
  const [result, setResult] = useState<{ bmi: number; category: string } | null>(null);

  const calculateBMI = () => {
    const w = parseFloat(weight);
    const h = parseFloat(height);
    if (isNaN(w) || isNaN(h) || h <= 0) return;

    let bmi = 0;
    if (unit === 'metric') {
      bmi = w / (h * h);
    } else {
      bmi = (w / (h * h)) * 703;
    }

    let category = '';
    if (bmi < 18.5) {
      category = 'Underweight';
    } else if (bmi < 25) {
      category = 'Normal Weight';
    } else if (bmi < 30) {
      category = 'Overweight';
    } else {
      category = 'Obese';
    }

    setResult({ bmi, category });
  };

  const getCategoryColor = (cat: string) => {
    switch (cat) {
      case 'Underweight': return 'var(--info)';
      case 'Normal Weight': return 'var(--success)';
      case 'Overweight': return 'var(--warning)';
      case 'Obese': return 'var(--error)';
      default: return 'var(--text-primary)';
    }
  };

  return (
    <CardContent>
      <div className="flex gap-2">
        <Button
          onClick={() => setUnit('metric')}
          variant={unit === 'metric' ? 'primary' : 'secondary'}
          className="flex-1"
        >
          Metric
        </Button>
        <Button
          onClick={() => setUnit('imperial')}
          variant={unit === 'imperial' ? 'primary' : 'secondary'}
          className="flex-1"
        >
          Imperial
        </Button>
      </div>

      {unit === 'metric' ? (
        <>
          <Input label="Weight (kg)" type="number" value={weight} onChange={(e) => setWeight(e.target.value)} placeholder="e.g. 70" step="0.1" />
          <Input label="Height (m)" type="number" value={height} onChange={(e) => setHeight(e.target.value)} placeholder="e.g. 1.75" step="0.01" />
        </>
      ) : (
        <>
          <Input label="Weight (lbs)" type="number" value={weight} onChange={(e) => setWeight(e.target.value)} placeholder="e.g. 154" step="0.1" />
          <Input label="Height (inches)" type="number" value={height} onChange={(e) => setHeight(e.target.value)} placeholder="e.g. 69" step="0.1" />
        </>
      )}

      <Button onClick={calculateBMI} variant="primary" className="w-full">
        Calculate BMI
      </Button>

      {result && (
        <div className="result-card space-y-3">
          <div className="flex items-baseline justify-between">
            <span className="text-[var(--text-tertiary)] text-sm">Your BMI</span>
            <span
              className="text-xs font-semibold px-2.5 py-0.5 rounded-full"
              style={{
                color: getCategoryColor(result.category),
                background: `color-mix(in srgb, ${getCategoryColor(result.category)} 12%, transparent)`,
              }}
            >
              {result.category}
            </span>
          </div>
          <p className="text-3xl font-bold text-[var(--text-primary)]">
            {result.bmi.toFixed(1)}
          </p>
          <div className="grid grid-cols-4 gap-2 pt-2 border-t border-[var(--glass-border)]">
            {[
              { label: '< 18.5', name: 'Under', color: 'var(--info)' },
              { label: '18.5–24.9', name: 'Normal', color: 'var(--success)' },
              { label: '25–29.9', name: 'Over', color: 'var(--warning)' },
              { label: '≥ 30', name: 'Obese', color: 'var(--error)' },
            ].map((item) => (
              <div key={item.name} className="text-center">
                <div className="w-2 h-2 rounded-full mx-auto mb-1" style={{ background: item.color }} />
                <p className="text-[0.625rem] text-[var(--text-muted)] leading-tight">{item.name}</p>
                <p className="text-[0.625rem] text-[var(--text-muted)]">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </CardContent>
  );
}
