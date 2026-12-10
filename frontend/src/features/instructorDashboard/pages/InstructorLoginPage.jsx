import { useState } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { Button, Container } from '../../../components/ui';
import BrandMark from '../../../app/layouts/BrandMark';
import { getInstructorSession, instructorLogin, saveInstructorSession } from '../services/instructorApi';

export default function InstructorLoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const existingSession = getInstructorSession();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  if (existingSession?.token && existingSession?.role === 'INSTRUCTOR' && existingSession?.instructorId) {
    return <Navigate to={location.state?.from || '/instructor'} replace />;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setBusy(true);
    try {
      const session = await instructorLogin({ email, password });
      if (session.role !== 'INSTRUCTOR') throw new Error('This account is not an instructor account.');
      saveInstructorSession(session);
      navigate(location.state?.from || '/instructor', { replace: true });
    } catch (loginError) {
      setError(loginError.message || 'Unable to sign in. Please try again.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="min-h-screen bg-background py-12 sm:py-20">
      <Container className="max-w-xl">
        <div className="mb-10"><BrandMark /></div>
        <section className="rounded-lg border border-border bg-background p-6 sm:p-8">
          <p className="type-caption font-semibold uppercase tracking-wide text-muted">Instructor workspace</p>
          <h1 className="mt-2 font-display text-h2 font-semibold tracking-[var(--tracking-heading)]">Sign in</h1>
          <p className="type-small mt-2 text-muted">Manage your batches, assignments, and attendance.</p>
          <form onSubmit={handleSubmit} className="mt-7 space-y-5">
            <div>
              <label htmlFor="instructor-email" className="type-small mb-1.5 block font-medium">Email address</label>
              <input id="instructor-email" type="email" autoComplete="username" required value={email} onChange={(event) => setEmail(event.target.value)} className="h-11 w-full rounded-md border border-border-strong bg-background px-3 type-small text-foreground focus:outline-none focus:ring-2 focus:ring-primary" />
            </div>
            <div>
              <label htmlFor="instructor-password" className="type-small mb-1.5 block font-medium">Password</label>
              <input id="instructor-password" type="password" autoComplete="current-password" required value={password} onChange={(event) => setPassword(event.target.value)} className="h-11 w-full rounded-md border border-border-strong bg-background px-3 type-small text-foreground focus:outline-none focus:ring-2 focus:ring-primary" />
            </div>
            {error && <p role="alert" className="rounded-md border border-red-300 bg-red-50 p-3 type-small text-red-900">{error}</p>}
            <Button type="submit" disabled={busy} className="w-full disabled:cursor-not-allowed disabled:opacity-60">
              {busy ? 'Signing in…' : 'Sign in to instructor dashboard'}
            </Button>
          </form>
        </section>
      </Container>
    </main>
  );
}
