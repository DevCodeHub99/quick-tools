import Link from 'next/link';
import { Button } from '@/app/components/Button';
import { Home } from 'lucide-react';

export default function NotFound() {
    return (
        <div className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden">
            {/* Background blobs */}
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-[100px] pointer-events-none" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-[100px] pointer-events-none" />

            <div className="text-center relative z-10 animate-scale-in">
                <h1 className="text-9xl font-bold text-[var(--glass-border)] mb-4 select-none">404</h1>
                <h2 className="text-2xl font-bold text-[var(--text-primary)] mb-4">Page Not Found</h2>
                <p className="text-[var(--text-tertiary)] mb-8 max-w-md mx-auto">
                    The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
                </p>
                <Link href="/">
                    <Button variant="primary" size="lg" className="gap-2">
                        <Home size={18} />
                        Back to Home
                    </Button>
                </Link>
            </div>
        </div>
    );
}
