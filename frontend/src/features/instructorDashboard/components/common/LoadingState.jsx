/**
 * LoadingState — the "please wait" message shown while a request is running.
 * Same plain, centred style the Student Dashboard uses while it loads.
 *
 *   if (loading && !data) return <LoadingState label="Loading batches…" />;
 *
 * Use `compact` when it sits inside a card or tab instead of filling a page.
 */
export default function LoadingState({ label = 'Loading…', compact = false }) {
  return (
    <p
      role="status"
      className={`type-small text-center text-muted motion-safe:animate-pulse ${
        compact ? 'py-6' : 'py-16'
      }`}
    >
      {label}
    </p>
  );
}