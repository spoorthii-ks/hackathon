'use client';

import { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';

interface ScoreEntry {
    score: number;
    maxScore: number;
    comment: string;
}

interface EvaluationResult {
    scoreBreakdown: Record<string, ScoreEntry>;
    totalScore: number;
    maxTotalScore: number;
    feedback: string;
    improvementHint: string;
}

interface SubmissionResult {
    questionId: string;
    question: {
        id: string;
        title: string;
        description: string;
        category: string;
        type: string;
    };
    studentAnswer: string;
    evaluation: EvaluationResult;
}

interface TestSubmission {
    submittedAt: string;
    results: SubmissionResult[];
    totalScore: number;
    maxTotalScore: number;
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

function getScoreColor(pct: number): string {
    if (pct >= 80) return 'var(--color-success)';
    if (pct >= 60) return 'var(--color-primary)';
    if (pct >= 40) return 'var(--color-warning)';
    return 'var(--color-danger)';
}

function getGradeLabel(pct: number): string {
    if (pct >= 90) return 'Excellent';
    if (pct >= 80) return 'Great';
    if (pct >= 70) return 'Good';
    if (pct >= 60) return 'Satisfactory';
    if (pct >= 40) return 'Needs Improvement';
    return 'Below Average';
}

function ResultsContent() {
    const [submission, setSubmission] = useState<TestSubmission | null>(null);
    const [loading, setLoading] = useState(true);
    const [expandedQ, setExpandedQ] = useState<string | null>(null);
    const router = useRouter();
    const searchParams = useSearchParams();

    useEffect(() => {
        loadResults();
    }, []);

    const loadResults = async () => {
        try {
            const authRes = await fetch('/api/auth');
            if (!authRes.ok) {
                router.push('/login');
                return;
            }

            const res = await fetch('/api/results');
            if (!res.ok) {
                router.push('/student');
                return;
            }

            const data = await res.json();
            const subs: TestSubmission[] = data.submissions || [];

            if (subs.length === 0) {
                router.push('/student');
                return;
            }

            // Use query param idx or default to latest
            const idxParam = searchParams.get('idx');
            const idx = idxParam ? parseInt(idxParam) : subs.length - 1;
            setSubmission(subs[Math.min(idx, subs.length - 1)]);
        } catch {
            router.push('/student');
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin h-10 w-10 border-3 border-[var(--color-primary)] border-t-transparent rounded-full mx-auto mb-4" />
                    <p className="text-[var(--color-muted)]">Loading results...</p>
                </div>
            </div>
        );
    }

    if (!submission) return null;

    const overallPct = submission.maxTotalScore > 0
        ? Math.round((submission.totalScore / submission.maxTotalScore) * 100)
        : 0;

    // Category performance summary
    const categoryMap = new Map<string, { score: number; max: number; count: number }>();
    for (const r of submission.results) {
        const cat = r.question.category;
        const existing = categoryMap.get(cat) || { score: 0, max: 0, count: 0 };
        existing.score += r.evaluation.totalScore;
        existing.max += r.evaluation.maxTotalScore;
        existing.count += 1;
        categoryMap.set(cat, existing);
    }

    return (
        <div className="min-h-screen">
            {/* Navbar */}
            <nav className="flex items-center justify-between px-8 py-4 border-b border-[var(--color-border)]">
                <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-accent)] flex items-center justify-center text-white font-bold">
                        V
                    </div>
                    <span className="font-semibold text-lg">Assessment Results</span>
                </div>
                <Link href="/student" className="btn-secondary text-sm py-2 px-4">
                    ← Back to Dashboard
                </Link>
            </nav>

            <div className="max-w-5xl mx-auto px-6 py-10">
                {/* Overall Score Hero */}
                <div className="glass-card p-10 mb-8 text-center animate-in">
                    <p className="text-sm text-[var(--color-muted)] uppercase tracking-wider mb-2">
                        Overall Performance
                    </p>

                    {/* Circular Score */}
                    <div className="relative w-40 h-40 mx-auto mb-6">
                        <svg viewBox="0 0 120 120" className="w-full h-full -rotate-90">
                            <circle
                                cx="60" cy="60" r="52"
                                fill="none"
                                stroke="rgba(51, 65, 85, 0.5)"
                                strokeWidth="10"
                            />
                            <circle
                                cx="60" cy="60" r="52"
                                fill="none"
                                stroke={getScoreColor(overallPct)}
                                strokeWidth="10"
                                strokeDasharray={`${(overallPct / 100) * 327} 327`}
                                strokeLinecap="round"
                                style={{ transition: 'stroke-dasharray 1.5s ease' }}
                            />
                        </svg>
                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                            <span className="text-4xl font-bold" style={{ color: getScoreColor(overallPct) }}>
                                {overallPct}%
                            </span>
                            <span className="text-xs text-[var(--color-muted)]">
                                {submission.totalScore}/{submission.maxTotalScore}
                            </span>
                        </div>
                    </div>

                    <div
                        className="inline-block px-4 py-1.5 rounded-full text-sm font-semibold"
                        style={{
                            background: `${getScoreColor(overallPct)}20`,
                            color: getScoreColor(overallPct),
                        }}
                    >
                        {getGradeLabel(overallPct)}
                    </div>

                    <p className="text-sm text-[var(--color-muted)] mt-3">
                        Submitted on {new Date(submission.submittedAt).toLocaleString()}
                    </p>
                </div>

                {/* Category Performance */}
                <div className="glass-card p-6 mb-8 animate-in animate-delay-1">
                    <h2 className="text-lg font-bold mb-5">Category Performance</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {Array.from(categoryMap.entries()).map(([cat, data]) => {
                            const pct = data.max > 0 ? Math.round((data.score / data.max) * 100) : 0;
                            return (
                                <div key={cat} className="bg-[var(--color-background)]/60 rounded-xl p-4">
                                    <div className="flex items-center justify-between mb-3">
                                        <div className="flex items-center gap-2">
                                            <span className="text-lg">{categoryIcon[cat] || '📝'}</span>
                                            <span className={`badge ${categoryBadge[cat]}`}>{cat}</span>
                                        </div>
                                        <span className="text-sm font-semibold" style={{ color: getScoreColor(pct) }}>
                                            {pct}%
                                        </span>
                                    </div>
                                    <div className="score-bar">
                                        <div
                                            className="score-bar-fill"
                                            style={{
                                                width: `${pct}%`,
                                                background: getScoreColor(pct),
                                            }}
                                        />
                                    </div>
                                    <p className="text-xs text-[var(--color-muted)] mt-2">
                                        {data.score}/{data.max} pts · {data.count} question{data.count > 1 ? 's' : ''}
                                    </p>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Per-Question Breakdown */}
                <div className="animate-in animate-delay-2">
                    <h2 className="text-lg font-bold mb-5">Question-by-Question Breakdown</h2>
                    <div className="space-y-4">
                        {submission.results.map((r, idx) => {
                            const qPct = r.evaluation.maxTotalScore > 0
                                ? Math.round((r.evaluation.totalScore / r.evaluation.maxTotalScore) * 100)
                                : 0;
                            const isExpanded = expandedQ === r.questionId;

                            return (
                                <div key={r.questionId} className="glass-card overflow-hidden">
                                    {/* Question Header (clickable) */}
                                    <button
                                        onClick={() => setExpandedQ(isExpanded ? null : r.questionId)}
                                        className="w-full p-5 flex items-center justify-between text-left hover:bg-[var(--color-surface-hover)]/30 transition-colors cursor-pointer"
                                        id={`question-result-${idx}`}
                                    >
                                        <div className="flex items-center gap-4 flex-1 min-w-0">
                                            <div
                                                className="w-10 h-10 rounded-lg flex items-center justify-center text-lg flex-shrink-0"
                                                style={{
                                                    background: `${getScoreColor(qPct)}15`,
                                                }}
                                            >
                                                {categoryIcon[r.question.category] || '📝'}
                                            </div>
                                            <div className="min-w-0 flex-1">
                                                <p className="font-semibold text-sm truncate">
                                                    Q{idx + 1}. {r.question.title}
                                                </p>
                                                <span className={`badge ${categoryBadge[r.question.category]} text-[0.65rem] mt-1`}>
                                                    {r.question.category}
                                                </span>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-4 flex-shrink-0">
                                            <div className="text-right">
                                                <div className="text-xl font-bold" style={{ color: getScoreColor(qPct) }}>
                                                    {qPct}%
                                                </div>
                                                <div className="text-xs text-[var(--color-muted)]">
                                                    {r.evaluation.totalScore}/{r.evaluation.maxTotalScore}
                                                </div>
                                            </div>
                                            <span className="text-[var(--color-muted)] text-sm">
                                                {isExpanded ? '▲' : '▼'}
                                            </span>
                                        </div>
                                    </button>

                                    {/* Expanded Detail */}
                                    {isExpanded && (
                                        <div className="border-t border-[var(--color-border)] p-5 space-y-5">
                                            {/* Your Answer */}
                                            <div>
                                                <p className="text-xs font-medium text-[var(--color-muted)] uppercase tracking-wider mb-2">
                                                    Your Answer
                                                </p>
                                                <div className="bg-[var(--color-background)]/60 rounded-lg p-4 text-sm whitespace-pre-wrap max-h-40 overflow-y-auto">
                                                    {r.studentAnswer || <span className="text-[var(--color-muted)] italic">No answer provided</span>}
                                                </div>
                                            </div>

                                            {/* Rubric Score Breakdown */}
                                            <div>
                                                <p className="text-xs font-medium text-[var(--color-muted)] uppercase tracking-wider mb-3">
                                                    Score Breakdown
                                                </p>
                                                <div className="space-y-3">
                                                    {Object.entries(r.evaluation.scoreBreakdown).map(([criterion, entry]) => {
                                                        const cPct = entry.maxScore > 0
                                                            ? Math.round((entry.score / entry.maxScore) * 100)
                                                            : 0;
                                                        return (
                                                            <div key={criterion}>
                                                                <div className="flex items-center justify-between mb-1">
                                                                    <span className="capitalize text-sm font-medium">
                                                                        {criterion}
                                                                    </span>
                                                                    <span className="text-sm" style={{ color: getScoreColor(cPct) }}>
                                                                        {entry.score}/{entry.maxScore}
                                                                    </span>
                                                                </div>
                                                                <div className="score-bar">
                                                                    <div
                                                                        className="score-bar-fill"
                                                                        style={{
                                                                            width: `${cPct}%`,
                                                                            background: getScoreColor(cPct),
                                                                        }}
                                                                    />
                                                                </div>
                                                                {entry.comment && (
                                                                    <p className="text-xs text-[var(--color-muted)] mt-1">
                                                                        {entry.comment}
                                                                    </p>
                                                                )}
                                                            </div>
                                                        );
                                                    })}
                                                </div>
                                            </div>

                                            {/* AI Feedback */}
                                            <div className="bg-[var(--color-primary)]/10 rounded-lg p-4 border border-[var(--color-primary)]/20">
                                                <p className="text-xs font-medium text-[var(--color-primary)] uppercase tracking-wider mb-2">
                                                    💬 AI Feedback
                                                </p>
                                                <p className="text-sm leading-relaxed">
                                                    {r.evaluation.feedback}
                                                </p>
                                            </div>

                                            {/* Improvement Hint */}
                                            {r.evaluation.improvementHint && (
                                                <div className="bg-[var(--color-warning)]/10 rounded-lg p-4 border border-[var(--color-warning)]/20">
                                                    <p className="text-xs font-medium text-[var(--color-warning)] uppercase tracking-wider mb-2">
                                                        💡 Improvement Hint
                                                    </p>
                                                    <p className="text-sm leading-relaxed">
                                                        {r.evaluation.improvementHint}
                                                    </p>
                                                </div>
                                            )}
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Action Buttons */}
                <div className="mt-10 flex justify-center gap-4">
                    <Link href="/student" className="btn-primary">
                        ← Back to Dashboard
                    </Link>
                    <Link href="/student/test" className="btn-secondary">
                        🔄 Retake Test
                    </Link>
                </div>
            </div>
        </div>
    );
}

export default function ResultsPage() {
    return (
        <Suspense fallback={
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-spin h-10 w-10 border-3 border-[var(--color-primary)] border-t-transparent rounded-full" />
            </div>
        }>
            <ResultsContent />
        </Suspense>
    );
}
