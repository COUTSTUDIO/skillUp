import { useEffect, useRef, useState } from 'react';

const ACCEPTED_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
const MAX_SIZE_BYTES = 5 * 1024 * 1024; // 5MB

/**
 * Circular profile photo picker used on the instructor registration form.
 * Handles click-to-upload, drag-and-drop, client-side validation and preview.
 *
 * Props:
 *  - value: File | null           the currently selected file
 *  - onChange: (file: File|null) => void
 *  - error: string                external error to display (e.g. from parent validation)
 */
export default function ImageUpload({ value, onChange, error, compact = false }) {
  const inputRef = useRef(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [localError, setLocalError] = useState('');
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    if (!value) {
      setPreviewUrl(null);
      return undefined;
    }
    const url = URL.createObjectURL(value);
    setPreviewUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [value]);

  const validate = (file) => {
    if (!ACCEPTED_TYPES.includes(file.type)) {
      return 'Use a JPG, PNG, or WEBP file.';
    }
    if (file.size > MAX_SIZE_BYTES) {
      return 'Keep the file under 5MB.';
    }
    return '';
  };

  const handleFile = (file) => {
    if (!file) return;
    const problem = validate(file);
    if (problem) {
      setLocalError(problem);
      return;
    }
    setLocalError('');
    onChange(file);
  };

  const handleInputChange = (event) => {
    const file = event.target.files?.[0];
    handleFile(file);
    // allow re-selecting the same file after removal
    event.target.value = '';
  };

  const handleDrop = (event) => {
    event.preventDefault();
    setIsDragging(false);
    const file = event.dataTransfer.files?.[0];
    handleFile(file);
  };

  const handleRemove = (event) => {
    event.stopPropagation();
    onChange(null);
    setLocalError('');
  };

  const shownError = error || localError;

  return (
    <div>
      <span className={`${compact ? 'mb-2 text-sm' : 'type-small mb-2'} block font-medium text-[var(--color-foreground)]`}>
        Profile photo
      </span>

      <div className="flex items-center gap-5">
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          onDragOver={(event) => {
            event.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          aria-label={previewUrl ? 'Change profile photo' : 'Upload profile photo'}
          className={[
            `relative flex ${compact ? 'h-16 w-16' : 'h-24 w-24'} flex-none items-center justify-center overflow-hidden rounded-full border transition-colors`,
            isDragging
              ? 'border-[var(--color-primary-deep)] bg-[var(--color-brand-soft)]'
              : 'border-dashed border-[var(--color-border-strong)] bg-[var(--color-surface)] hover:border-[var(--color-primary-deep)]',
          ].join(' ')}
        >
          {previewUrl ? (
            <img
              src={previewUrl}
              alt="Selected profile preview"
              className="h-full w-full object-cover"
            />
          ) : (
            <svg
              viewBox="0 0 24 24"
              className="h-7 w-7 text-[var(--color-muted-soft)]"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M4 16.5V6a2 2 0 0 1 2-2h5l2 2h5a2 2 0 0 1 2 2v8.5" />
              <path d="M4 16.5 8.5 12a1.5 1.5 0 0 1 2.1 0l1.9 1.9a1.5 1.5 0 0 0 2.1 0L17 11.5l3 3" />
              <circle cx="9" cy="9" r="1.25" fill="currentColor" stroke="none" />
            </svg>
          )}
        </button>

        <div className={`flex flex-col ${compact ? 'gap-2' : 'gap-2'}`}>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className={`rounded-[var(--radius-pill)] border border-[var(--color-border-strong)] px-4 font-medium text-[var(--color-foreground)] transition-colors hover:border-[var(--color-primary-deep)] ${compact ? 'py-2 text-sm' : 'type-small py-2'}`}
            >
              {previewUrl ? 'Change photo' : 'Upload photo'}
            </button>
            {previewUrl && (
              <button
                type="button"
                onClick={handleRemove}
                className="type-small font-medium text-[var(--color-muted)] underline-offset-2 hover:underline"
              >
                Remove
              </button>
            )}
          </div>
          <p className="type-caption">JPG, PNG or WEBP. Up to 5MB.</p>
        </div>
      </div>

      <input
        ref={inputRef}
        type="file"
        accept={ACCEPTED_TYPES.join(',')}
        onChange={handleInputChange}
        className="hidden"
      />

      {shownError && (
        <p className="type-caption mt-2 text-[#b3261e]" role="alert">
          {shownError}
        </p>
      )}
    </div>
  );
}
