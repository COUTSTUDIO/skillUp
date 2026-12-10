import React, { useState } from 'react';

export default function ForgotPasswordForm({ onSwitchToLogin }) {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="mt-8 text-center space-y-4">
        <div className="p-4 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-lg text-sm text-[var(--color-foreground)]">
          Reset link sent! Please check <strong>{email}</strong> for instructions to reset your password.
        </div>
        <button
          type="button"
          onClick={onSwitchToLogin}
          className="w-full py-3 px-4 rounded-full font-medium bg-[var(--color-primary)] text-[var(--color-foreground)] hover:brightness-95 transition-all"
        >
          Back to Sign In
        </button>
      </div>
    );
  }

  return (
    <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
      <div>
        <label className="block text-sm font-medium text-[var(--color-foreground)] mb-1">
          Email address
        </label>
        <input
          type="email"
          required
          className="w-full px-3 py-2 border border-[var(--color-border)] rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent text-[var(--color-foreground)] bg-white"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>

      <button
        type="submit"
        className="w-full py-3 px-4 rounded-full font-medium bg-[var(--color-primary)] text-[var(--color-foreground)] hover:brightness-95 transition-all shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[var(--color-primary)]"
      >
        Send Reset Link
      </button>

      <div className="text-center text-sm text-[var(--color-muted)] mt-4">
        Remember your password?{' '}
        <button
          type="button"
          onClick={onSwitchToLogin}
          className="font-medium text-[var(--color-secondary)] hover:underline"
        >
          Sign In
        </button>
      </div>
    </form>
  );
}
