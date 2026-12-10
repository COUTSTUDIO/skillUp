/**
 * Labeled textarea with a character counter, used for the instructor bio.
 *
 * Props:
 *  - label, name, value, onChange, onBlur, placeholder
 *  - maxLength, required, error
 */
export default function FormTextArea({
  label,
  name,
  value,
  onChange,
  onBlur,
  placeholder,
  maxLength = 1000,
  required = false,
  error,
  compact = false,
}) {
  const inputId = `field-${name}`;

  return (
    <div>
      <div className={`${compact ? 'mb-1' : 'mb-2'} flex items-baseline justify-between`}>
        <label htmlFor={inputId} className={`${compact ? 'text-sm' : 'type-small'} font-medium text-[var(--color-foreground)]`}>
          {label}
          {required && <span className="text-[var(--color-secondary)]"> *</span>}
        </label>
        <span className="type-caption">
          {value.length}/{maxLength}
        </span>
      </div>
      <textarea
        id={inputId}
        name={name}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        placeholder={placeholder}
        maxLength={maxLength}
        rows={compact ? 3 : 5}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${inputId}-error` : undefined}
        className={[
          `w-full resize-none rounded-[var(--radius-md)] border bg-[var(--color-background)] px-3 text-[var(--color-foreground)] outline-none transition-colors ${compact ? 'py-2 text-sm' : 'py-3 text-[var(--text-body)]'}`,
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
