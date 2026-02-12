'use client';

import { useState } from 'react';
import { CardContent } from '@/app/components/Card';

export function WordCounter() {
  const [text, setText] = useState('');
  const [stats, setStats] = useState({
    words: 0,
    characters: 0,
    charactersNoSpaces: 0,
    sentences: 0,
    paragraphs: 0,
    lines: 0,
  });

  const updateStats = (input: string) => {
    setText(input);

    const trimmed = input.trim();
    const words = trimmed.length > 0 ? trimmed.split(/\s+/).length : 0;
    const characters = input.length;
    const charactersNoSpaces = input.replace(/\s/g, '').length;
    const sentences = trimmed.length > 0 ? trimmed.split(/[.!?]+/).filter((s) => s.trim()).length : 0;
    const paragraphs = trimmed.length > 0 ? trimmed.split(/\n\n+/).filter((p) => p.trim()).length : 0;
    const lines = input.length > 0 ? input.split('\n').length : 0;

    setStats({ words, characters, charactersNoSpaces, sentences, paragraphs, lines });
  };

  return (
    <CardContent>
      <textarea
        value={text}
        onChange={(e) => updateStats(e.target.value)}
        placeholder="Paste or type text here to see live statistics…"
        className="tool-textarea h-44"
        aria-label="Text input for word counting"
      />

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {[
          { label: 'Words', value: stats.words },
          { label: 'Characters', value: stats.characters },
          { label: 'No Spaces', value: stats.charactersNoSpaces },
          { label: 'Sentences', value: stats.sentences },
          { label: 'Paragraphs', value: stats.paragraphs },
          { label: 'Lines', value: stats.lines },
        ].map((item) => (
          <div key={item.label} className="stat-card">
            <p className="stat-value">{item.value}</p>
            <p className="stat-label">{item.label}</p>
          </div>
        ))}
      </div>
    </CardContent>
  );
}
