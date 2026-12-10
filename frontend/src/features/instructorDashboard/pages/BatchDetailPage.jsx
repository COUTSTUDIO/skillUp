import { NavLink, Outlet, useParams } from 'react-router-dom';
import { useFetch } from '../hooks/useFetch';
import { getBatch } from '../services/batchService';
import ErrorMessage from '../components/common/ErrorMessage';
import LoadingState from '../components/common/LoadingState';
import { formatDate } from '../utils/formatters';
import { formatLabel } from '../../courses/utils/courseFormats';

const TABS = [
  { label: 'Students', suffix: 'students' },
  { label: 'Assignments', suffix: 'assignments' },
  { label: 'Attendance', suffix: 'attendance' },
];

export default function BatchDetailPage() {
  const { batchId } = useParams();
  const { data: batch, loading, error, reload } = useFetch(() => getBatch(batchId), [batchId]);

  if (error) return <ErrorMessage message={error} onRetry={reload} />;
  if (loading && !batch) return <LoadingState label="Loading batch…" />;
  if (!batch) return null;

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="type-caption font-medium uppercase tracking-wide text-muted">{batch.courseTitle || 'Batch'} · {formatLabel(batch.format)} · created {formatDate(batch.createdAt)}</p>
          <h1 className="mt-1 font-display text-h2 font-semibold tracking-[var(--tracking-heading)]">{batch.name}</h1>
        </div>
        <NavLink to="/instructor/batches" className="type-small font-medium underline decoration-border-strong underline-offset-4 hover:decoration-foreground">All batches</NavLink>
      </div>

      <nav aria-label="Batch sections" className="mt-7 border-b border-border">
        <ul className="flex gap-6 overflow-x-auto">
          {TABS.map((tab) => (
            <li key={tab.suffix}>
              <NavLink to={tab.suffix} className={({ isActive }) => `inline-flex h-12 items-center whitespace-nowrap border-b-2 type-small font-medium ${isActive ? 'border-foreground text-foreground' : 'border-transparent text-muted hover:text-foreground'}`}>
                {tab.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <div className="mt-6"><Outlet context={{ batch }} /></div>
    </>
  );
}
