import { NextRequest, NextResponse } from 'next/server';
import { getAssignmentByEmail, buildTestQuestions } from '@/lib/mockDatabase';
import { getSession, getRuntimeAssignments } from '@/lib/store';
import { cookies } from 'next/headers';

export async function GET() {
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

        // Find assignment from mock DB or runtime
        let assignment = getAssignmentByEmail(session.email);
        if (!assignment) {
            assignment = getRuntimeAssignments().find(
                (a) => a.email.toLowerCase() === session.email.toLowerCase()
            );
        }

        if (!assignment) {
            return NextResponse.json({ error: 'No test assigned' }, { status: 404 });
        }

        const questions = buildTestQuestions(assignment.testConfig);

        return NextResponse.json({
            testName: assignment.testName,
            questions,
            config: assignment.testConfig,
            assignedAt: assignment.assignedAt,
        });
    } catch (error) {
        console.error('Start test error:', error);
        return NextResponse.json({ error: 'Failed to start test' }, { status: 500 });
    }
}
