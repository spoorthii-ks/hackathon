import { NextRequest, NextResponse } from 'next/server';
import { evaluateAnswer } from '@/lib/gemini';
import { getQuestionById } from '@/lib/mockDatabase';

export async function POST(request: NextRequest) {
    try {
        const { questionId, studentAnswer, rubricMatrix, type } = await request.json();

        if (!questionId || !studentAnswer) {
            return NextResponse.json(
                { error: 'questionId and studentAnswer are required' },
                { status: 400 }
            );
        }

        const question = getQuestionById(questionId);
        if (!question) {
            return NextResponse.json({ error: 'Question not found' }, { status: 404 });
        }

        const rubric = rubricMatrix || question.rubricMatrix;
        const category = type || question.category;

        const evaluation = await evaluateAnswer(question, studentAnswer, rubric, category);

        return NextResponse.json(evaluation);
    } catch (error) {
        console.error('Evaluate error:', error);
        return NextResponse.json({ error: 'Evaluation failed' }, { status: 500 });
    }
}
