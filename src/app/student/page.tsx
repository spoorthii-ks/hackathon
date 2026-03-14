'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

interface User {
    email: string;
    role: string;
}

interface CategoryConfig {
    category: string;
    count: number;
}

interface Assignment {
    testName: string;
    config: { categories: CategoryConfig[] };
    assignedAt: string;
}

interface Submission {
    submittedAt: string;
    totalScore: number;
    maxTotalScore: number;
}

const categoryBadge: Record<string, string> = {
    Coding: 'badge-coding',
    Listening: 'badge-listening',
    Math: 'badge-math',
    Reading: 'badge-reading',
    Aptitude: 'badge-aptitude',
    Speech: 'badge-speech',
};

export default function StudentDashboard() {
    const [user, setUser] = useState<User | null>(null);
    const [assignment, setAssignment] = useState<Assignment | null>(null);
    const [submissions, setSubmissions] = useState<Submission[]>([]);
    const [loading, setLoading] = useState(true);
    const router = useRouter();

    useEffect(() => {
        checkAuth();
    }, []);

    const checkAuth = async () => {
        try {
            const res = await fetch('/api/auth');
            if (!res.ok) {
                router.push('/login');
                return;
            }
            const data = await res.json();
            if (data.user.role !== 'student') {
                router.push('/admin');
                return;
            }
            setUser(data.user);
            await loadData();
        } catch {
            router.push('/login');
        }
    };

    const loadData = async () => {
        try {
            const [testRes, resultsRes] = await Promise.all([
                fetch('/api/start-test'),
                fetch('/api/results'),
            ]);

            if (testRes.ok) {
                const testData = await testRes.json();
                setAssignment({
                    testName: testData.testName,
                    config: testData.config,
                    assignedAt: testData.assignedAt,
                });
            }

            if (resultsRes.ok) {
                const resultsData = await resultsRes.json();
                setSubmissions(resultsData.submissions || []);
            }
        } catch (err) {
            console.error('Load data error:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = async () => {
        await fetch('/api/auth', { method: 'DELETE' });
        router.push('/');
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-spin h-10 w-10 border-3 border-[var(--color-primary)] border-t-transparent rounded-full" />
            </div>
        );
    }

    const totalQuestions = assignment?.config.categories.reduce((sum, c) => sum + c.count, 0) || 0;

    return (
        <div className="min-h-screen">
            {/* Navbar */}
            <nav className="flex items-center justify-between px-8 py-4 border-b border-[var(--color-border)]">
                <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-accent)] flex items-center justify-center text-white font-bold">
                        V
                    </div>
                    <span className="font-semibold text-lg">Student Dashboard</span>
                </div>
                <div className="flex items-center gap-4">
                    <span className="text-sm text-[var(--color-muted)]">{user?.email}</span>
                    <button onClick={handleLogout} className="btn-secondary text-sm py-2 px-4">
                        Logout
                    </button>
                </div>
            </nav>

            <div className="max-w-5xl mx-auto px-6 py-10">
                {/* Welcome Section */}
                <div className="mb-10 animate-in">
                    <h1 className="text-3xl font-bold mb-2">Welcome back! 👋</h1>
                    <p className="text-[var(--color-muted)]">
                        Your assigned assessment is ready. Review the details below and start when you&apos;re prepared.
                    </p>
                </div>

                {/* Assigned Test Card */}
                {assignment && (
                    <div className="glass-card p-8 mb-8 animate-in animate-delay-1">
                        <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
                            <div>
                                <h2 className="text-2xl font-bold mb-1">{assignment.testName}</h2>
                                <p className="text-sm text-[var(--color-muted)]">
                                    Assigned on {new Date(assignment.assignedAt).toLocaleDateString()}
                                </p>
                            </div>
                            <div className="text-right">
                                <div className="text-3xl font-bold text-[var(--color-primary)]">{totalQuestions}</div>
                                <div className="text-sm text-[var(--color-muted)]">Questions</div>
                            </div>
                        </div>

                        {/* Category Breakdown */}
                        <div className="flex flex-wrap gap-3 mb-8">
                            {assignment.config.categories.map((cat) => (
                                <div
                                    key={cat.category}
                                    className={`badge ${categoryBadge[cat.category] || 'badge-coding'} px-4 py-2 text-sm`}
                                >
                                    {cat.count}× {cat.category}
                                </div>
                            ))}
                        </div>

                        <Link
                            href="/student/test"
                            className="btn-primary inline-block text-center"
                            id="start-test-btn"
                        >
                            🚀 Start Assessment
                        </Link>
                    </div>
                )}

                {/* Test History */}
                <div className="animate-in animate-delay-2">
                    <h2 className="text-xl font-bold mb-4">Test History</h2>
                    {submissions.length === 0 ? (
                        <div className="glass-card p-8 text-center">
                            <div className="text-4xl mb-3">📝</div>
                            <p className="text-[var(--color-muted)]">No submissions yet. Take your first test!</p>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {submissions.map((sub, idx) => {
                                const pct = sub.maxTotalScore > 0
                                    ? Math.round((sub.totalScore / sub.maxTotalScore) * 100)
                                    : 0;
                                return (
                                    <div key={idx} className="glass-card p-6 flex items-center justify-between flex-wrap gap-4">
                                        <div>
                                            <p className="font-semibold">Attempt #{idx + 1}</p>
                                            <p className="text-sm text-[var(--color-muted)]">
                                                {new Date(sub.submittedAt).toLocaleString()}
                                            </p>
                                        </div>
                                        <div className="flex items-center gap-6">
                                            <div className="text-right">
                                                <div className="text-2xl font-bold">
                                                    <span className={pct >= 70 ? 'text-[var(--color-success)]' : pct >= 40 ? 'text-[var(--color-warning)]' : 'text-[var(--color-danger)]'}>
                                                        {pct}%
                                                    </span>
                                                </div>
                                                <div className="text-xs text-[var(--color-muted)]">
                                                    {sub.totalScore}/{sub.maxTotalScore}
                                                </div>
                                            </div>
                                            <Link
                                                href={`/student/results?idx=${idx}`}
                                                className="btn-secondary text-sm py-2 px-4"
                                            >
                                                Review →
                                            </Link>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
