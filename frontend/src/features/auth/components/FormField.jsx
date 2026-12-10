/**
 * Labeled input field with inline validation message.
 *
 * Props:
 *  - label, name, type, value, onChange, onBlur
 *  - placeholder, autoComplete, required
 *  - error: string
 */
export default function FormField({
  label,
  name,
  type = 'text',
  value,
  onChange,
  onBlur,
  placeholder,
  autoComplete,
  required = false,
  error,
  compact = false,
}) {
  const inputId = `field-${name}`;

  return (
    <div>
      <label htmlFor={inputId} className={`mb-1 block font-medium text-[var(--color-foreground)] ${compact ? 'text-sm' : 'type-small'}`}>
        {label}
        {required && <span className="text-[var(--color-secondary)]"> *</span>}
      </label>
      <input
        id={inputId}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        placeholder={placeholder}
        autoComplete={autoComplete}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${inputId}-error` : undefined}
        className={[
          `w-full rounded-[var(--radius-md)] border bg-[var(--color-background)] px-3 text-[var(--color-foreground)] outline-none transition-colors ${compact ? 'py-2 text-sm' : 'py-3 text-[var(--text-body)]'}`,
          'placeholder:text-[var(--color-muted-soft)]',
          error
            ? 'border-[#b3261e]'
            : 'border-[var(--color-border-strong)] focus:border-[var(--color-primary-deep)]',
        ].join(' ')}
      />
      {error && (
        <p id={`${inputId}-error`} className="type-caption mt-1.5 text-[#b3261e]" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
