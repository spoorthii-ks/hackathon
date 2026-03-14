'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { useRouter } from 'next/navigation';

interface RubricCriterion {
    weight: number;
    description: string;
    maxScore: number;
}

interface Question {
    id: string;
    title: string;
    description: string;
    category: string;
    type: string;
    mediaUrl?: string;
    rubricMatrix: Record<string, RubricCriterion>;
    correctReference: string;
}

interface PseudoHint {
    hint: string;
    logicCorrection: string;
    isOnTrack: boolean;
}

const categoryBadge: Record<string, string> = {
    Coding: 'badge-coding',
    Listening: 'badge-listening',
    Math: 'badge-math',
    Reading: 'badge-reading',
    Aptitude: 'badge-aptitude',
    Speech: 'badge-speech',
};

const categoryIcon: Record<string, string> = {
    Coding: '💻',
    Listening: '🎧',
    Math: '📐',
    Reading: '📖',
    Aptitude: '🧩',
    Speech: '🎤',
};

export default function TestingTerminal() {
    const [questions, setQuestions] = useState<Question[]>([]);
    const [currentIdx, setCurrentIdx] = useState(0);
    const [answers, setAnswers] = useState<Record<string, string>>({});
    const [inputMode, setInputMode] = useState<Record<string, 'type' | 'speak'>>({});
    const [isRecording, setIsRecording] = useState(false);
    const [pseudoHint, setPseudoHint] = useState<PseudoHint | null>(null);
    const [pseudoLoading, setPseudoLoading] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);
    const [loading, setLoading] = useState(true);
    const [testName, setTestName] = useState('');
    const recognitionRef = useRef<SpeechRecognition | null>(null as SpeechRecognition | null);
    const router = useRouter();

    useEffect(() => {
        loadTest();
        return () => {
            if (recognitionRef.current) {
                recognitionRef.current.stop();
            }
        };
    }, []);

    const loadTest = async () => {
        try {
            const authRes = await fetch('/api/auth');
            if (!authRes.ok) {
                router.push('/login');
                return;
            }

            const res = await fetch('/api/start-test');
            if (!res.ok) {
                router.push('/student');
                return;
            }

            const data = await res.json();
            setQuestions(data.questions);
            setTestName(data.testName);
        } catch {
            router.push('/student');
        } finally {
            setLoading(false);
        }
    };

    const currentQuestion = questions[currentIdx];
    const mode = inputMode[currentQuestion?.id] || 'type';

    const setAnswer = useCallback(
        (value: string) => {
            if (!currentQuestion) return;
            setAnswers((prev) => ({ ...prev, [currentQuestion.id]: value }));
        },
        [currentQuestion]
    );

    // ─── Voice Recording (Web Speech API) ─────────────────
    const toggleRecording = () => {
        if (isRecording) {
            recognitionRef.current?.stop();
            setIsRecording(false);
            return;
        }

        const SpeechRecognitionCtor =
            window.SpeechRecognition ||
            window.webkitSpeechRecognition;

        if (!SpeechRecognitionCtor) {
            alert('Speech recognition is not supported in this browser. Please use Chrome.');
            return;
        }

        const recognition = new SpeechRecognitionCtor();
        recognition.continuous = true;
        recognition.interimResults = true;
        recognition.lang = 'en-US';

        let finalTranscript = answers[currentQuestion.id] || '';

        recognition.onresult = (event) => {
            let interimTranscript = '';
            for (let i = event.resultIndex; i < event.results.length; i++) {
                const transcript = event.results[i][0].transcript;
                if (event.results[i].isFinal) {
                    finalTranscript += transcript + ' ';
                } else {
                    interimTranscript += transcript;
                }
            }
            setAnswer(finalTranscript + interimTranscript);
        };

        recognition.onerror = () => {
            setIsRecording(false);
        };

        recognition.onend = () => {
            setIsRecording(false);
        };

        recognitionRef.current = recognition;
        recognition.start();
        setIsRecording(true);
    };

    // ─── Pseudo-code Check ────────────────────────────────
    const checkPseudoCode = async () => {
        if (!currentQuestion || !answers[currentQuestion.id]) return;
        setPseudoLoading(true);
        setPseudoHint(null);

        try {
            const res = await fetch('/api/pseudo-check', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    questionId: currentQuestion.id,
                    pseudoCode: answers[currentQuestion.id],
                }),
            });
            const data = await res.json();
            setPseudoHint(data);
        } catch {
            setPseudoHint({
                hint: 'Unable to check right now. Try again.',
                logicCorrection: '',
                isOnTrack: true,
            });
        } finally {
            setPseudoLoading(false);
        }
    };

    // ─── Submit Test ──────────────────────────────────────
    const handleSubmitClick = () => {
        setShowConfirm(true);
    };

    const submitTest = async () => {
        setShowConfirm(false);
        setSubmitting(true);
        try {
            const answerList = questions.map((q) => ({
                questionId: q.id,
                answer: answers[q.id] || '',
            }));

            const res = await fetch('/api/submit-test', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ answers: answerList }),
            });

            if (res.ok) {
                router.push('/student/results');
            } else {
                setSubmitting(false);
            }
        } catch {
            setSubmitting(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin h-10 w-10 border-3 border-[var(--color-primary)] border-t-transparent rounded-full mx-auto mb-4" />
                    <p className="text-[var(--color-muted)]">Loading assessment...</p>
                </div>
            </div>
        );
    }

    if (submitting) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center glass-card p-12 max-w-md">
                    <div className="relative w-20 h-20 mx-auto mb-6">
                        <div className="animate-spin h-20 w-20 border-4 border-[var(--color-accent)]/20 border-t-[var(--color-accent)] rounded-full" />
                        <div className="absolute inset-0 flex items-center justify-center text-2xl">🧠</div>
                    </div>
                    <h2 className="text-2xl font-bold mb-2">Evaluating Your Answers</h2>
                    <p className="text-[var(--color-muted)] mb-4">
                        Gemini AI is scoring {questions.length} answers against the rubric criteria...
                    </p>
                    <div className="w-full h-2 bg-[var(--color-surface)] rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-accent)] rounded-full animate-pulse" style={{ width: '60%' }} />
                    </div>
                    <p className="text-xs text-[var(--color-muted)] mt-3">This usually takes 10-20 seconds</p>
                </div>
            </div>
        );
    }

    if (!currentQuestion) return null;

    const answeredCount = questions.filter((q) => (answers[q.id] || '').trim().length > 0).length;

    return (
        <div className="min-h-screen flex flex-col">
            {/* Top Bar */}
            <div className="flex items-center justify-between px-6 py-3 border-b border-[var(--color-border)] bg-[var(--color-surface)]/50 backdrop-blur-sm sticky top-0 z-10">
                <div className="flex items-center gap-4">
                    <span className="font-semibold">{testName}</span>
                    <span className={`badge ${categoryBadge[currentQuestion.category]}`}>
                        {categoryIcon[currentQuestion.category]} {currentQuestion.category}
                    </span>
                </div>
                <div className="flex items-center gap-4">
                    <span className="text-sm text-[var(--color-muted)]">
                        {answeredCount}/{questions.length} answered
                    </span>
                    <button
                        onClick={() => router.push('/student')}
                        className="btn-secondary text-sm py-1.5 px-3"
                    >
                        Exit
                    </button>
                </div>
            </div>

            {/* Progress Bar */}
            <div className="h-1 bg-[var(--color-surface)]">
                <div
                    className="h-full bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-accent)] transition-all duration-500"
                    style={{ width: `${((currentIdx + 1) / questions.length) * 100}%` }}
                />
            </div>

            {/* Main Content */}
            <div className="flex-1 flex flex-col lg:flex-row max-w-7xl mx-auto w-full">
                {/* Question Panel */}
                <div className="lg:w-1/2 p-6 lg:p-8 border-r border-[var(--color-border)] overflow-y-auto">
                    <div className="animate-in">
                        <div className="flex items-center gap-2 mb-4">
                            <span className="text-sm font-medium text-[var(--color-muted)]">
                                Question {currentIdx + 1} of {questions.length}
                            </span>
                        </div>

                        <h2 className="text-2xl font-bold mb-4">{currentQuestion.title}</h2>

                        {/* Audio Player for Listening */}
                        {currentQuestion.category === 'Listening' && currentQuestion.mediaUrl && (
                            <div className="mb-6 glass-card p-4">
                                <div className="flex items-center gap-2 mb-3">
                                    <span className="text-lg">🎧</span>
                                    <span className="text-sm font-medium text-[var(--color-accent)]">
                                        Audio Recording
                                    </span>
                                </div>
                                <audio controls className="w-full" preload="metadata">
                                    <source src={currentQuestion.mediaUrl} type="audio/mpeg" />
                                    Your browser does not support the audio element.
                                </audio>
                                <p className="text-xs text-[var(--color-muted)] mt-2">
                                    Listen carefully, then answer the questions below.
                                </p>
                            </div>
                        )}

                        <div className="text-[var(--color-foreground)]/90 leading-relaxed whitespace-pre-wrap text-sm">
                            {currentQuestion.description}
                        </div>

                        {/* Rubric Preview */}
                        <div className="mt-6 glass-card p-4">
                            <p className="text-xs font-medium text-[var(--color-muted)] mb-2 uppercase tracking-wider">
                                Evaluation Criteria
                            </p>
                            <div className="space-y-1.5">
                                {Object.entries(currentQuestion.rubricMatrix).map(([key, val]) => (
                                    <div key={key} className="flex items-center justify-between text-xs">
                                        <span className="capitalize text-[var(--color-foreground)]/80">{key}</span>
                                        <span className="text-[var(--color-muted)]">
                                            {val.maxScore} pts ({(val.weight * 100).toFixed(0)}%)
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Answer Panel */}
                <div className="lg:w-1/2 p-6 lg:p-8 flex flex-col">
                    {/* Input Mode Toggle */}
                    <div className="flex items-center gap-2 mb-4">
                        <button
                            onClick={() => {
                                setInputMode((prev) => ({ ...prev, [currentQuestion.id]: 'type' }));
                                if (isRecording) {
                                    recognitionRef.current?.stop();
                                    setIsRecording(false);
                                }
                            }}
                            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${mode === 'type'
                                    ? 'bg-[var(--color-primary)] text-white'
                                    : 'bg-[var(--color-surface)] text-[var(--color-muted)] hover:text-[var(--color-foreground)]'
                                }`}
                        >
                            ⌨️ Type Answer
                        </button>
                        <button
                            onClick={() =>
                                setInputMode((prev) => ({ ...prev, [currentQuestion.id]: 'speak' }))
                            }
                            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${mode === 'speak'
                                    ? 'bg-[var(--color-primary)] text-white'
                                    : 'bg-[var(--color-surface)] text-[var(--color-muted)] hover:text-[var(--color-foreground)]'
                                }`}
                        >
                            🎤 Speak Answer
                        </button>
                    </div>

                    {/* Answer Input */}
                    <div className="flex-1 flex flex-col">
                        {mode === 'type' ? (
                            <textarea
                                value={answers[currentQuestion.id] || ''}
                                onChange={(e) => setAnswer(e.target.value)}
                                placeholder={
                                    currentQuestion.category === 'Coding'
                                        ? 'Write your code or pseudo-code here...'
                                        : 'Type your answer here...'
                                }
                                className={`input-field flex-1 min-h-[300px] ${currentQuestion.category === 'Coding' ? 'font-mono text-sm' : ''
                                    }`}
                                id="answer-textarea"
                            />
                        ) : (
                            <div className="flex-1 flex flex-col">
                                <div className="glass-card p-6 flex-1 flex flex-col items-center justify-center min-h-[200px]">
                                    <button
                                        onClick={toggleRecording}
                                        className={`w-24 h-24 rounded-full flex items-center justify-center text-4xl transition-all ${isRecording
                                                ? 'bg-[var(--color-danger)] scale-110'
                                                : 'bg-[var(--color-surface)] hover:bg-[var(--color-surface-hover)] hover:scale-105'
                                            }`}
                                        id="mic-button"
                                    >
                                        {isRecording ? '⏹' : '🎤'}
                                    </button>
                                    <div className="mt-4 flex items-center gap-2">
                                        {isRecording && <div className="recording-dot" />}
                                        <span className="text-sm text-[var(--color-muted)]">
                                            {isRecording ? 'Recording... Click to stop' : 'Click to start speaking'}
                                        </span>
                                    </div>
                                </div>
                                {/* Transcript */}
                                {(answers[currentQuestion.id] || '').trim() && (
                                    <div className="mt-4">
                                        <p className="text-xs text-[var(--color-muted)] mb-1">Transcript:</p>
                                        <div className="glass-card p-4 text-sm max-h-[200px] overflow-y-auto">
                                            {answers[currentQuestion.id]}
                                        </div>
                                    </div>
                                )}
                            </div>
                        )}

                        {/* Pseudo-code Check (Coding only) */}
                        {currentQuestion.category === 'Coding' && (
                            <div className="mt-4">
                                <button
                                    onClick={checkPseudoCode}
                                    disabled={pseudoLoading || !(answers[currentQuestion.id] || '').trim()}
                                    className="btn-secondary w-full text-sm"
                                    id="pseudo-check-btn"
                                >
                                    {pseudoLoading ? '⏳ Checking...' : '🔍 Check Pseudo-code (Get Hint)'}
                                </button>

                                {pseudoHint && (
                                    <div
                                        className={`mt-3 glass-card p-4 border-l-4 ${pseudoHint.isOnTrack
                                                ? 'border-[var(--color-success)]'
                                                : 'border-[var(--color-warning)]'
                                            }`}
                                    >
                                        <div className="flex items-center gap-2 mb-2">
                                            <span>{pseudoHint.isOnTrack ? '✅' : '⚠️'}</span>
                                            <span className="text-sm font-medium">
                                                {pseudoHint.isOnTrack ? 'On the right track!' : 'Needs adjustment'}
                                            </span>
                                        </div>
                                        <p className="text-sm text-[var(--color-foreground)]/80 mb-2">
                                            {pseudoHint.hint}
                                        </p>
                                        {pseudoHint.logicCorrection && (
                                            <p className="text-sm text-[var(--color-warning)]">
                                                💡 {pseudoHint.logicCorrection}
                                            </p>
                                        )}
                                    </div>
                                )}
                            </div>
                        )}
                    </div>

                    {/* Navigation */}
                    <div className="flex items-center justify-between mt-6 pt-4 border-t border-[var(--color-border)]">
                        <button
                            onClick={() => {
                                setCurrentIdx((i) => Math.max(0, i - 1));
                                setPseudoHint(null);
                            }}
                            disabled={currentIdx === 0}
                            className="btn-secondary"
                        >
                            ← Previous
                        </button>

                        <div className="flex gap-1.5">
                            {questions.map((q, i) => (
                                <button
                                    key={q.id}
                                    onClick={() => {
                                        setCurrentIdx(i);
                                        setPseudoHint(null);
                                    }}
                                    className={`w-8 h-8 rounded-lg text-xs font-medium transition-all ${i === currentIdx
                                            ? 'bg-[var(--color-primary)] text-white'
                                            : (answers[q.id] || '').trim()
                                                ? 'bg-[var(--color-success)]/20 text-[var(--color-success)]'
                                                : 'bg-[var(--color-surface)] text-[var(--color-muted)]'
                                        }`}
                                >
                                    {i + 1}
                                </button>
                            ))}
                        </div>

                        {currentIdx < questions.length - 1 ? (
                            <button
                                onClick={() => {
                                    setCurrentIdx((i) => i + 1);
                                    setPseudoHint(null);
                                }}
                                className="btn-primary"
                            >
                                Next →
                            </button>
                        ) : (
                            <button
                                onClick={handleSubmitClick}
                                className="btn-success"
                                id="submit-test-btn"
                            >
                                Submit Test ✓
                            </button>
                        )}
                    </div>
                </div>
            </div>

            {/* Question Navigation Row (mobile) */}
            <div className="lg:hidden border-t border-[var(--color-border)] px-4 py-3 flex gap-1.5 overflow-x-auto">
                {questions.map((q, i) => (
                    <button
                        key={q.id}
                        onClick={() => {
                            setCurrentIdx(i);
                            setPseudoHint(null);
                        }}
                        className={`flex-shrink-0 w-8 h-8 rounded-lg text-xs font-medium transition-all ${i === currentIdx
                                ? 'bg-[var(--color-primary)] text-white'
                                : (answers[q.id] || '').trim()
                                    ? 'bg-[var(--color-success)]/20 text-[var(--color-success)]'
                                    : 'bg-[var(--color-surface)] text-[var(--color-muted)]'
                            }`}
                    >
                        {i + 1}
                    </button>
                ))}
            </div>


            {/* ─── Confirmation Modal ─── */}
            {showConfirm && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
                    <div className="glass-card p-8 max-w-md mx-4 animate-fadeIn">
                        <h3 className="text-xl font-bold mb-3">Submit Test?</h3>
                        <p className="text-[var(--color-muted)] mb-2">
                            You have answered <span className="text-white font-semibold">{questions.filter(q => (answers[q.id] || '').trim().length > 0).length}</span> of <span className="text-white font-semibold">{questions.length}</span> questions.
                        </p>
                        <p className="text-[var(--color-muted)] text-sm mb-6">
                            You cannot change your answers after submission. Unanswered questions will be marked as blank.
                        </p>
                        <div className="flex gap-3">
                            <button
                                onClick={() => setShowConfirm(false)}
                                className="flex-1 px-4 py-2.5 rounded-lg bg-[var(--color-surface)] text-[var(--color-muted)] hover:bg-[var(--color-surface-hover)] transition-colors"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={submitTest}
                                className="flex-1 btn-success"
                            >
                                Confirm Submit
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
