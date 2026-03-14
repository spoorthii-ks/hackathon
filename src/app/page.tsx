'use client';

import Link from 'next/link';

const features = [
  {
    icon: '🧠',
    title: 'AI-Powered Evaluation',
    description: 'Gemini AI evaluates open-ended answers using rubric-based semantic scoring',
  },
  {
    icon: '🎯',
    title: '6 Assessment Domains',
    description: 'Coding, Listening, Math, Reading, Aptitude, and Speech categories',
  },
  {
    icon: '🎤',
    title: 'Multi-Modal Input',
    description: 'Type answers or speak them using Web Speech API voice recognition',
  },
  {
    icon: '📊',
    title: 'Rubric Scoring',
    description: 'Detailed per-criterion breakdowns with logic, accuracy, structure scores',
  },
  {
    icon: '💡',
    title: 'Pseudo-Code Hints',
    description: 'AI tutoring for coding questions — get hints without solutions',
  },
  {
    icon: '🎧',
    title: 'IELTS Listening',
    description: 'Audio-based questions with integrated media player for listening tests',
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-8 py-5 border-b border-[var(--color-border)]">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-accent)] flex items-center justify-center text-white font-bold text-lg">
            V
          </div>
          <span className="text-xl font-bold bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-accent)] bg-clip-text text-transparent">
            Versatile Evaluator
          </span>
        </div>
        <Link href="/login" className="btn-primary text-sm" id="nav-login-btn">
          Get Started →
        </Link>
      </nav>

      {/* Hero */}
      <section className="flex-1 flex flex-col items-center justify-center text-center px-6 py-20">
        <div className="animate-in max-w-3xl">
          <div className="inline-block mb-6 px-4 py-2 rounded-full bg-[var(--color-primary)]/10 text-[var(--color-primary)] text-sm font-medium border border-[var(--color-primary)]/20">
            ✨ AI-Powered Assessment Platform
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            <span className="bg-gradient-to-r from-[var(--color-primary)] via-[var(--color-accent)] to-[var(--color-success)] bg-clip-text text-transparent">
              Evaluate Smarter,
            </span>
            <br />
            <span className="text-[var(--color-foreground)]">Not Harder</span>
          </h1>
          <p className="text-lg md:text-xl text-[var(--color-muted)] mb-10 max-w-2xl mx-auto leading-relaxed">
            Multi-modal AI evaluation across Coding, Listening, Math, Reading, Aptitude,
            and Speech. Rubric-based scoring with diagnostic feedback powered by Gemini.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link href="/login" className="btn-primary text-lg px-10 py-4" id="hero-get-started">
              Start Assessment →
            </Link>
            <Link
              href="/login?role=admin"
              className="btn-secondary text-lg px-10 py-4"
              id="hero-admin-btn"
            >
              Admin Dashboard
            </Link>
          </div>
        </div>

        {/* Demo emails */}
        <div className="mt-12 animate-in animate-delay-2 glass-card p-6 max-w-lg w-full">
          <p className="text-sm text-[var(--color-muted)] mb-3 font-medium">Demo Accounts:</p>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between items-center">
              <code className="text-[var(--color-accent)]">student@test.com</code>
              <span className="badge badge-math">2 Math + 1 Coding + 1 Listening</span>
            </div>
            <div className="flex justify-between items-center">
              <code className="text-[var(--color-accent)]">demo@evaluator.com</code>
              <span className="badge badge-reading">Full Spectrum (6 cats)</span>
            </div>
            <div className="flex justify-between items-center">
              <code className="text-[var(--color-accent)]">admin@test.com</code>
              <span className="badge badge-speech">Admin Access</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="px-6 pb-20 max-w-6xl mx-auto w-full">
        <h2 className="text-3xl font-bold text-center mb-12">
          <span className="bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-accent)] bg-clip-text text-transparent">
            Key Features
          </span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <div
              key={feature.title}
              className={`glass-card p-6 animate-in animate-delay-${(i % 3) + 1}`}
            >
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-lg font-semibold mb-2 text-[var(--color-foreground)]">
                {feature.title}
              </h3>
              <p className="text-sm text-[var(--color-muted)] leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[var(--color-border)] py-6 text-center text-sm text-[var(--color-muted)]">
        Versatile Evaluator · Built for Hackathon Demo · Powered by Gemini AI
      </footer>
    </div>
  );
}
