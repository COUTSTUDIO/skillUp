import { Button } from '../../../components/ui';
import Icon from '../../../components/ui/Icon';

/**
 * CourseEmptyState — two cases: filters that match nothing (offers a reset),
 * or a catalogue with no courses at all (nothing to reset).
 */
export default function CourseEmptyState({ isFiltered, onReset }) {
  return (
    <div
      role="status"
      className="flex flex-col items-center rounded-lg border border-dashed border-border-strong bg-background px-6 py-12 text-center"
    >
      <span className="flex h-12 w-12 items-center justify-center rounded-pill bg-secondary-wash text-secondary-deep">
        <Icon name="layers" size={22} />
      </span>
      <h3 className="mt-4 font-display text-body font-semibold tracking-[var(--tracking-heading)]">
        {isFiltered ? 'No courses match these filters' : 'No courses available yet'}
      </h3>
      <p className="type-small mt-1 max-w-measure-tight text-muted">
        {isFiltered
          ? 'Try a different status or category to see more courses.'
          : 'New programmes will appear here as soon as they are announced.'}
      </p>
      {isFiltered && (
        <Button variant="outline" size="sm" className="mt-5" onClick={onReset}>
          Clear filters
        </Button>
      )}
    </div>
  );
}
