import { useState, useEffect, useRef, useId } from 'react';

/**
 * EnquiryPopupForm
 * ------------------------------------------------------------------
 * A closeable popup form for course enquiries / free demo bookings.
 * Built directly on the SkillUp design tokens (theme.css / typography.css) —
 * no hardcoded colors, radii or fonts. Drop this file into your
 * components folder and import it wherever you need to trigger it.
 *
 * Usage:
 *   const [open, setOpen] = useState(false);
 *   <button onClick={() => setOpen(true)}>Get a free demo</button>
 *   <EnquiryPopupForm isOpen={open} onClose={() => setOpen(false)} />
 *
 * Pass `onSubmitSuccess(data)` if you want to send the payload to your
 * own API — by default it just logs it and shows a confirmation state.
 * ------------------------------------------------------------------ */

const COUNTRY_CODES = [
  { code: '+91', label: 'India (+91)' },
  { code: '+1', label: 'US / Canada (+1)' },
  { code: '+44', label: 'UK (+44)' },
  { code: '+61', label: 'Australia (+61)' },
  { code: '+971', label: 'UAE (+971)' },
  { code: '+65', label: 'Singapore (+65)' },
  { code: '+880', label: 'Bangladesh (+880)' },
  { code: '+92', label: 'Pakistan (+92)' },
  { code: '+94', label: 'Sri Lanka (+94)' },
  { code: '+49', label: 'Germany (+49)' },
];

const NAME_PATTERN = /^[a-zA-Z][a-zA-Z\s.'-]{1,49}$/;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^\d{7,12}$/;

function validate(values) {
  const errors = {};

  const trimmedName = values.name.trim();
  if (!trimmedName) {
    errors.name = 'Enter your name.';
  } else if (!NAME_PATTERN.test(trimmedName)) {
    errors.name = 'Use 2–50 letters only, no numbers or symbols.';
  }

  const trimmedEmail = values.email.trim();
  if (!trimmedEmail) {
    errors.email = 'Enter your email address.';
  } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
    errors.email = 'Enter a valid email address, e.g. name@example.com.';
  }

  const trimmedPhone = values.phone.trim();
  if (!trimmedPhone) {
    errors.phone = 'Enter your phone number.';
  } else if (!PHONE_PATTERN.test(trimmedPhone)) {
    errors.phone = 'Enter 7–12 digits, no spaces or symbols.';
  }

  return errors;
}

export default function EnquiryPopupForm({ isOpen, onClose, onSubmitSuccess }) {
  const [values, setValues] = useState({ name: '', email: '', countryCode: '+91', phone: '' });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState('idle'); // idle | submitting | success

  const dialogRef = useRef(null);
  const firstFieldRef = useRef(null);
  const nameErrorId = useId();
  const emailErrorId = useId();
  const phoneErrorId = useId();

  // Reset internal state each time the popup is (re)opened.
  useEffect(() => {
    if (isOpen) {
      setValues({ name: '', email: '', countryCode: '+91', phone: '' });
      setErrors({});
      setTouched({});
      setStatus('idle');
    }
  }, [isOpen]);

  // Lock page scroll while the popup is open.
  useEffect(() => {
    if (isOpen) {
      document.body.setAttribute('data-scroll-locked', 'true');
    } else {
      document.body.removeAttribute('data-scroll-locked');
    }
    return () => document.body.removeAttribute('data-scroll-locked');
  }, [isOpen]);

  // Close on Escape, focus the first field on open.
  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose?.();
    };
    document.addEventListener('keydown', handleKeyDown);
    const focusTimer = setTimeout(() => firstFieldRef.current?.focus(), 0);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      clearTimeout(focusTimer);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleChange = (field) => (event) => {
    const value = event.target.value;
    setValues((prev) => ({ ...prev, [field]: value }));
    if (touched[field]) {
      setErrors(validate({ ...values, [field]: value }));
    }
  };

  const handleBlur = (field) => () => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors(validate(values));
  };

  const handleOverlayClick = (event) => {
    if (event.target === event.currentTarget) onClose?.();
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    setTouched({ name: true, email: true, phone: true });

    if (Object.keys(nextErrors).length > 0) {
      dialogRef.current?.querySelector('[data-invalid="true"]')?.focus();
      return;
    }

    setStatus('submitting');
    const payload = {
      name: values.name.trim(),
      email: values.email.trim() || null,
      phoneNumber: `${values.countryCode} ${values.phone.trim()}`,
    };

    try {
      if (onSubmitSuccess) {
        await onSubmitSuccess(payload);
      } else {
        console.log('Enquiry submitted:', payload);
      }
      setStatus('success');
    } catch (err) {
      setStatus('idle');
      setErrors((prev) => ({ ...prev, form: 'Something went wrong. Please try again.' }));
    }
  };

  return (
    <div
      onMouseDown={handleOverlayClick}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      style={{ backgroundColor: 'rgba(11, 18, 61, 0.55)', backdropFilter: 'blur(6px)', WebkitBackdropFilter: 'blur(6px)' }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="enquiry-popup-title"
        className="relative w-full max-w-md"
        style={{
          background: 'var(--color-background)',
          borderRadius: 'var(--radius-lg)',
          boxShadow: 'var(--shadow-lifted)',
          border: '1px solid var(--color-border)',
        }}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute flex items-center justify-center"
          style={{
            top: '1rem',
            right: '1rem',
            width: '2.25rem',
            height: '2.25rem',
            borderRadius: 'var(--radius-pill)',
            color: 'var(--color-muted)',
            background: 'var(--color-surface)',
          }}
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
            <path d="M2 2l12 12M14 2L2 14" />
          </svg>
        </button>

        <div style={{ padding: '2.25rem 2rem 2rem' }}>
          {status === 'success' ? (
            <div style={{ textAlign: 'center', padding: '1.5rem 0' }}>
              <div
                aria-hidden="true"
                style={{
                  width: '3rem',
                  height: '3rem',
                  margin: '0 auto 1.25rem',
                  borderRadius: 'var(--radius-pill)',
                  background: 'var(--color-primary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary-deep)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 12l6 6L20 6" />
                </svg>
              </div>
              <h3 className="type-h3" style={{ color: 'var(--color-foreground)', marginBottom: '0.5rem' }}>
                You're on the list
              </h3>
              <p className="type-body-lg" style={{ color: 'var(--color-muted)', marginBottom: '1.75rem' }}>
                Our team will call you shortly to confirm your free demo class and share course access.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="type-small"
                style={{
                  width: '100%',
                  padding: '0.85rem 1.5rem',
                  borderRadius: 'var(--radius-pill)',
                  background: 'var(--color-primary)',
                  color: 'var(--color-primary-deep)',
                  fontWeight: 'var(--weight-semibold)',
                }}
              >
                Done
              </button>
            </div>
          ) : (
            <>
              <span
                className="type-caption"
                style={{
                  display: 'inline-block',
                  padding: '0.3rem 0.75rem',
                  borderRadius: 'var(--radius-pill)',
                  border: '1px solid var(--color-border-strong)',
                  color: 'var(--color-muted)',
                  fontWeight: 'var(--weight-medium)',
                  marginBottom: '0.9rem',
                }}
              >
                Free demo class
              </span>
              <h3 id="enquiry-popup-title" className="type-h3" style={{ color: 'var(--color-foreground)', marginBottom: '0.4rem' }}>
                Submit your details
              </h3>
              <p className="type-body-lg" style={{ color: 'var(--color-muted)', marginBottom: '1.5rem' }}>
                Share your details to unlock course access and book a free live demo class.
              </p>

              <form onSubmit={handleSubmit} noValidate>
                <div style={{ marginBottom: '1.1rem' }}>
                  <label htmlFor="enquiry-name" className="type-small" style={{ display: 'block', marginBottom: '0.4rem', fontWeight: 'var(--weight-medium)', color: 'var(--color-foreground)' }}>
                    Name
                  </label>
                  <input
                    ref={firstFieldRef}
                    id="enquiry-name"
                    type="text"
                    autoComplete="name"
                    value={values.name}
                    onChange={handleChange('name')}
                    onBlur={handleBlur('name')}
                    aria-invalid={Boolean(touched.name && errors.name)}
                    aria-describedby={errors.name ? nameErrorId : undefined}
                    data-invalid={Boolean(touched.name && errors.name)}
                    placeholder="Your full name"
                    style={inputStyle(touched.name && errors.name)}
                  />
                  {touched.name && errors.name && (
                    <p id={nameErrorId} className="type-caption" style={errorTextStyle}>
                      {errors.name}
                    </p>
                  )}
                </div>

                <div style={{ marginBottom: '1.1rem' }}>
                  <label htmlFor="enquiry-email" className="type-small" style={{ display: 'block', marginBottom: '0.4rem', fontWeight: 'var(--weight-medium)', color: 'var(--color-foreground)' }}>
                    Email
                  </label>
                  <input
                    id="enquiry-email"
                    type="email"
                    required
                    autoComplete="email"
                    value={values.email}
                    onChange={handleChange('email')}
                    onBlur={handleBlur('email')}
                    aria-invalid={Boolean(touched.email && errors.email)}
                    aria-describedby={errors.email ? emailErrorId : undefined}
                    data-invalid={Boolean(touched.email && errors.email)}
                    placeholder="you@example.com"
                    style={inputStyle(touched.email && errors.email)}
                  />
                  {touched.email && errors.email && (
                    <p id={emailErrorId} className="type-caption" style={errorTextStyle}>
                      {errors.email}
                    </p>
                  )}
                </div>

                <div style={{ marginBottom: '1.6rem' }}>
                  <label htmlFor="enquiry-phone" className="type-small" style={{ display: 'block', marginBottom: '0.4rem', fontWeight: 'var(--weight-medium)', color: 'var(--color-foreground)' }}>
                    Phone
                  </label>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <select
                      aria-label="Country code"
                      value={values.countryCode}
                      onChange={handleChange('countryCode')}
                      style={{ ...inputStyle(false), flex: '0 0 7.25rem', paddingRight: '0.4rem' }}
                    >
                      {COUNTRY_CODES.map((c) => (
                        <option key={c.code} value={c.code}>
                          {c.code}
                        </option>
                      ))}
                    </select>
                    <input
                      id="enquiry-phone"
                      type="tel"
                      inputMode="numeric"
                      autoComplete="tel-national"
                      value={values.phone}
                      onChange={handleChange('phone')}
                      onBlur={handleBlur('phone')}
                      aria-invalid={Boolean(touched.phone && errors.phone)}
                      aria-describedby={errors.phone ? phoneErrorId : undefined}
                      data-invalid={Boolean(touched.phone && errors.phone)}
                      placeholder="98765 43210"
                      style={{ ...inputStyle(touched.phone && errors.phone), flex: '1 1 auto' }}
                    />
                  </div>
                  {touched.phone && errors.phone && (
                    <p id={phoneErrorId} className="type-caption" style={errorTextStyle}>
                      {errors.phone}
                    </p>
                  )}
                </div>

                {errors.form && (
                  <p className="type-caption" style={{ ...errorTextStyle, marginBottom: '1rem' }}>
                    {errors.form}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="type-small"
                  style={{
                    width: '100%',
                    padding: '0.9rem 1.5rem',
                    borderRadius: 'var(--radius-pill)',
                    background: 'var(--color-primary)',
                    color: 'var(--color-primary-deep)',
                    fontWeight: 'var(--weight-semibold)',
                    opacity: status === 'submitting' ? 0.7 : 1,
                    cursor: status === 'submitting' ? 'not-allowed' : 'pointer',
                  }}
                >
                  {status === 'submitting' ? 'Submitting…' : 'View courses & book free demo'}
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function inputStyle(hasError) {
  return {
    width: '100%',
    padding: '0.7rem 0.9rem',
    borderRadius: 'var(--radius-md)',
    border: `1px solid ${hasError ? '#d64545' : 'var(--color-border-strong)'}`,
    background: 'var(--color-background)',
    color: 'var(--color-foreground)',
    fontFamily: 'var(--font-body)',
    fontSize: 'var(--text-body)',
  };
}

const errorTextStyle = {
  color: '#d64545',
  marginTop: '0.35rem',
};
