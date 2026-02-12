import Link from 'next/link';
import { Button } from '@/app/components/Button';
import { Wifi } from 'lucide-react';

export default function Offline() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="text-center relative z-10 animate-scale-in">
        <div className="w-16 h-16 rounded-2xl bg-[rgba(248,113,113,0.1)] border border-[rgba(248,113,113,0.2)] flex items-center justify-center mx-auto mb-6">
          <Wifi className="w-8 h-8 text-[var(--error)]" />
        </div>
        <h1 className="text-3xl font-bold text-[var(--text-primary)] mb-4">You're Offline</h1>
        <p className="text-[var(--text-tertiary)] mb-2 max-w-md mx-auto">
          It looks like you've lost your internet connection.
        </p>
        <p className="text-[var(--text-tertiary)] text-sm mb-8 max-w-md mx-auto">
          The good news: QuickTools is designed to work offline! Your previously loaded tools will continue to work.
        </p>
        
        <div className="space-y-3">
          <button
            onClick={() => location.reload()}
            className="w-full px-4 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:shadow-lg hover:shadow-indigo-500/20 transition-all font-medium"
          >
            Try Again
          </button>
          <Link href="/">
            <Button variant="secondary" className="w-full">
              ← Go Home
            </Button>
          </Link>
        </div>

        <div className="mt-12 p-6 rounded-xl bg-[rgba(99,102,241,0.08)] border border-[rgba(99,102,241,0.2)] max-w-md">
          <h3 className="font-semibold text-[var(--text-primary)] mb-2">💡 Pro Tips:</h3>
          <ul className="text-sm text-[var(--text-tertiary)] space-y-2 text-left">
            <li>✓ All tools work offline after loading</li>
            <li>✓ Install QuickTools as an app for instant access</li>
            <li>✓ Your data stays on your device</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
