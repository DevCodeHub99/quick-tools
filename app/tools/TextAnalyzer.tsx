'use client';

import { useState } from 'react';
import { CardContent } from '@/app/components/Card';
import { Button } from '@/app/components/Button';
import { Textarea } from '@/app/components/Input';

export function TextAnalyzer() {
    const [text, setText] = useState('');
    const [stats, setStats] = useState({
        wordFreq: [] as Array<[string, number]>,
        topWords: 0,
        avgWordLength: 0,
        readingTime: 0,
    });

    const analyze = () => {
        if (!text.trim()) return;

        const words = text.toLowerCase().match(/\b\w+\b/g) || [];
        const wordFreq: Record<string, number> = {};

        words.forEach((word) => {
            wordFreq[word] = (wordFreq[word] || 0) + 1;
        });

        const sorted = Object.entries(wordFreq)
            .sort((a, b) => b[1] - a[1])
            .slice(0, 10);

        const avgWordLength = words.length > 0 ? words.reduce((sum, w) => sum + w.length, 0) / words.length : 0;
        const readingTime = Math.ceil(words.length / 200);

        setStats({
            wordFreq: sorted,
            topWords: Object.keys(wordFreq).length,
            avgWordLength,
            readingTime,
        });
    };

    const maxCount = stats.wordFreq.length > 0 ? stats.wordFreq[0][1] : 1;

    return (
        <CardContent>
            <Textarea
                label="Input Text"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Paste text here for analysis…"
                className="h-36 font-sans"
            />

            <Button onClick={analyze} variant="primary" className="w-full">
                Analyze Text
            </Button>

            {stats.wordFreq.length > 0 && (
                <div className="space-y-5">
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                        <div className="stat-card">
                            <p className="stat-value">{text.split(/\s+/).filter(Boolean).length}</p>
                            <p className="stat-label">Words</p>
                        </div>
                        <div className="stat-card">
                            <p className="stat-value">{stats.topWords}</p>
                            <p className="stat-label">Unique</p>
                        </div>
                        <div className="stat-card">
                            <p className="stat-value">{stats.avgWordLength.toFixed(1)}</p>
                            <p className="stat-label">Avg Length</p>
                        </div>
                        <div className="stat-card">
                            <p className="stat-value">{stats.readingTime}m</p>
                            <p className="stat-label">Read Time</p>
                        </div>
                    </div>

                    <div>
                        <span className="tool-label">Top 10 Words</span>
                        <div className="space-y-1.5">
                            {stats.wordFreq.map(([word, count], idx) => (
                                <div key={idx} className="flex items-center gap-3 px-3 py-2 rounded-lg bg-[var(--background-surface)] border border-[var(--glass-border)]">
                                    <span className="font-mono text-sm text-[var(--text-primary)] w-24 truncate">{word}</span>
                                    <div className="flex-1 h-1.5 rounded-full bg-[var(--background-tertiary)] overflow-hidden">
                                        <div
                                            className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 transition-all duration-500"
                                            style={{ width: `${(count / maxCount) * 100}%` }}
                                        />
                                    </div>
                                    <span className="text-xs font-semibold text-[var(--text-muted)] w-6 text-right">{count}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </CardContent>
    );
}
