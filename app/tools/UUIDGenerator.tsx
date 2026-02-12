'use client';

import { useState } from 'react';
import { CardContent } from '@/app/components/Card';
import { Button } from '@/app/components/Button';
import { CopyButton } from '@/app/components/CopyButton';

export function UUIDGenerator() {
  const [uuids, setUuids] = useState<string[]>([]);

  const generateUUIDs = (count: number = 1) => {
    const newUuids = Array.from({ length: count }, () => generateUUID());
    setUuids(newUuids);
  };

  const generateUUID = (): string => {
    if (typeof crypto !== 'undefined' && crypto.randomUUID) {
      return crypto.randomUUID();
    }
    // Fallback using crypto.getRandomValues
    const bytes = new Uint8Array(16);
    crypto.getRandomValues(bytes);
    bytes[6] = (bytes[6] & 0x0f) | 0x40; // version 4
    bytes[8] = (bytes[8] & 0x3f) | 0x80; // variant 10
    const hex = Array.from(bytes, b => b.toString(16).padStart(2, '0')).join('');
    return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
  };

  return (
    <CardContent>
      <div className="flex gap-2">
        <Button onClick={() => generateUUIDs(1)} variant="primary" className="flex-1">
          Generate 1
        </Button>
        <Button onClick={() => generateUUIDs(5)} variant="secondary" className="flex-1">
          Generate 5
        </Button>
        <Button onClick={() => generateUUIDs(10)} variant="secondary" className="flex-1">
          Generate 10
        </Button>
      </div>
      {uuids.length > 0 && (
        <div>
          <span className="tool-label">Generated UUIDs</span>
          <div className="space-y-2 max-h-96 overflow-y-auto">
            {uuids.map((uuid, index) => (
              <div key={index} className="tool-output flex items-center justify-between gap-2">
                <code className="text-sm break-all">{uuid}</code>
                <CopyButton text={uuid} size="sm" />
              </div>
            ))}
          </div>
        </div>
      )}
    </CardContent>
  );
}
