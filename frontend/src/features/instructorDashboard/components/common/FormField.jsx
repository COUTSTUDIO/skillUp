/**
 * FormField — a label, an input and its error message, wired together.
 *
 *   <FormField
 *     label="Batch name"
 *     name="name"
 *     value={form.name}
 *     onChange={(e) => setForm({ ...form, name: e.target.value })}
 *     error={errors.name}
 *   />
 *
 * - `as="textarea"` gives a multi-line box (pass `rows`).
 * - `type` can be text, date, time, datetime-local or file.
 * - `hint` is small helper text shown under the field.
 * - Every other prop (value, onChange, placeholder, accept, min, ...) goes
 *   straight to the input.
 *
 * Don't pass `required` here: the page validates with utils/validators.js
 * and shows its own messages, so put "(optional)" in the label instead.
 * Add `noValidate` to the <form> so the browser doesn't show its own popups.
 */
export default function FormField({
  label,
  name,
  as: Control = 'input',
  type = 'text',
  error,
  hint,
  ...inputProps
}) {
  const id = `field-${name}`;
  const messageId = error ? `${id}-error` : hint ? `${id}-hint` : undefined;

  const base =
    'w-full rounded-md border bg-background text-foreground type-small focus:outline-none focus:ring-2 focus:ring-primary';
  const borderColour = error
    ? 'border-[color:var(--color-danger)]'
    : 'border-border-strong focus:border-foreground';
  const size =
    Control === 'textarea'
      ? 'px-3 py-2.5'
      : type === 'file'
        ? 'px-3 py-2 file:mr-3 file:rounded-pill file:border-0 file:bg-surface file:px-3 file:py-1.5 file:text-small file:font-medium file:text-foreground'
        : 'h-11 px-3';

  return (
    <div>
      <label htmlFor={id} className="type-small mb-1.5 block font-medium text-foreground">
        {label}
      </label>

      <Control
        id={id}
        name={name}
        {...(Control === 'input' ? { type } : {})}
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={messageId}
        className={`${base} ${borderColour} ${size}`}
        {...inputProps}
      />

      {error ? (
        <p id={messageId} className="type-caption mt-1.5 text-[color:var(--color-danger)]">
          {error}
        </p>
      ) : (
        hint && (
          <p id={messageId} className="type-caption mt-1.5 text-muted">
            {hint}
          </p>
        )
      )}
    </div>
  );
}