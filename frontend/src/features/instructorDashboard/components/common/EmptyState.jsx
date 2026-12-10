import Icon from '../../../studentDashboard/components/Icon';

/**
 * EmptyState — shown when a list has nothing in it yet (no batches, no
 * students, ...). Same look as the Courses page's empty state.
 *
 *   <EmptyState
 *     icon="users"
 *     title="No students yet"
 *     description="Add a student to this batch to get started."
 *     action={<Button size="sm">Add student</Button>}
 *   />
 *
 * `action` is optional and can be any element, usually a Button.
 */
export default function EmptyState({ icon = 'layers', title, description, action }) {
  return (
    <div
      role="status"
      className="flex flex-col items-center rounded-lg border border-dashed border-border-strong bg-background px-6 py-12 text-center"
    >
      <span className="flex h-12 w-12 items-center justify-center rounded-pill bg-secondary-wash text-secondary-deep">
        <Icon name={icon} size={22} />
      </span>

      <h3 className="mt-4 font-display text-body font-semibold tracking-[var(--tracking-heading)]">
        {title}
      </h3>

      {description && (
        <p className="type-small mt-1 max-w-measure-tight text-muted">{description}</p>
      )}

      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}