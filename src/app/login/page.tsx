'use client';

import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Suspense } from 'react';

function LoginForm() {
    const [email, setEmail] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const router = useRouter();
    const searchParams = useSearchParams();
    const isAdminHint = searchParams.get('role') === 'admin';

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const res = await fetch('/api/auth', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email: email.trim() }),
            });

            const data = await res.json();

            if (!res.ok) {
                setError(data.error || 'Login failed');
                setLoading(false);
                return;
            }

            if (data.user.role === 'admin') {
                router.push('/admin');
            } else {
                router.push('/student');
            }
        } catch {
            setError('Network error. Please try again.');
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center px-6">
            <div className="w-full max-w-md">
                <div className="text-center mb-8 animate-in">
                    <Link href="/" className="inline-flex items-center gap-3 mb-8">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-accent)] flex items-center justify-center text-white font-bold text-xl">
                            V
                        </div>
                        <span className="text-2xl font-bold bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-accent)] bg-clip-text text-transparent">
                            Versatile Evaluator
                        </span>
                    </Link>
                    <h1 className="text-3xl font-bold mb-2">
                        {isAdminHint ? 'Admin Login' : 'Student Login'}
                    </h1>
                    <p className="text-[var(--color-muted)]">
                        Enter your assigned email to begin
                    </p>
                </div>

                <div className="glass-card p-8 animate-in animate-delay-1">
                    <form onSubmit={handleLogin} className="space-y-6">
                        <div>
                            <label
                                htmlFor="email"
                                className="block text-sm font-medium text-[var(--color-muted)] mb-2"
                            >
                                Email Address
                            </label>
                            <input
                                id="email"
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder={isAdminHint ? 'admin@test.com' : 'student@test.com'}
                                className="input-field"
                                required
                                autoFocus
                            />
                        </div>

                        {error && (
                            <div className="p-3 rounded-lg bg-[var(--color-danger)]/10 border border-[var(--color-danger)]/20 text-[var(--color-danger)] text-sm">
                                {error}
                            </div>
                        )}

                        <button
                            type="submit"
                            disabled={loading || !email.trim()}
                            className="btn-primary w-full text-center"
                            id="login-submit-btn"
                        >
                            {loading ? (
                                <span className="flex items-center justify-center gap-2">
                                    <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                                        <circle
                                            className="opacity-25"
                                            cx="12"
                                            cy="12"
                                            r="10"
                                            stroke="currentColor"
                                            strokeWidth="4"
                                            fill="none"
                                        />
                                        <path
                                            className="opacity-75"
                                            fill="currentColor"
                                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                                        />
                                    </svg>
                                    Signing in...
                                </span>
                            ) : (
                                'Sign In →'
                            )}
                        </button>
                    </form>

                    <div className="mt-6 pt-6 border-t border-[var(--color-border)]">
                        <p className="text-xs text-[var(--color-muted)] text-center mb-3">
                            Demo accounts:
                        </p>
                        <div className="space-y-2">
                            {[
                                { email: 'student@test.com', label: 'Student' },
                                { email: 'demo@evaluator.com', label: 'Demo' },
                                { email: 'admin@test.com', label: 'Admin' },
                            ].map((demo) => (
                                <button
                                    key={demo.email}
                                    onClick={() => setEmail(demo.email)}
                                    className="w-full text-left px-3 py-2 rounded-lg text-sm hover:bg-[var(--color-surface-hover)] transition-colors flex justify-between items-center"
                                >
                                    <code className="text-[var(--color-accent)]">{demo.email}</code>
                                    <span className="text-[var(--color-muted)] text-xs">{demo.label}</span>
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                <p className="text-center text-sm text-[var(--color-muted)] mt-6">
                    <Link href="/" className="hover:text-[var(--color-primary)] transition-colors">
                        ← Back to Home
                    </Link>
                </p>
            </div>
        </div>
    );
}

export default function LoginPage() {
    return (
        <Suspense fallback={
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-spin h-8 w-8 border-2 border-[var(--color-primary)] border-t-transparent rounded-full" />
            </div>
        }>
            <LoginForm />
        </Suspense>
    );
}
