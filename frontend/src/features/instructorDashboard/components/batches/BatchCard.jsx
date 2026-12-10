import { Link } from 'react-router-dom';
import Icon from '../../../studentDashboard/components/Icon';
import Panel from '../../../studentDashboard/components/Panel';
import { formatDate } from '../../utils/formatters';
import { formatLabel } from '../../../courses/utils/courseFormats';

/**
 * BatchCard — one batch in the batches list. The whole card is clickable:
 * the batch name is the only real link, stretched over the card with
 * after:absolute after:inset-0 (the same technique the student course
 * cards use), so keyboard and screen-reader users get one clean link.
 *
 * `batch` is what the backend returns: { id, name, instructorId, createdAt }.
 */
export default function BatchCard({ batch }) {
  return (
    <Panel
      as="article"
      className="relative flex h-full flex-col transition-colors duration-fast ease-standard hover:border-border-strong"
    >
      <span className="flex h-10 w-10 items-center justify-center rounded-pill bg-secondary-wash text-secondary-deep">
        <Icon name="layers" size={18} />
      </span>

      <p className="type-caption mt-4 font-medium uppercase tracking-wide text-muted">Batch</p>
      {batch.courseTitle && <p className="type-small mt-1 font-medium">{batch.courseTitle} · {formatLabel(batch.format)}</p>}
      <h3
        title={batch.name}
        className="mt-1 line-clamp-2 font-display text-body font-semibold leading-snug tracking-[var(--tracking-heading)]"
      >
        <Link
          to={`/instructor/batches/${batch.id}/students`}
          className="rounded-sm after:absolute after:inset-0"
        >
          {batch.name}
        </Link>
      </h3>

      <div className="type-small mt-auto flex items-center justify-between gap-3 pt-5 text-muted">
        <span>Created {formatDate(batch.createdAt)}</span>
        <span className="flex items-center gap-1.5 font-medium text-foreground">
          Open
          <Icon name="arrowRight" size={16} />
        </span>
      </div>
    </Panel>
  );
}
