import { NextRequest, NextResponse } from 'next/server';
import { getAssignmentByEmail, isAdmin } from '@/lib/mockDatabase';
import { createSession, getSession, deleteSession, generateToken, getRuntimeAssignments } from '@/lib/store';
import { cookies } from 'next/headers';

// POST — Login
export async function POST(request: NextRequest) {
    try {
        const { email } = await request.json();

        if (!email || typeof email !== 'string') {
            return NextResponse.json({ error: 'Email is required' }, { status: 400 });
        }

        const normalizedEmail = email.toLowerCase().trim();
        const admin = isAdmin(normalizedEmail);

        // Check if has an assignment (student) or is admin
        const assignment = getAssignmentByEmail(normalizedEmail);
        const runtimeAssignment = getRuntimeAssignments().find(
            (a) => a.email.toLowerCase() === normalizedEmail
        );

        if (!admin && !assignment && !runtimeAssignment) {
            return NextResponse.json(
                { error: 'No test assigned to this email. Contact your administrator.' },
                { status: 404 }
            );
        }

        const token = generateToken();
        const role = admin ? 'admin' : 'student';
        createSession(token, normalizedEmail, role as 'student' | 'admin');

        const cookieStore = await cookies();
        cookieStore.set('session', token, {
            httpOnly: true,
            secure: false,
            sameSite: 'lax',
            maxAge: 60 * 60 * 24, // 24 hours
            path: '/',
        });

        return NextResponse.json({
            success: true,
            user: { email: normalizedEmail, role },
        });
    } catch (error) {
        console.error('Login error:', error);
        return NextResponse.json({ error: 'Login failed' }, { status: 500 });
    }
}

// GET — Current session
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

        return NextResponse.json({
            user: { email: session.email, role: session.role },
        });
    } catch (error) {
        console.error('Session check error:', error);
        return NextResponse.json({ error: 'Session check failed' }, { status: 500 });
    }
}

// DELETE — Logout
export async function DELETE() {
    try {
        const cookieStore = await cookies();
        const token = cookieStore.get('session')?.value;

        if (token) {
            deleteSession(token);
        }

        cookieStore.delete('session');

        return NextResponse.json({ success: true });
    } catch (error) {
        console.error('Logout error:', error);
        return NextResponse.json({ error: 'Logout failed' }, { status: 500 });
    }
}
