import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { GoogleButton } from './ui/GoogleButton';
import { checkAuthorizationAdmin, loginAdmin } from '../../admin';
import { loginUser } from '../api/auth';
export default function LoginForm({ onSwitchToRegister, onSwitchToForgot, adminMode = false }) {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: '', password: '', rememberMe: false });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!adminMode) {
      const data = await loginUser({ email: formData.email, password: formData.password });
      console.log('Login successful:', data);
      navigate('/dashboard', { replace: true });
      return;
    };
    setError('');
    setSubmitting(true);
    try {
      await loginAdmin({ email: formData.email, password: formData.password });
      const authorization = await checkAuthorizationAdmin();
      if (!authorization?.authenticated) {
        throw new Error('Admin session could not be verified. Please try again.');
      }
      sessionStorage.removeItem('skillup.admin.signedOut');
      navigate('/admin/dashboard', { replace: true });
    } catch (loginError) {
      setError(loginError.message || 'Unable to sign in. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-[var(--color-foreground)] mb-1">
            Email address
          </label>
          <input
            type="email"
            required
            className="w-full px-3 py-2 border border-[var(--color-border)] rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent text-[var(--color-foreground)] bg-white"
            placeholder="you@example.com"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-[var(--color-foreground)] mb-1">
            Password
          </label>
          <input
            type="password"
            required
            className="w-full px-3 py-2 border border-[var(--color-border)] rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent text-[var(--color-foreground)] bg-white"
            placeholder="••••••••"
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
          />
        </div>
      </div>

      <div className="flex items-center justify-between text-sm">
        {!adminMode && <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            className="rounded border-[var(--color-border)] text-[var(--color-primary-deep)] focus:ring-[var(--color-primary)]"
            checked={formData.rememberMe}
            onChange={(e) => setFormData({ ...formData, rememberMe: e.target.checked })}
          />
          <span className="text-[var(--color-muted)]">Remember me</span>
        </label>}
        {!adminMode && <button
          type="button"
          onClick={onSwitchToForgot}
          className="font-medium text-[var(--color-secondary)] hover:underline"
        >
          Forgot password?
        </button>}
      </div>

      {error && <p role="alert" className="text-sm text-red-600">{error}</p>}

      <button
        type="submit"
        disabled={submitting}
        className="w-full py-3 px-4 rounded-full font-medium bg-[var(--color-primary)] text-[var(--color-foreground)] hover:brightness-95 transition-all shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[var(--color-primary)]"
      >
        {submitting ? 'Signing in...' : 'Sign In'}
      </button>

      {!adminMode && <div className="text-center text-sm text-[var(--color-muted)] mt-4">
        Don't have an account?{' '}
        <button
          type="button"
          onClick={onSwitchToRegister}
          className="font-medium text-[var(--color-secondary)] hover:underline"
        >
          Create an account
        </button>
        <GoogleButton />
      </div>}
    </form>
  );
}
