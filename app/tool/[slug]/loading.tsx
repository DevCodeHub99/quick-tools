import { Sparkles } from 'lucide-react';

export default function Loading() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-[var(--background-primary)]">
            <div className="animate-pulse flex flex-col items-center">
                <div className="w-12 h-12 rounded-xl bg-[var(--background-surface)] border border-[var(--glass-border)] flex items-center justify-center mb-4">
                    <Sparkles className="w-5 h-5 text-[var(--accent-indigo)] animate-spin" />
                </div>
                <div className="h-4 w-32 bg-[var(--glass-border)] rounded-full mb-2" />
                <div className="h-3 w-24 bg-[var(--glass-border)] rounded-full opacity-50" />
            </div>
        </div>
    );
}
