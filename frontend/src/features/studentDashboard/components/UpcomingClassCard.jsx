import Icon from './Icon';
import Panel from './Panel';

/** UpcomingClassCard — the course's next scheduled session. */
export default function UpcomingClassCard({ course }) {
  return (
    <Panel aria-labelledby="upcoming-class-title" className="flex items-start gap-4">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-pill bg-secondary-wash text-secondary-deep">
        <Icon name="calendar" size={18} />
      </span>
      <div className="min-w-0">
        <p id="upcoming-class-title" className="type-caption font-medium uppercase tracking-wide text-muted">
          Upcoming class
        </p>
        <p className="mt-1 font-display text-body font-semibold tracking-[var(--tracking-heading)]">
          {course.nextClass}
        </p>
        <p className="type-small mt-1 text-muted">with {course.instructor}</p>
      </div>
    </Panel>
  );
}