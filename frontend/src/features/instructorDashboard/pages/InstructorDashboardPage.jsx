import { Link } from 'react-router-dom';
import { Badge, Button } from '../../../components/ui';
import Panel from '../../studentDashboard/components/Panel';
import SectionHeader from '../../studentDashboard/components/SectionHeader';
import BatchCard from '../components/batches/BatchCard';
import ErrorMessage from '../components/common/ErrorMessage';
import LoadingState from '../components/common/LoadingState';
import { useFetch } from '../hooks/useFetch';
import { getAssignedCourses, getBatches } from '../services/batchService';
import { formatLabel } from '../../courses/utils/courseFormats';

export default function InstructorDashboardPage() {
  const { data: batches, loading, error, reload } = useFetch(() => getBatches());
  const {
    data: assignedCourses,
    loading: coursesLoading,
    error: coursesError,
    reload: reloadCourses,
  } = useFetch(() => getAssignedCourses());

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="type-caption font-medium uppercase tracking-wide text-muted">Teaching workspace</p>
          <h1 className="mt-1 font-display text-h2 font-semibold tracking-[var(--tracking-heading)]">Instructor dashboard</h1>
          <p className="type-small mt-2 text-muted">Manage your batches, post assignments, and record attendance.</p>
        </div>
        <Button href="/instructor/batches">Manage batches</Button>
      </div>

      <div className="mt-7 grid gap-4 sm:grid-cols-3">
        <Panel>
          <p className="type-caption font-medium uppercase tracking-wide text-muted">Assigned courses</p>
          {coursesError ? <div className="mt-3"><ErrorMessage message={coursesError} onRetry={reloadCourses} /></div> : coursesLoading && !assignedCourses ? <LoadingState compact label="Loading courses…" /> : <p className="mt-2 font-display text-h2 font-semibold">{assignedCourses?.length ?? 0}</p>}
          <p className="type-small mt-1 text-muted">Courses assigned to you by the admin.</p>
        </Panel>
        <Panel>
          <p className="type-caption font-medium uppercase tracking-wide text-muted">Your batches</p>
          {error ? <div className="mt-3"><ErrorMessage message={error} onRetry={reload} /></div> : loading && !batches ? <LoadingState compact label="Loading batches…" /> : <p className="mt-2 font-display text-h2 font-semibold">{batches?.length ?? 0}</p>}
          <p className="type-small mt-1 text-muted">Open any batch to manage students, assignments, and attendance.</p>
        </Panel>
        <Panel>
          <p className="type-caption font-medium uppercase tracking-wide text-muted">Quick start</p>
          <p className="mt-2 font-display text-body font-semibold">Create a teaching group</p>
          <p className="type-small mt-1 text-muted">Create a batch, then add students by their student ID.</p>
          <Button href="/instructor/batches" variant="outline" size="sm" className="mt-4">Go to batches</Button>
        </Panel>
      </div>

      <section aria-labelledby="assigned-courses-title" className="mt-10">
        <SectionHeader id="assigned-courses-title" title="Assigned courses" hint="Courses managed by you" />
        <div className="mt-4">
          {coursesError ? (
            <ErrorMessage message={coursesError} onRetry={reloadCourses} />
          ) : coursesLoading && !assignedCourses ? (
            <LoadingState compact label="Loading assigned courses…" />
          ) : assignedCourses?.length ? (
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {assignedCourses.map((course) => (
                <li key={course.id}>
                  <Panel className="flex h-full flex-col justify-between gap-3">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="type-caption font-semibold uppercase tracking-wide text-secondary-deep">
                          {course.category || 'Course'}
                        </span>
                        {course.level && <Badge>{course.level}</Badge>}
                      </div>
                      <h3 className="mt-2 font-display text-body font-semibold tracking-[var(--tracking-heading)]">
                        {course.title}
                      </h3>
                      {course.description && (
                        <p className="type-small mt-1 line-clamp-2 text-muted">{course.description}</p>
                      )}
                    </div>
                    <div className="type-caption flex flex-wrap gap-x-4 gap-y-1 border-t border-border pt-3 text-muted">
                      {course.duration && <span>{course.duration}</span>}
                      {course.instructorFormat && <span>Assigned: {formatLabel(course.instructorFormat)}</span>}
                    </div>
                  </Panel>
                </li>
              ))}
            </ul>
          ) : (
            <Panel>
              <p className="type-small font-medium">No courses assigned yet</p>
              <p className="type-small mt-1 text-muted">Courses assigned to you from the admin portal will appear here.</p>
            </Panel>
          )}
        </div>
      </section>

      <section aria-labelledby="recent-batches-title" className="mt-10">
        <SectionHeader id="recent-batches-title" title="Recent batches" action={{ label: 'View all', href: '/instructor/batches' }} />
        <div className="mt-4">
          {error ? <ErrorMessage message={error} onRetry={reload} /> : loading && !batches ? <LoadingState compact label="Loading batches…" /> : batches?.length ? (
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{batches.slice(0, 3).map((batch) => <li key={batch.id}><BatchCard batch={batch} /></li>)}</ul>
          ) : (
            <Panel className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div><p className="type-small font-medium">No batches created yet</p><p className="type-small mt-1 text-muted">Create your first batch to get started.</p></div>
              <Link to="/instructor/batches" className="type-small font-medium underline decoration-border-strong underline-offset-4">Create a batch</Link>
            </Panel>
          )}
        </div>
      </section>
    </>
  );
}
