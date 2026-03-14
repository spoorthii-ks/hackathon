import { TestSubmission } from './types';

// ─── IN-MEMORY SESSION STORE ────────────────────────────────────────────────────
// Server-side only. Resets on restart. Perfect for hackathon demo.

interface Session {
    email: string;
    role: 'student' | 'admin';
    createdAt: string;
}

const sessions = new Map<string, Session>();
const submissions = new Map<string, TestSubmission[]>();

// Custom test assignments created at runtime by admins
import { TestAssignment } from './types';
const runtimeAssignments: TestAssignment[] = [];

// ─── SESSION MANAGEMENT ─────────────────────────────────────────────────────────

export function createSession(token: string, email: string, role: 'student' | 'admin'): void {
    sessions.set(token, { email, role, createdAt: new Date().toISOString() });
}

export function getSession(token: string): Session | undefined {
    return sessions.get(token);
}

export function deleteSession(token: string): void {
    sessions.delete(token);
}

// ─── SUBMISSION MANAGEMENT ──────────────────────────────────────────────────────

export function saveSubmission(email: string, submission: TestSubmission): void {
    const existing = submissions.get(email.toLowerCase()) || [];
    existing.push(submission);
    submissions.set(email.toLowerCase(), existing);
}

export function getSubmissions(email: string): TestSubmission[] {
    return submissions.get(email.toLowerCase()) || [];
}

export function getAllSubmissions(): Map<string, TestSubmission[]> {
    return submissions;
}

// ─── RUNTIME ASSIGNMENTS ────────────────────────────────────────────────────────

export function addRuntimeAssignment(assignment: TestAssignment): void {
    // Remove any existing assignment for the same email
    const idx = runtimeAssignments.findIndex(
        (a) => a.email.toLowerCase() === assignment.email.toLowerCase()
    );
    if (idx !== -1) runtimeAssignments.splice(idx, 1);
    runtimeAssignments.push(assignment);
}

export function getRuntimeAssignments(): TestAssignment[] {
    return runtimeAssignments;
}

// ─── TOKEN GENERATION ───────────────────────────────────────────────────────────

export function generateToken(): string {
    return Math.random().toString(36).substring(2) + Date.now().toString(36);
}
