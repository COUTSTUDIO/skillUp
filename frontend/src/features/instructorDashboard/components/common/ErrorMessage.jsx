import Button from '../../../../components/ui/Button';
import Icon from '../../../studentDashboard/components/Icon';

/**
 * ErrorMessage — shows a failed request in plain words, with an optional
 * "Try again" button.
 *
 *   if (error) return <ErrorMessage message={error} onRetry={reload} />;
 *
 * The danger colours are read straight from the theme variables
 * (--color-danger, --color-danger-soft) defined in styles/theme.css.
 */
export default function ErrorMessage({ message, onRetry }) {
  return (
    <div
      role="alert"
      className="flex flex-col gap-4 rounded-lg border border-border bg-[color:var(--color-danger-soft)] p-4 sm:flex-row sm:items-center sm:justify-between"
    >
      <div className="flex items-start gap-3">
        <Icon name="alert" size={20} className="mt-0.5 text-[color:var(--color-danger)]" />
        <p className="type-small text-foreground">{message || 'Something went wrong.'}</p>
      </div>

      {onRetry && (
        <Button variant="outline" size="sm" onClick={onRetry}>
          <Icon name="refresh" size={16} />
          Try again
        </Button>
      )}
    </div>
  );
}