'use client';

import { useState } from 'react';
import { CardContent } from '@/app/components/Card';
import { Button } from '@/app/components/Button';
import { CopyButton } from '@/app/components/CopyButton';
import { Textarea } from '@/app/components/Input';

export function Base64Encoder() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [mode, setMode] = useState<'encode' | 'decode'>('encode');

  const encode = () => {
    try {
      // UTF-8 safe encoding
      const bytes = new TextEncoder().encode(input);
      const binary = Array.from(bytes, (b) => String.fromCharCode(b)).join('');
      setOutput(btoa(binary));
    } catch {
      setOutput('Error: Invalid input for encoding');
    }
  };

  const decode = () => {
    try {
      // UTF-8 safe decoding
      const binary = atob(input);
      const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
      setOutput(new TextDecoder().decode(bytes));
    } catch {
      setOutput('Error: Invalid Base64 input');
    }
  };

  const handleExecute = () => {
    if (mode === 'encode') encode();
    else decode();
  };

  return (
    <CardContent>
      <div className="flex gap-2">
        <Button
          onClick={() => setMode('encode')}
          variant={mode === 'encode' ? 'primary' : 'secondary'}
          className="flex-1"
        >
          Encode
        </Button>
        <Button
          onClick={() => setMode('decode')}
          variant={mode === 'decode' ? 'primary' : 'secondary'}
          className="flex-1"
        >
          Decode
        </Button>
      </div>

      <Textarea
        label="Input"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder={mode === 'encode' ? 'Enter text to encode...' : 'Enter Base64 to decode...'}
        className="h-32"
      />

      <Button onClick={handleExecute} variant="primary" className="w-full">
        {mode === 'encode' ? 'Encode' : 'Decode'}
      </Button>

      {output && (
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="tool-label mb-0">Output</span>
            <CopyButton text={output} size="sm" />
          </div>
          <Textarea value={output} readOnly className="h-24" />
        </div>
      )}
    </CardContent>
  );
}
