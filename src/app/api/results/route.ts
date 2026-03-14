import { NextRequest, NextResponse } from 'next/server';
import { getSession, getSubmissions } from '@/lib/store';
import { cookies } from 'next/headers';

export async function GET(request: NextRequest) {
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

        // Get email from query params or use session email
        const url = new URL(request.url);
        const email = url.searchParams.get('email') || session.email;

        // Only admins can view other users' results
        if (email !== session.email && session.role !== 'admin') {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
        }

        const submissions = getSubmissions(email);

        return NextResponse.json({ submissions });
    } catch (error) {
        console.error('Results error:', error);
        return NextResponse.json({ error: 'Failed to fetch results' }, { status: 500 });
    }
}
