'use client';

import { useState } from 'react';
import { CardContent } from '@/app/components/Card';
import { Input } from '@/app/components/Input';
import { CopyButton } from '@/app/components/CopyButton';

export function ColorConverter() {
  const [hex, setHex] = useState('#6366f1');
  const [rgb, setRgb] = useState('99, 102, 241');
  const [hsl, setHsl] = useState('239, 84%, 67%');

  const hexToRgb = (hexValue: string) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hexValue);
    if (!result) return null;
    return [parseInt(result[1], 16), parseInt(result[2], 16), parseInt(result[3], 16)];
  };

  const rgbToHsl = (r: number, g: number, b: number) => {
    r /= 255; g /= 255; b /= 255;
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    let h = 0, s = 0;
    const l = (max + min) / 2;

    if (max !== min) {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      switch (max) {
        case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break;
        case g: h = ((b - r) / d + 2) / 6; break;
        case b: h = ((r - g) / d + 4) / 6; break;
      }
    }
    return [Math.round(h * 360), Math.round(s * 100), Math.round(l * 100)];
  };

  const updateFromHex = (value: string) => {
    setHex(value);
    const rgbValues = hexToRgb(value);
    if (rgbValues) {
      setRgb(`${rgbValues[0]}, ${rgbValues[1]}, ${rgbValues[2]}`);
      const [h, s, l] = rgbToHsl(rgbValues[0], rgbValues[1], rgbValues[2]);
      setHsl(`${h}, ${s}%, ${l}%`);
    }
  };

  return (
    <CardContent>
      {/* Color Preview */}
      <div>
        <span className="tool-label">Preview</span>
        <div
          className="w-full h-28 rounded-xl border border-[var(--glass-border)] transition-colors duration-200"
          style={{ backgroundColor: hex }}
        />
      </div>

      {/* HEX Input */}
      <div>
        <span className="tool-label">HEX</span>
        <div className="flex gap-2 items-center">
          <input
            type="color"
            value={hex}
            onChange={(e) => updateFromHex(e.target.value)}
            className="w-11 h-11 rounded-lg cursor-pointer border border-[var(--glass-border)] bg-transparent p-0.5"
            aria-label="Color picker"
          />
          <Input
            value={hex}
            onChange={(e) => updateFromHex(e.target.value)}
            className="font-mono flex-1"
          />
          <CopyButton text={hex} size="sm" />
        </div>
      </div>

      {/* RGB */}
      <div>
        <span className="tool-label">RGB</span>
        <div className="flex gap-2 items-center">
          <div className="tool-output flex-1">
            <code className="text-sm">{rgb}</code>
          </div>
          <CopyButton text={`rgb(${rgb})`} size="sm" />
        </div>
      </div>

      {/* HSL */}
      <div>
        <span className="tool-label">HSL</span>
        <div className="flex gap-2 items-center">
          <div className="tool-output flex-1">
            <code className="text-sm">{hsl}</code>
          </div>
          <CopyButton text={`hsl(${hsl})`} size="sm" />
        </div>
      </div>
    </CardContent>
  );
}
