import { NextRequest, NextResponse } from 'next/server';
import { evaluateAnswer } from '@/lib/gemini';
import { getQuestionById } from '@/lib/mockDatabase';
import { saveSubmission, getSession } from '@/lib/store';
import { cookies } from 'next/headers';
import { SubmissionResult, TestSubmission } from '@/lib/types';

export const maxDuration = 60; // Allow up to 60s for evaluation

export async function POST(request: NextRequest) {
    try {
        const cookieStore = await cookies();
        const token = cookieStore.get('session')?.value;

        if (!token) {
            return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
        }

        const session = getSession(token);
        if (!session) {
            return NextResponse.json({ error: 'Session expired' }, { status: 401 });
        }

        const { answers } = await request.json();

        if (!answers || !Array.isArray(answers) || answers.length === 0) {
            return NextResponse.json(
                { error: 'answers array is required' },
                { status: 400 }
            );
        }

        // Evaluate ALL answers in PARALLEL for much faster response
        const evaluationPromises = answers.map(async (ans: { questionId: string; answer: string }) => {
            const question = getQuestionById(ans.questionId);
            if (!question) return null;

            const evaluation = await evaluateAnswer(
                question,
                ans.answer || '(No answer provided)',
                question.rubricMatrix,
                question.category
            );

            return {
                questionId: ans.questionId,
                question,
                studentAnswer: ans.answer || '(No answer provided)',
                evaluation,
            } as SubmissionResult;
        });

        const rawResults = await Promise.all(evaluationPromises);
        const results = rawResults.filter((r): r is SubmissionResult => r !== null);

        let totalScore = 0;
        let maxTotalScore = 0;
        for (const r of results) {
            totalScore += r.evaluation.totalScore;
            maxTotalScore += r.evaluation.maxTotalScore;
        }

        const submission: TestSubmission = {
            email: session.email,
            submittedAt: new Date().toISOString(),
            results,
            totalScore,
            maxTotalScore,
        };

        saveSubmission(session.email, submission);

        return NextResponse.json({
            success: true,
            submissionId: Date.now().toString(),
            totalScore,
            maxTotalScore,
            percentage: maxTotalScore > 0 ? Math.round((totalScore / maxTotalScore) * 100) : 0,
            resultCount: results.length,
        });
    } catch (error) {
        console.error('Submit test error:', error);
        return NextResponse.json({ error: 'Test submission failed' }, { status: 500 });
    }
}
