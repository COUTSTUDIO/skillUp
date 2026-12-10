
import React, { useState } from 'react';
import { registerUser } from '../api/auth';

export default function RegisterForm({ onSwitchToLogin }) {
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        password: '',
        terms: false,
    });

    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [loading, setLoading] = useState(false);

    const validatePassword = (pwd) => {
        const minLength = pwd.length >= 8 && pwd.length <= 12;
        const hasUpper = /[A-Z]/.test(pwd);
        const hasLower = /[a-z]/.test(pwd);
        const hasNumber = /[0-9]/.test(pwd);
        const hasSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(pwd);

        if (!minLength) {
            return 'Password must be between 8 and 12 characters long.';
        }

        if (!hasUpper) {
            return 'Password must contain at least one uppercase letter.';
        }

        if (!hasLower) {
            return 'Password must contain at least one lowercase letter.';
        }

        if (!hasNumber) {
            return 'Password must contain at least one number.';
        }

        if (!hasSpecial) {
            return 'Password must contain at least one special character.';
        }

        return '';
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError('');
        setSuccess('');

        const validationError = validatePassword(formData.password);

        if (validationError) {
            setError(validationError);
            return;
        }

        if (!formData.terms) {
            setError('Please accept the Terms of Service and Privacy Policy.');
            return;
        }

        setLoading(true);

        try {
            await registerUser(formData);

            setSuccess('Account created successfully!');

            // Clear form
            setFormData({
                fullName: '',
                email: '',
                password: '',
                terms: false,
            });

        } catch (error) {
            setError(
                error?.message ||
                'Registration failed. Please try again.'
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <form
            className="mt-8 space-y-5"
            onSubmit={handleSubmit}
        >
            {/* Full Name */}
            <div>
                <label className="block text-sm font-medium text-[var(--color-foreground)] mb-1">
                    Full Name
                </label>

                <input
                    type="text"
                    required
                    className="w-full px-3 py-2 border border-[var(--color-border)] rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent text-[var(--color-foreground)] bg-white"
                    placeholder="John Doe"
                    value={formData.fullName}
                    onChange={(e) => {
                        setError('');
                        setSuccess('');

                        setFormData({
                            ...formData,
                            fullName: e.target.value,
                        });
                    }}
                />
            </div>

            {/* Email */}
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
                    onChange={(e) => {
                        setError('');
                        setSuccess('');

                        setFormData({
                            ...formData,
                            email: e.target.value,
                        });
                    }}
                />
            </div>

            {/* Password */}
            <div>
                <label className="block text-sm font-medium text-[var(--color-foreground)] mb-1">
                    Password
                </label>

                <input
                    type="password"
                    required
                    minLength={8}
                    maxLength={12}
                    className="w-full px-3 py-2 border border-[var(--color-border)] rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent text-[var(--color-foreground)] bg-white"
                    placeholder="••••••••"
                    value={formData.password}
                    onChange={(e) => {
                        setError('');
                        setSuccess('');

                        setFormData({
                            ...formData,
                            password: e.target.value,
                        });
                    }}
                />

                <p className="mt-1 text-xs text-[var(--color-muted)]">
                    Must be 8–12 characters with uppercase, lowercase,
                    number & special char.
                </p>
            </div>

            {/* Terms */}
            <div className="flex items-center gap-2">
                <input
                    type="checkbox"
                    required
                    className="rounded border-[var(--color-border)] text-[var(--color-primary-deep)] focus:ring-[var(--color-primary)]"
                    checked={formData.terms}
                    onChange={(e) => {
                        setError('');

                        setFormData({
                            ...formData,
                            terms: e.target.checked,
                        });
                    }}
                />

                <span className="text-xs text-[var(--color-muted)]">
                    I agree to the Terms of Service and Privacy Policy
                </span>
            </div>

            {/* Error Message */}
            {error && (
                <div
                    role="alert"
                    className="flex items-center gap-2 rounded-md border border-red-200 bg-red-50 px-3 py-2.5 text-sm text-red-600"
                >
                    <span className="font-semibold">!</span>
                    <span>{error}</span>
                </div>
            )}

            {/* Success Message */}
            {success && (
                <div
                    role="status"
                    className="rounded-md border border-green-200 bg-green-50 px-3 py-2.5 text-sm text-green-600"
                >
                    {success}
                </div>
            )}

            {/* Submit */}
            <button
                type="submit"
                disabled={loading}
                className="w-full py-3 px-4 rounded-full font-medium bg-[var(--color-primary)] text-[var(--color-foreground)] hover:brightness-95 transition-all shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[var(--color-primary)] disabled:opacity-60 disabled:cursor-not-allowed"
            >
                {loading ? 'Creating account...' : 'Join SkillUp'}
            </button>

            {/* Login */}
            <div className="text-center text-sm text-[var(--color-muted)] mt-4">
                Already have an account?{' '}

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
