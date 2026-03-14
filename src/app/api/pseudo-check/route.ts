import { NextRequest, NextResponse } from 'next/server';
import { checkPseudoCode } from '@/lib/gemini';
import { getQuestionById } from '@/lib/mockDatabase';

export async function POST(request: NextRequest) {
    try {
        const { questionId, pseudoCode } = await request.json();

        if (!questionId || !pseudoCode) {
            return NextResponse.json(
                { error: 'questionId and pseudoCode are required' },
                { status: 400 }
            );
        }

        const question = getQuestionById(questionId);
        if (!question) {
            return NextResponse.json({ error: 'Question not found' }, { status: 404 });
        }

        const hint = await checkPseudoCode(question, pseudoCode);

        return NextResponse.json(hint);
    } catch (error) {
        console.error('Pseudo-code check error:', error);
        return NextResponse.json({ error: 'Pseudo-code check failed' }, { status: 500 });
    }
}
