import { useRef, useState } from 'react';

const ACCEPTED_EXTENSIONS = ['.pdf', '.doc', '.docx'];

function statusStyle(status) {
  if (status === 'Reviewed') return 'bg-primary-tint text-foreground';
  if (status === 'Under Review') return 'bg-secondary-wash text-secondary-deep';
  if (status === 'Submitted') return 'bg-surface text-foreground';
  return 'bg-surface text-muted';
}

function formatSubmissionDate(value) {
  if (!value) return '—';
  return new Intl.DateTimeFormat('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date(value));
}

/** Local-only assignment file selection, validation, and submission tracking. */
export default function AssignmentSubmission({ submission, onSubmit }) {
  const inputRef = useRef(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [error, setError] = useState('');
  const hasSubmitted = Boolean(submission?.fileName);

  function handleFileChange(event) {
    const file = event.target.files?.[0] ?? null;
    if (!file) {
      setSelectedFile(null);
      return;
    }

    const lowerName = file.name.toLowerCase();
    const valid = ACCEPTED_EXTENSIONS.some((extension) => lowerName.endsWith(extension));
    if (!valid) {
      setSelectedFile(null);
      setError('Choose a PDF, DOC, or DOCX file.');
      event.target.value = '';
      return;
    }

    setSelectedFile(file);
    setError('');
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (!selectedFile) {
      setError('Select a file before submitting.');
      return;
    }

    onSubmit({
      status: 'Submitted',
      fileName: selectedFile.name,
      submittedAt: new Date().toISOString(),
    });
    setSelectedFile(null);
    if (inputRef.current) inputRef.current.value = '';
    setError('');
  }

  return (
    <div className="mt-4 border-t border-border pt-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className={`type-caption rounded-pill px-2.5 py-1 font-medium ${statusStyle(submission?.status ?? 'Not Submitted')}`}>
          {submission?.status ?? 'Not Submitted'}
        </span>
        <span className="type-caption text-muted">
          Submitted: {formatSubmissionDate(submission?.submittedAt)}
        </span>
      </div>

      {hasSubmitted ? (
        <p className="type-small mt-3 break-all">
          Submitted file: <span className="font-medium">{submission.fileName}</span>
        </p>
      ) : (
        <form onSubmit={handleSubmit} className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-end">
          <label className="type-small flex-1">
            Select assignment file
            <span className="mt-1 flex min-h-10 items-center">
              <input
                ref={inputRef}
                type="file"
                accept={ACCEPTED_EXTENSIONS.join(',')}
                onChange={handleFileChange}
                className="peer sr-only"
              />
              <span className="inline-flex h-10 items-center rounded-pill border border-border-strong bg-background px-4 text-small font-medium transition-colors peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-foreground">
                Choose file
              </span>
            </span>
          </label>
          <button
            type="submit"
            disabled={!selectedFile}
            className="inline-flex h-10 shrink-0 items-center justify-center rounded-pill border border-transparent bg-primary px-4 text-small font-medium text-foreground transition-opacity disabled:cursor-not-allowed disabled:opacity-50"
          >
            Submit assignment
          </button>
        </form>
      )}

      {selectedFile && !hasSubmitted && <p className="type-caption mt-2 text-muted">Selected: {selectedFile.name}</p>}
      <p className="type-caption mt-2 text-muted">Accepted formats: PDF, DOC, DOCX</p>
      {error && <p role="alert" className="type-caption mt-2 text-red-700">{error}</p>}
    </div>
  );
}
