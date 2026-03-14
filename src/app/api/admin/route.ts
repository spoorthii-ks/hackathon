import { NextRequest, NextResponse } from 'next/server';
import { getSession, addRuntimeAssignment, getRuntimeAssignments, getAllSubmissions } from '@/lib/store';
import { testAssignments, questions } from '@/lib/mockDatabase';
import { cookies } from 'next/headers';
import { TestAssignment, QuestionCategory } from '@/lib/types';

// GET — List all assignments and student results
export async function GET() {
    try {
        const cookieStore = await cookies();
        const token = cookieStore.get('session')?.value;

        if (!token) {
            return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
        }

        const session = getSession(token);
        if (!session || session.role !== 'admin') {
            return NextResponse.json({ error: 'Admin access required' }, { status: 403 });
        }

        const allAssignments = [...testAssignments, ...getRuntimeAssignments()];
        const allSubmissions = getAllSubmissions();

        // Build student summary
        const studentSummaries = [];
        for (const assignment of allAssignments) {
            const subs = allSubmissions.get(assignment.email.toLowerCase()) || [];
            studentSummaries.push({
                email: assignment.email,
                testName: assignment.testName,
                assignedAt: assignment.assignedAt,
                config: assignment.testConfig,
                submissionCount: subs.length,
                latestScore: subs.length > 0 ? subs[subs.length - 1].totalScore : null,
                latestMaxScore: subs.length > 0 ? subs[subs.length - 1].maxTotalScore : null,
            });
        }

        // Question bank summary
        const categories: QuestionCategory[] = ['Coding', 'Listening', 'Math', 'Reading', 'Aptitude', 'Speech'];
        const categoryStats = categories.map((cat) => ({
            category: cat,
            count: questions.filter((q) => q.category === cat).length,
        }));

        return NextResponse.json({
            assignments: allAssignments,
            studentSummaries,
            categoryStats,
            totalQuestions: questions.length,
        });
    } catch (error) {
        console.error('Admin GET error:', error);
        return NextResponse.json({ error: 'Failed to fetch admin data' }, { status: 500 });
    }
}

// POST — Create a new test assignment
export async function POST(request: NextRequest) {
    try {
        const cookieStore = await cookies();
        const token = cookieStore.get('session')?.value;

        if (!token) {
            return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
        }

        const session = getSession(token);
        if (!session || session.role !== 'admin') {
            return NextResponse.json({ error: 'Admin access required' }, { status: 403 });
        }

        const { email, testName, categories } = await request.json();

        if (!email || !testName || !categories || !Array.isArray(categories)) {
            return NextResponse.json(
                { error: 'email, testName, and categories are required' },
                { status: 400 }
            );
        }

        const assignment: TestAssignment = {
            email: email.toLowerCase().trim(),
            testName,
            testConfig: { categories },
            assignedAt: new Date().toISOString(),
        };

        addRuntimeAssignment(assignment);

        return NextResponse.json({ success: true, assignment });
    } catch (error) {
        console.error('Admin POST error:', error);
        return NextResponse.json({ error: 'Failed to create assignment' }, { status: 500 });
    }
}
