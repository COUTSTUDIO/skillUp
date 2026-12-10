import { useOutletContext } from 'react-router-dom';
import { useFetch } from '../hooks/useFetch';
import { createAssignment, downloadAssignment, getAssignments } from '../services/assignmentService';
import AssignmentForm from '../components/assignments/AssignmentForm';
import AssignmentList from '../components/assignments/AssignmentList';
import ErrorMessage from '../components/common/ErrorMessage';
import LoadingState from '../components/common/LoadingState';
import SectionHeader from '../../studentDashboard/components/SectionHeader';

export default function BatchAssignmentsPage() {
  const { batch } = useOutletContext();
  const { data: assignments, loading, error, reload } = useFetch(() => getAssignments(batch.id), [batch.id]);

  async function postAssignment(values) {
    const assignment = await createAssignment(batch.id, values);
    reload();
    return assignment;
  }

  return (
    <div className="space-y-8">
      <AssignmentForm onSubmit={postAssignment} />
      <section aria-labelledby="assignments-heading">
        <SectionHeader id="assignments-heading" title={`Assignments${assignments ? ` (${assignments.length})` : ''}`} />
        <div className="mt-4">
          {error ? <ErrorMessage message={error} onRetry={reload} /> : loading && !assignments ? <LoadingState compact label="Loading assignments…" /> : <AssignmentList assignments={assignments || []} onDownload={(assignment) => downloadAssignment(batch.id, assignment)} />}
        </div>
      </section>
    </div>
  );
}
