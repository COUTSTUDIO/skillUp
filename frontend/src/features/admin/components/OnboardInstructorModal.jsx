import React, { useState } from 'react';
import Modal from './Modal';
import { IconMail, IconCheck } from './icons';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Onboarding an instructor here only ever asks for an email address —
 * the instructor fills in their own name, expertise, etc. once they
 * accept the invite. On submit the email is sent to the admin API.
 */
const OnboardInstructorModal = ({ open, onClose, onOnboard, existingEmails = [] }) => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [sentTo, setSentTo] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const resetAndClose = () => {
    setEmail('');
    setError('');
    setSentTo(null);
    onClose();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmed = email.trim();

    if (!trimmed) {
      setError('Enter an email address to send the invite.');
      return;
    }
    if (!EMAIL_PATTERN.test(trimmed)) {
      setError('Enter a valid email address.');
      return;
    }
    if (existingEmails.includes(trimmed.toLowerCase())) {
      setError('An instructor with this email already exists.');
      return;
    }

    setError('');
    setSubmitting(true);
    try {
      await onOnboard(trimmed);
      setSentTo(trimmed);
    } catch (onboardError) {
      setError(onboardError.message || 'Unable to send the instructor invite.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Modal open={open} onClose={resetAndClose} title={sentTo ? 'Invite sent' : 'Onboard instructor'}>
      {sentTo ? (
        <div className="admin-onboard-success">
          <span className="admin-onboard-success__icon">
            <IconCheck />
          </span>
          <p>
            An onboarding invite was sent to <strong>{sentTo}</strong>. They&rsquo;ll appear as
            &ldquo;Pending&rdquo; until they accept and complete their profile.
          </p>
          <button type="button" className="admin-btn admin-btn--primary admin-btn--full" onClick={resetAndClose}>
            Done
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate>
          <p className="admin-field__hint" style={{ marginBottom: '1rem' }}>
            Enter the instructor&rsquo;s email address. We&rsquo;ll send them an invite to set up their
            profile and course details.
          </p>

          <div className={`admin-field${error ? ' admin-field--error' : ''}`}>
            <label htmlFor="onboard-instructor-email">Email address</label>
            <input
              id="onboard-instructor-email"
              type="email"
              placeholder="instructor@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoFocus
            />
            {error && <span className="admin-field__error">{error}</span>}
          </div>

          <div className="admin-modal__footer" style={{ marginTop: '1.25rem' }}>
            <button type="button" className="admin-btn admin-btn--secondary" onClick={resetAndClose}>
              Cancel
            </button>
            <button type="submit" className="admin-btn admin-btn--primary" disabled={submitting}>
              <IconMail width="15" height="15" />
              {submitting ? 'Sending...' : 'Send invite'}
            </button>
          </div>
        </form>
      )}
    </Modal>
  );
};

export default OnboardInstructorModal;
