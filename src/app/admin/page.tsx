'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

interface CategoryStat {
    category: string;
    count: number;
}

interface CategoryConfig {
    category: string;
    count: number;
}

interface StudentSummary {
    email: string;
    testName: string;
    assignedAt: string;
    config: { categories: CategoryConfig[] };
    submissionCount: number;
    latestScore: number | null;
    latestMaxScore: number | null;
}

const categoryIcon: Record<string, string> = {
    Coding: '💻',
    Listening: '🎧',
    Math: '📐',
    Reading: '📖',
    Aptitude: '🧩',
    Speech: '🎤',
};

const categoryBadge: Record<string, string> = {
    Coding: 'badge-coding',
    Listening: 'badge-listening',
    Math: 'badge-math',
    Reading: 'badge-reading',
    Aptitude: 'badge-aptitude',
    Speech: 'badge-speech',
};

const allCategories = ['Coding', 'Listening', 'Math', 'Reading', 'Aptitude', 'Speech'];

export default function AdminDashboard() {
    const [students, setStudents] = useState<StudentSummary[]>([]);
    const [categoryStats, setCategoryStats] = useState<CategoryStat[]>([]);
    const [totalQuestions, setTotalQuestions] = useState(0);
    const [loading, setLoading] = useState(true);
    const [creating, setCreating] = useState(false);
    const [userEmail, setUserEmail] = useState('');

    // New assignment form state
    const [showForm, setShowForm] = useState(false);
    const [newEmail, setNewEmail] = useState('');
    const [newTestName, setNewTestName] = useState('');
    const [selectedCategories, setSelectedCategories] = useState<Record<string, number>>({});
    const [formError, setFormError] = useState('');
    const [formSuccess, setFormSuccess] = useState('');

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
            if (data.user.role !== 'admin') {
                router.push('/student');
                return;
            }
            setUserEmail(data.user.email);
            await loadData();
        } catch {
            router.push('/login');
        }
    };

    const loadData = async () => {
        try {
            const res = await fetch('/api/admin');
            if (!res.ok) throw new Error('Failed to fetch');
            const data = await res.json();
            setStudents(data.studentSummaries || []);
            setCategoryStats(data.categoryStats || []);
            setTotalQuestions(data.totalQuestions || 0);
        } catch (err) {
            console.error('Admin data error:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = async () => {
        await fetch('/api/auth', { method: 'DELETE' });
        router.push('/');
    };

    const toggleCategory = (cat: string) => {
        setSelectedCategories((prev) => {
            const copy = { ...prev };
            if (copy[cat] !== undefined) {
                delete copy[cat];
            } else {
                copy[cat] = 2; // default 2 questions
            }
            return copy;
        });
    };

    const setCategoryCount = (cat: string, count: number) => {
        setSelectedCategories((prev) => ({ ...prev, [cat]: Math.max(1, Math.min(count, 10)) }));
    };

    const handleCreateAssignment = async () => {
        setFormError('');
        setFormSuccess('');

        if (!newEmail.trim()) {
            setFormError('Student email is required');
            return;
        }
        if (!newTestName.trim()) {
            setFormError('Test name is required');
            return;
        }
        const cats = Object.entries(selectedCategories).map(([category, count]) => ({
            category,
            count,
        }));
        if (cats.length === 0) {
            setFormError('Select at least one category');
            return;
        }

        setCreating(true);
        try {
            const res = await fetch('/api/admin', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    email: newEmail.trim(),
                    testName: newTestName.trim(),
                    categories: cats,
                }),
            });

            if (!res.ok) {
                const data = await res.json();
                setFormError(data.error || 'Failed to create assignment');
                return;
            }

            setFormSuccess(`Test assigned to ${newEmail.trim()} successfully!`);
            setNewEmail('');
            setNewTestName('');
            setSelectedCategories({});
            setShowForm(false);
            await loadData();
        } catch {
            setFormError('Network error. Try again.');
        } finally {
            setCreating(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-spin h-10 w-10 border-3 border-[var(--color-primary)] border-t-transparent rounded-full" />
            </div>
        );
    }

    const completedCount = students.filter((s) => s.submissionCount > 0).length;
    const pendingCount = students.filter((s) => s.submissionCount === 0).length;

    return (
        <div className="min-h-screen">
            {/* Navbar */}
            <nav className="flex items-center justify-between px-8 py-4 border-b border-[var(--color-border)]">
                <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[var(--color-warning)] to-[var(--color-danger)] flex items-center justify-center text-white font-bold">
                        V
                    </div>
                    <span className="font-semibold text-lg">Admin Dashboard</span>
                </div>
                <div className="flex items-center gap-4">
                    <span className="text-sm text-[var(--color-muted)]">{userEmail}</span>
                    <button onClick={handleLogout} className="btn-secondary text-sm py-2 px-4">
                        Logout
                    </button>
                </div>
            </nav>

            <div className="max-w-6xl mx-auto px-6 py-10">
                {/* Stats Row */}
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-8 animate-in">
                    <div className="glass-card p-5 text-center">
                        <div className="text-3xl font-bold text-[var(--color-primary)]">{students.length}</div>
                        <div className="text-sm text-[var(--color-muted)] mt-1">Total Assignments</div>
                    </div>
                    <div className="glass-card p-5 text-center">
                        <div className="text-3xl font-bold text-[var(--color-success)]">{completedCount}</div>
                        <div className="text-sm text-[var(--color-muted)] mt-1">Completed</div>
                    </div>
                    <div className="glass-card p-5 text-center">
                        <div className="text-3xl font-bold text-[var(--color-warning)]">{pendingCount}</div>
                        <div className="text-sm text-[var(--color-muted)] mt-1">Pending</div>
                    </div>
                    <div className="glass-card p-5 text-center">
                        <div className="text-3xl font-bold text-[var(--color-accent)]">{totalQuestions}</div>
                        <div className="text-sm text-[var(--color-muted)] mt-1">Question Bank</div>
                    </div>
                </div>

                {/* Question Bank Overview */}
                <div className="glass-card p-6 mb-8 animate-in animate-delay-1">
                    <h2 className="text-lg font-bold mb-4">📚 Question Bank</h2>
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                        {categoryStats.map((stat) => (
                            <div
                                key={stat.category}
                                className="bg-[var(--color-background)]/60 rounded-xl p-4 text-center"
                            >
                                <div className="text-2xl mb-1">{categoryIcon[stat.category] || '📝'}</div>
                                <div className={`badge ${categoryBadge[stat.category]} text-[0.65rem] mb-2`}>
                                    {stat.category}
                                </div>
                                <div className="text-lg font-bold">{stat.count}</div>
                                <div className="text-xs text-[var(--color-muted)]">questions</div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Create New Assignment */}
                <div className="mb-8 animate-in animate-delay-2">
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-lg font-bold">🎯 Assign Tests</h2>
                        <button
                            onClick={() => {
                                setShowForm(!showForm);
                                setFormError('');
                                setFormSuccess('');
                            }}
                            className={showForm ? 'btn-secondary' : 'btn-primary'}
                            id="create-assignment-btn"
                        >
                            {showForm ? '✕ Cancel' : '+ New Assignment'}
                        </button>
                    </div>

                    {formSuccess && (
                        <div className="mb-4 p-4 rounded-xl bg-[var(--color-success)]/15 border border-[var(--color-success)]/30 text-[var(--color-success)] text-sm">
                            ✅ {formSuccess}
                        </div>
                    )}

                    {showForm && (
                        <div className="glass-card p-6 mb-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-5">
                                <div>
                                    <label className="text-xs font-medium text-[var(--color-muted)] uppercase tracking-wider mb-1.5 block">
                                        Student Email
                                    </label>
                                    <input
                                        type="email"
                                        value={newEmail}
                                        onChange={(e) => setNewEmail(e.target.value)}
                                        placeholder="student@example.com"
                                        className="input-field"
                                        id="new-student-email"
                                    />
                                </div>
                                <div>
                                    <label className="text-xs font-medium text-[var(--color-muted)] uppercase tracking-wider mb-1.5 block">
                                        Test Name
                                    </label>
                                    <input
                                        type="text"
                                        value={newTestName}
                                        onChange={(e) => setNewTestName(e.target.value)}
                                        placeholder="Midterm Assessment"
                                        className="input-field"
                                        id="new-test-name"
                                    />
                                </div>
                            </div>

                            <div className="mb-5">
                                <label className="text-xs font-medium text-[var(--color-muted)] uppercase tracking-wider mb-3 block">
                                    Select Categories & Question Count
                                </label>
                                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                                    {allCategories.map((cat) => {
                                        const isSelected = selectedCategories[cat] !== undefined;
                                        return (
                                            <div
                                                key={cat}
                                                className={`rounded-xl p-4 border-2 transition-all cursor-pointer ${
                                                    isSelected
                                                        ? 'border-[var(--color-primary)] bg-[var(--color-primary)]/10'
                                                        : 'border-[var(--color-border)] bg-[var(--color-surface)]/30 hover:border-[var(--color-primary)]/40'
                                                }`}
                                                onClick={() => toggleCategory(cat)}
                                            >
                                                <div className="flex items-center gap-2 mb-2">
                                                    <span className="text-lg">{categoryIcon[cat]}</span>
                                                    <span className="text-sm font-medium">{cat}</span>
                                                </div>
                                                {isSelected && (
                                                    <div
                                                        className="flex items-center gap-2 mt-2"
                                                        onClick={(e) => e.stopPropagation()}
                                                    >
                                                        <button
                                                            onClick={() =>
                                                                setCategoryCount(cat, selectedCategories[cat] - 1)
                                                            }
                                                            className="w-7 h-7 rounded-lg bg-[var(--color-surface)] flex items-center justify-center text-sm hover:bg-[var(--color-surface-hover)] cursor-pointer"
                                                        >
                                                            −
                                                        </button>
                                                        <span className="text-lg font-bold w-8 text-center">
                                                            {selectedCategories[cat]}
                                                        </span>
                                                        <button
                                                            onClick={() =>
                                                                setCategoryCount(cat, selectedCategories[cat] + 1)
                                                            }
                                                            className="w-7 h-7 rounded-lg bg-[var(--color-surface)] flex items-center justify-center text-sm hover:bg-[var(--color-surface-hover)] cursor-pointer"
                                                        >
                                                            +
                                                        </button>
                                                    </div>
                                                )}
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>

                            {formError && (
                                <div className="mb-4 p-3 rounded-lg bg-[var(--color-danger)]/15 border border-[var(--color-danger)]/30 text-[var(--color-danger)] text-sm">
                                    ⚠️ {formError}
                                </div>
                            )}

                            <button
                                onClick={handleCreateAssignment}
                                disabled={creating}
                                className="btn-success w-full"
                                id="submit-assignment-btn"
                            >
                                {creating ? '⏳ Creating...' : '✓ Create Assignment'}
                            </button>
                        </div>
                    )}
                </div>

                {/* Student Assignments & Results */}
                <div className="animate-in animate-delay-2">
                    <h2 className="text-lg font-bold mb-4">👥 Student Assignments</h2>
                    {students.length === 0 ? (
                        <div className="glass-card p-8 text-center">
                            <div className="text-4xl mb-3">📋</div>
                            <p className="text-[var(--color-muted)]">No assignments yet. Create one above!</p>
                        </div>
                    ) : (
                        <div className="space-y-3">
                            {students.map((s, idx) => {
                                const pct =
                                    s.latestScore !== null && s.latestMaxScore
                                        ? Math.round((s.latestScore / s.latestMaxScore) * 100)
                                        : null;
                                return (
                                    <div
                                        key={idx}
                                        className="glass-card p-5 flex items-center justify-between flex-wrap gap-4"
                                    >
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center gap-3 mb-2">
                                                <span className="font-semibold truncate">{s.email}</span>
                                                {s.submissionCount > 0 ? (
                                                    <span className="badge bg-[var(--color-success)]/20 text-[var(--color-success)]">
                                                        Completed
                                                    </span>
                                                ) : (
                                                    <span className="badge bg-[var(--color-warning)]/20 text-[var(--color-warning)]">
                                                        Pending
                                                    </span>
                                                )}
                                            </div>
                                            <div className="flex items-center gap-2 flex-wrap">
                                                <span className="text-xs text-[var(--color-muted)]">
                                                    {s.testName}
                                                </span>
                                                <span className="text-[var(--color-border)]">·</span>
                                                {s.config.categories.map((c) => (
                                                    <span
                                                        key={c.category}
                                                        className={`badge ${categoryBadge[c.category]} text-[0.6rem]`}
                                                    >
                                                        {c.count}× {c.category}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-4">
                                            {pct !== null ? (
                                                <div className="text-right">
                                                    <div
                                                        className="text-xl font-bold"
                                                        style={{
                                                            color:
                                                                pct >= 70
                                                                    ? 'var(--color-success)'
                                                                    : pct >= 40
                                                                      ? 'var(--color-warning)'
                                                                      : 'var(--color-danger)',
                                                        }}
                                                    >
                                                        {pct}%
                                                    </div>
                                                    <div className="text-xs text-[var(--color-muted)]">
                                                        {s.latestScore}/{s.latestMaxScore}
                                                    </div>
                                                </div>
                                            ) : (
                                                <div className="text-sm text-[var(--color-muted)]">—</div>
                                            )}
                                            {s.submissionCount > 0 && (
                                                <Link
                                                    href={`/student/results?email=${s.email}`}
                                                    className="btn-secondary text-sm py-2 px-3"
                                                >
                                                    View →
                                                </Link>
                                            )}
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
