import { useState, useEffect } from 'react';
import InstructorRegistrationForm from '../components/InstructorRegistrationForm';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { validateInstructorInvitation } from '../api/auth';

function SuccessNotice({ email }) {
  return (
    <div className="flex flex-col items-start gap-4">
      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--color-brand-soft)]">
        <svg
          viewBox="0 0 24 24"
          className="h-6 w-6 text-[var(--color-primary-deep)]"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M5 13l4 4L19 7" />
        </svg>
      </span>

      <h2 className="type-h3 text-[var(--color-foreground)]">
        Application submitted
      </h2>

      <p className="type-body-lg max-w-sm text-[var(--color-muted)]">
        We&rsquo;ll review your details and get back to you at{' '}
        <strong>{email}</strong> within 3&ndash;5 business days.
      </p>
    </div>
  );
}

export default function InstructorRegistrationPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const token = searchParams.get('token');

  const [loading, setLoading] = useState(true);
  const [valid, setValid] = useState(false);
  const [submittedEmail, setSubmittedEmail] = useState(null);

  console.log('Token from URL:', token);

  useEffect(() => {
    const validateToken = async () => {
      if (!token) {
        navigate('/invalid-invitation', { replace: true });
        return;
      }

      try {
        const response = await validateInstructorInvitation(token);

        if (!response.ok) {
          navigate('/invalid-invitation', { replace: true });
          return;
        }

        const data = await response.json();

        if (!data.success) {
          navigate('/invalid-invitation', { replace: true });
          return;
        }

        // Token is valid
        setValid(true);
      } catch (error) {
        console.error('Token validation failed:', error);

        navigate('/invalid-invitation', { replace: true });
      } finally {
        setLoading(false);
      }
    };

    validateToken();
  }, [token, navigate]);

  if (loading) {
    return <div>Validating invitation...</div>;
  }

  if (!valid) {
    return null;
  }

  return (
    <div className="min-h-[100dvh] bg-[var(--color-background)] px-5 py-5 sm:px-8 lg:h-[100dvh] lg:overflow-hidden">
      <main className="mx-auto flex min-h-[calc(100dvh-2.5rem)] max-w-5xl flex-col justify-center lg:h-full lg:min-h-0">
          {submittedEmail ? (
            <SuccessNotice email={submittedEmail} />
          ) : (
            <>
              <p className="type-caption font-medium uppercase text-[var(--color-secondary)]">
                Become an instructor
              </p>

              <h1 className="type-h2 mt-1 text-[var(--color-foreground)] lg:text-[1.75rem]">
                Create your instructor account
              </h1>

              <p className="type-body-lg mt-1 text-[var(--color-muted)] lg:text-sm">
                Tell us about your background. Most applications get a response within a week.
              </p>

              <div className="mt-4">
                <InstructorRegistrationForm
                  compact
                  token={token}
                  onSuccess={(values) => setSubmittedEmail(values.email)}
                />
              </div>
            </>
          )}
      </main>
    </div>
  );
}
