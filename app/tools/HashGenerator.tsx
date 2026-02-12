'use client';

import { useState } from 'react';
import { CardContent } from '@/app/components/Card';
import { Button } from '@/app/components/Button';
import { CopyButton } from '@/app/components/CopyButton';
import { Textarea } from '@/app/components/Input';
import CryptoJS from 'crypto-js';

type HashType = 'MD5' | 'SHA1' | 'SHA256' | 'SHA512';

export function HashGenerator() {
  const [text, setText] = useState('');
  const [hashes, setHashes] = useState<Record<HashType, string>>({
    MD5: '',
    SHA1: '',
    SHA256: '',
    SHA512: '',
  });

  const generateHashes = () => {
    if (!text) return;
    setHashes({
      MD5: CryptoJS.MD5(text).toString(),
      SHA1: CryptoJS.SHA1(text).toString(),
      SHA256: CryptoJS.SHA256(text).toString(),
      SHA512: CryptoJS.SHA512(text).toString(),
    });
  };

  return (
    <CardContent>
      <Textarea
        label="Input Text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter text to hash…"
        className="h-32"
      />
      <Button onClick={generateHashes} variant="primary" className="w-full">
        Generate Hashes
      </Button>
      {Object.entries(hashes).map(([type, hash]) =>
        hash ? (
          <div key={type}>
            <div className="flex items-center justify-between mb-1.5">
              <span className="tool-label mb-0">{type}</span>
              <CopyButton text={hash} size="sm" />
            </div>
            <div className="tool-output">
              <code className="text-xs break-all">{hash}</code>
            </div>
          </div>
        ) : null
      )}
    </CardContent>
  );
}
