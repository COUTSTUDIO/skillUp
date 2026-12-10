/**
 * Badge — a small categorising label. Used where the label carries real
 * information (a course category), not as decoration.
 */
export default function Badge({ className = '', children }) {
  return (
    <span
      className={`inline-flex items-center rounded-pill border border-border bg-surface px-3 py-1 text-caption font-medium text-muted ${className}`}
    >
      {children}
    </span>
  );
}
