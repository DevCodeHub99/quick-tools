'use client';

import { useState } from 'react';
import { CardContent } from '@/app/components/Card';
import { Input } from '@/app/components/Input';
import { Button } from '@/app/components/Button';

export function AgeCalculator() {
  const [birthDate, setBirthDate] = useState('');
  const [age, setAge] = useState<{ years: number; months: number; days: number } | null>(null);
  const [error, setError] = useState('');

  const calculateAge = () => {
    if (!birthDate) {
      setError('Please select a date of birth');
      setAge(null);
      return;
    }

    const birth = new Date(birthDate);
    const today = new Date();

    if (birth > today) {
      setError('Date of birth cannot be in the future');
      setAge(null);
      return;
    }

    setError('');

    let years = today.getFullYear() - birth.getFullYear();
    let months = today.getMonth() - birth.getMonth();
    let days = today.getDate() - birth.getDate();

    if (days < 0) {
      months--;
      const prevMonth = new Date(today.getFullYear(), today.getMonth(), 0);
      days += prevMonth.getDate();
    }

    if (months < 0) {
      years--;
      months += 12;
    }

    setAge({ years, months, days });
  };

  return (
    <CardContent>
      <Input label="Date of Birth" type="date" value={birthDate} onChange={(e) => setBirthDate(e.target.value)} />
      <Button onClick={calculateAge} variant="primary" className="w-full">
        Calculate Age
      </Button>
      {error && (
        <div className="px-4 py-3 rounded-xl bg-[rgba(248,113,113,0.08)] border border-[rgba(248,113,113,0.2)] text-[var(--error)] text-sm" role="alert">
          {error}
        </div>
      )}
      {age && (
        <div className="grid grid-cols-3 gap-3">
          <div className="stat-card">
            <p className="stat-value">{age.years}</p>
            <p className="stat-label">Years</p>
          </div>
          <div className="stat-card">
            <p className="stat-value">{age.months}</p>
            <p className="stat-label">Months</p>
          </div>
          <div className="stat-card">
            <p className="stat-value">{age.days}</p>
            <p className="stat-label">Days</p>
          </div>
        </div>
      )}
    </CardContent>
  );
}
