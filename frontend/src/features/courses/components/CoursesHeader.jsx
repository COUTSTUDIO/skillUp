import { useId } from 'react';
import Icon from '../../../components/ui/Icon';

function FilterTab({ active, onClick, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`type-small inline-flex h-9 shrink-0 items-center whitespace-nowrap rounded-pill px-4 font-medium transition-colors duration-fast ease-standard ${
        active ? 'bg-secondary-wash text-secondary-deep' : 'text-muted hover:text-foreground'
      }`}
    >
      {children}
    </button>
  );
}

/**
 * CoursesHeader — the template's filter row: segmented tabs on the left, a
 * category select on the right. `null` means "all" for both filters. It only
 * reports changes; the parent owns the state.
 */
export default function CoursesHeader({
  statuses,
  categories,
  activeStatus,
  activeCategory,
  onStatusChange,
  onCategoryChange,
  resultCount,
}) {
  const selectId = useId();

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div
        role="group"
        aria-label="Filter by admission status"
        className="flex max-w-full gap-1 self-start overflow-x-auto rounded-pill bg-surface p-1"
      >
        <FilterTab active={activeStatus === null} onClick={() => onStatusChange(null)}>
          All
        </FilterTab>
        {statuses.map((status) => (
          <FilterTab key={status} active={activeStatus === status} onClick={() => onStatusChange(status)}>
            {status}
          </FilterTab>
        ))}
      </div>

      <div className="relative w-full sm:w-auto">
        <label htmlFor={selectId} className="sr-only">
          Filter by category
        </label>
        <select
          id={selectId}
          value={activeCategory ?? ''}
          onChange={(event) => onCategoryChange(event.target.value || null)}
          className="type-small h-10 w-full appearance-none rounded-pill border border-border-strong bg-background pl-4 pr-10 font-medium text-foreground transition-colors duration-fast ease-standard hover:border-foreground sm:w-auto"
        >
          <option value="">All categories</option>
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
        <Icon
          name="chevronDown"
          size={16}
          className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-muted"
        />
      </div>

      <p role="status" className="sr-only">
        {resultCount} {resultCount === 1 ? 'course' : 'courses'} shown
      </p>
    </div>
  );
}
