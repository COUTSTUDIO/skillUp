import BatchCard from './BatchCard';
import EmptyState from '../common/EmptyState';

/**
 * BatchList — the grid of batch cards, newest batch first.
 * Same responsive grid the Courses page uses: 1 column on mobile,
 * 2 on tablets, 3 on laptops and up.
 *
 * Shows an empty state when the instructor has no batches yet.
 */
export default function BatchList({ batches }) {
  if (batches.length === 0) {
    return (
      <EmptyState
        icon="layers"
        title="No batches yet"
        description="Create your first batch using the form above, then add students to it."
      />
    );
  }

  // createdAt is an ISO string, so comparing the text sorts by time.
  const newestFirst = [...batches].sort((a, b) =>
    String(b.createdAt).localeCompare(String(a.createdAt)),
  );

  return (
    <ul aria-label="Your batches" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {newestFirst.map((batch) => (
        <li key={batch.id} className="min-w-0">
          <BatchCard batch={batch} />
        </li>
      ))}
    </ul>
  );
}