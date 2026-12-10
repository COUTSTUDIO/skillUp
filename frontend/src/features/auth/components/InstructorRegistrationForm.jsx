import { useState } from 'react';
import { jsonRequest } from '../../../shared/api/httpClient';

import FormField from './FormField';
import FormTextArea from './FormTextArea';
import ImageUpload from './ImageUpload';

const INITIAL_VALUES = {
  fullName: '',
  email: '',
  phone: '',
  password: '',
  confirmPassword: '',
  specialization: '',
  bio: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^[6-9]\d{9}$/;

function validateField(name, values) {
  switch (name) {
    case 'fullName':
      return values.fullName.trim().length < 2
        ? 'Enter your full name.'
        : '';

    case 'email':
      if (!values.email.trim()) {
        return 'Enter an email address.';
      }
      return EMAIL_PATTERN.test(values.email)
        ? ''
        : 'Enter a valid email address.';

    case 'phone':
      if (!values.phone.trim()) {
        return 'Enter your phone number.';
      }
      return PHONE_PATTERN.test(values.phone)
        ? ''
        : 'Enter a valid 10-digit phone number.';

    case 'password':
      return values.password.length < 8
        ? 'Use at least 8 characters.'
        : '';

    case 'confirmPassword':
      return values.confirmPassword !== values.password
        ? 'Passwords don’t match.'
        : '';

    case 'specialization':
      return values.specialization.trim().length < 2
        ? 'Tell us what you teach.'
        : '';

    case 'bio':
      return values.bio.trim().length < 40
        ? 'Write at least 40 characters about your background.'
        : '';

    default:
      return '';
  }
}

function validateAll(values) {
  const errors = {};

  Object.keys(INITIAL_VALUES).forEach((name) => {
    const message = validateField(name, values);

    if (message) {
      errors[name] = message;
    }
  });

  return errors;
}

async function registerInstructor(values, token) {
  console.log('Registering instructor with values:', values, 'and token:', token);
  return jsonRequest(`/instructor/public/register?token=${encodeURIComponent(token)}`, {
    method: 'POST',
    body: JSON.stringify({
        name: values.fullName.trim(),
        email: values.email.trim(),
        phoneNumber: values.phone.trim(),
        password: values.password,
        specialization: values.specialization.trim(),
        bio: values.bio.trim(),
    }),
  });
}

export default function InstructorRegistrationForm({
  onSuccess,
  compact = false,
  token,
}) {
  console.log('InstructorRegistrationForm rendered with token:', token);
  const [values, setValues] = useState(INITIAL_VALUES);
  const [profileImage, setProfileImage] = useState(null);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const handleChange = (event) => {
    const { name, value } = event.target;

    const nextValues = {
      ...values,
      [name]: value,
    };

    setValues(nextValues);

    if (touched[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: validateField(name, nextValues),
      }));
    }
  };

  const handleBlur = (event) => {
    const { name } = event.target;

    setTouched((prev) => ({
      ...prev,
      [name]: true,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: validateField(name, values),
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const nextErrors = validateAll(values);

    setErrors(nextErrors);

    setTouched(
      Object.keys(INITIAL_VALUES).reduce(
        (acc, name) => ({
          ...acc,
          [name]: true,
        }),
        {}
      )
    );

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);
    setSubmitError('');

    try {
      await registerInstructor(values,  token);

      onSuccess?.(values);
    } catch (error) {
      setSubmitError(error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="flex flex-col gap-4 rounded-lg border border-[var(--color-border)] bg-white p-4 sm:p-6 lg:gap-4"
    >
      <div className="flex items-center border-b border-[var(--color-border)] pb-3">
        <ImageUpload
          compact
          value={profileImage}
          onChange={setProfileImage}
        />
      </div>

      <div className="grid gap-5 lg:grid-cols-2 lg:gap-8">
        <section className="grid content-start gap-3">
          <h2 className="type-h3 text-[var(--color-foreground)]">Your account</h2>
          <div className="grid gap-3 sm:grid-cols-2 sm:gap-x-4 sm:gap-y-3">
        <FormField
          label="Full name"
          name="fullName"
          value={values.fullName}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="Ananya Sharma"
          autoComplete="name"
          compact={compact}
          required
          error={touched.fullName ? errors.fullName : ''}
        />

        <FormField
          label="Email"
          name="email"
          type="email"
          value={values.email}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="you@example.com"
          autoComplete="email"
          compact={compact}
          required
          error={touched.email ? errors.email : ''}
        />

        {/* Phone number */}
        <FormField
          label="Phone number"
          name="phone"
          type="tel"
          value={values.phone}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="9876543210"
          autoComplete="tel"
          inputMode="numeric"
          maxLength={10}
          compact={compact}
          required
          error={touched.phone ? errors.phone : ''}
        />

        <FormField
          label="Password"
          name="password"
          type="password"
          value={values.password}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="At least 8 characters"
          autoComplete="new-password"
          compact={compact}
          required
          error={touched.password ? errors.password : ''}
        />

        <FormField
          label="Confirm password"
          name="confirmPassword"
          type="password"
          value={values.confirmPassword}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="Re-enter your password"
          autoComplete="new-password"
          compact={compact}
          required
          error={touched.confirmPassword ? errors.confirmPassword : ''}
        />
          </div>
        </section>

        <section className="grid content-start gap-3 border-t border-[var(--color-border)] pt-4 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
          <h2 className="type-h3 text-[var(--color-foreground)]">Teaching profile</h2>
          <FormField
            label="Specialization"
            name="specialization"
            value={values.specialization}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="e.g. Frontend Development, Data Science"
            compact={compact}
            required
            error={
              touched.specialization
                ? errors.specialization
                : ''
            }
          />
          <FormTextArea
            label="Bio"
            name="bio"
            value={values.bio}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="Share your experience, what you teach, and how you like to mentor students."
            maxLength={1000}
            compact={compact}
            required
            error={touched.bio ? errors.bio : ''}
          />
        </section>
      </div>

      {submitError && (
        <p
          className="type-small rounded-[var(--radius-md)] border border-[#b3261e] bg-[#fdecea] px-4 py-3 text-[#b3261e]"
          role="alert"
        >
          {submitError}
        </p>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full rounded-[var(--radius-pill)] bg-[var(--color-primary)] px-5 py-2 text-center text-sm font-semibold text-[var(--color-ink)] transition-opacity disabled:opacity-60 sm:w-auto"
      >
        {isSubmitting
          ? 'Submitting application…'
          : 'Submit application'}
      </button>
    </form>
  );
}
