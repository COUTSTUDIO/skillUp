import { useFetch } from '../hooks/useFetch';
import { getAssignedCourses, getBatches } from '../services/batchService';
import BatchList from '../components/batches/BatchList';
import CreateBatchForm from '../components/batches/CreateBatchForm';
import ErrorMessage from '../components/common/ErrorMessage';
import LoadingState from '../components/common/LoadingState';
import SectionHeader from '../../studentDashboard/components/SectionHeader';

/**
 * BatchesPage — /instructor/batches
 * A form to create a batch, and below it the instructor's batches.
 * The form stays usable even when the list fails to load.
 */
export default function BatchesPage() {
  const { data: batches, loading, error, reload } = useFetch(() => getBatches());
  const { data: courses } = useFetch(() => getAssignedCourses());

  return (
    <>
      <h1 className="font-display text-h2 font-semibold tracking-[var(--tracking-heading)]">
        Batches
      </h1>
      <p className="type-small mt-1 text-muted">
        Create a batch, then add students, post assignments, and record attendance.
      </p>

      <div className="mt-6 max-w-xl">
        <CreateBatchForm onCreated={reload} courses={courses || []} />
      </div>

      <section aria-labelledby="your-batches-title" className="mt-10">
        <SectionHeader id="your-batches-title" title="Your batches" />

        <div className="mt-4">
          {error ? (
            <ErrorMessage message={error} onRetry={reload} />
          ) : loading && !batches ? (
            <LoadingState compact label="Loading your batches…" />
          ) : (
            <BatchList batches={batches} />
          )}
        </div>
      </section>
    </>
  );
}
