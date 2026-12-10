import { Button } from '../../../components/ui';
import { useState } from 'react';
import usePayment from '../hooks/usePayment';
import { courseFormatOptions } from '../../courses/utils/courseFormats';

const LABELS = {
  idle: 'Pay & enroll',
  creating: 'Preparing payment…',
  paying: 'Complete payment in popup…',
  verifying: 'Verifying payment…',
};


function formatPrice(price) {
  const value = Number(String(price).replace(/[^0-9.]/g, ''));
  if (!price || Number.isNaN(value)) return price;
  return `₹${value.toLocaleString('en-IN')}`;
}

/** EnrollPaymentCard — replaces the old "Ready to start?" enroll box. */
export default function EnrollPaymentCard({ course, onPaid, prefill, payment }) {
  const internalPayment = usePayment({ onSuccess: onPaid });
  const { pay, status, error, isBusy } = payment ?? internalPayment;
  const [phoneNumber, setPhoneNumber] = useState(prefill?.contact?.replace(/\D/g, '').slice(-10) || '');
  const availableFormats = courseFormatOptions(course.format);
  const [format, setFormat] = useState(availableFormats.length === 1 ? availableFormats[0] : '');
  const [validationError, setValidationError] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    if (!/^[0-9]{10}$/.test(phoneNumber)) {
      setValidationError('Enter a valid 10-digit phone number.');
      return;
    }
    if (!format) {
      setValidationError('Choose online or offline learning.');
      return;
    }
    setValidationError('');
    pay(course.id, { ...prefill, contact: phoneNumber }, { phoneNumber, format });
  }

  return (
    <section id="enroll-payment" className="rounded-lg border border-border bg-background p-6" aria-labelledby="enroll-title">
      <h2 id="enroll-title" className="font-display text-body font-semibold">
        Ready to start?
      </h2>
      <p className="type-small mt-1 text-muted">Pay once to add this course to your dashboard.</p>

      <dl className="mt-4 flex items-baseline justify-between border-t border-border pt-4">
        <dt className="type-small text-muted">Course fee</dt>
        <dd className="font-display text-h3 font-semibold tracking-[var(--tracking-heading)]">
          {formatPrice(course.price)}
        </dd>
      </dl>

      <form className="mt-5 space-y-4" onSubmit={handleSubmit}>
        <div>
          <label htmlFor="enrollment-phone" className="type-small mb-1 block font-medium">Phone number <span aria-hidden="true">*</span></label>
          <input id="enrollment-phone" name="phoneNumber" type="tel" inputMode="numeric" autoComplete="tel-national" maxLength={10} required value={phoneNumber} onChange={(event) => setPhoneNumber(event.target.value.replace(/\D/g, '').slice(0, 10))} placeholder="10-digit phone number" className="w-full rounded-md border border-border bg-background px-3 py-2 type-small" />
        </div>
        <fieldset>
          <legend className="type-small mb-2 font-medium">Learning format <span aria-hidden="true">*</span></legend>
          <div className="grid grid-cols-2 gap-3">
            {availableFormats.map((value) => ([value, value === 'ONLINE' ? 'Online' : 'Offline'])).map(([value, label]) => (
              <label key={value} className={`flex cursor-pointer items-center gap-2 rounded-md border p-3 type-small ${format === value ? 'border-primary bg-primary/5' : 'border-border'}`}>
                <input type="radio" name="format" value={value} required checked={format === value} onChange={() => setFormat(value)} />{label}
              </label>
            ))}
          </div>
        </fieldset>
        {(validationError || error) && (
          <p role="alert" className="rounded-md border border-red-300 bg-red-50 p-3 text-small text-red-900">{validationError || error}</p>
        )}
        <Button type="submit" className="w-full" disabled={isBusy} aria-busy={isBusy}>
          {LABELS[status]}
        </Button>
      </form>

      <p className="type-caption mt-3 text-center text-muted">
        Secure payment via Razorpay · UPI, cards, netbanking
      </p>
    </section>
  );
}
