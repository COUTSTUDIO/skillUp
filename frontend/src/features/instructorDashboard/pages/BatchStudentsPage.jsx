import { useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { Button } from '../../../components/ui';
import Panel from '../../studentDashboard/components/Panel';
import SectionHeader from '../../studentDashboard/components/SectionHeader';
import { useFetch } from '../hooks/useFetch';
import { addStudentToBatch, getBatchStudents, getEligibleBatchStudents, removeStudentFromBatch } from '../services/batchService';
import EmptyState from '../components/common/EmptyState';
import ErrorMessage from '../components/common/ErrorMessage';
import LoadingState from '../components/common/LoadingState';

export default function BatchStudentsPage() {
  const { batch } = useOutletContext();
  const { data: students, loading, error, reload } = useFetch(() => getBatchStudents(batch.id), [batch.id]);
  const { data: eligible, loading: eligibleLoading, error: eligibleError, reload: reloadEligible } = useFetch(() => getEligibleBatchStudents(batch.id), [batch.id]);
  const [actionError, setActionError] = useState('');
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState('');

  async function handleAdd(student) {
    setNotice('');
    setActionError('');
    setBusy(true);
    try {
      const added = await addStudentToBatch(batch.id, student.id);
      setNotice(`${added.fullName} was added to the batch.`);
      reload();
      reloadEligible();
    } catch (err) {
      setActionError(err.message);
    } finally {
      setBusy(false);
    }
  }

  async function handleRemove(student) {
    setActionError('');
    setNotice('');
    try {
      await removeStudentFromBatch(batch.id, student.id);
      setNotice(`${student.fullName} was removed from the batch.`);
      reload();
      reloadEligible();
    } catch (err) {
      setActionError(err.message);
    }
  }

  return (
    <div className="space-y-6">
      <Panel>
        <SectionHeader id="add-student-heading" title="Enrolled students" />
        <p className="type-small mt-1 text-muted">Select students who purchased {batch.courseTitle || 'this batch course'}.</p>
        {eligibleError ? <div className="mt-4"><ErrorMessage message={eligibleError} onRetry={reloadEligible} /></div> : eligibleLoading && !eligible ? <div className="mt-4"><LoadingState compact label="Loading enrolled students…" /></div> : eligible?.length ? (
          <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {eligible.map((student) => <li key={student.id}><article className="flex h-full items-center gap-3 rounded-lg border border-border p-4">
              <span aria-hidden="true" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-secondary-wash font-semibold text-secondary-deep">{student.fullName?.split(/\s+/).map((part) => part[0]).slice(0, 2).join('').toUpperCase()}</span>
              <div className="min-w-0 flex-1"><p className="truncate type-small font-semibold">{student.fullName}</p><p className="truncate type-caption text-muted">{student.email}</p><p className="type-caption text-muted">{student.phoneNumber || 'No phone on file'}</p></div>
              <Button size="sm" disabled={busy} onClick={() => handleAdd(student)}>{busy ? 'Adding…' : 'Select'}</Button>
            </article></li>)}
          </ul>
        ) : <p className="mt-4 type-small text-muted">No eligible enrolled students are available for this course.</p>}
        {actionError && <div className="mt-4"><ErrorMessage message={actionError} /></div>}
        {notice && <p role="status" className="mt-3 type-small text-muted">{notice}</p>}
      </Panel>

      <section aria-labelledby="batch-roster-heading">
        <SectionHeader id="batch-roster-heading" title={`Students${students ? ` (${students.length})` : ''}`} />
        <div className="mt-4">
          {error ? <ErrorMessage message={error} onRetry={reload} /> : loading && !students ? <LoadingState compact label="Loading students…" /> : students?.length === 0 ? (
            <EmptyState icon="users" title="No students in this batch" description="Select an enrolled student above to start this batch roster." />
          ) : (
            <Panel className="overflow-x-auto !p-0">
              <table className="w-full min-w-[620px] text-left">
                <thead className="border-b border-border bg-surface"><tr className="type-caption text-muted"><th className="px-5 py-3 font-medium">Student</th><th className="px-5 py-3 font-medium">Email</th><th className="px-5 py-3 font-medium">Phone</th><th className="px-5 py-3"><span className="sr-only">Actions</span></th></tr></thead>
                <tbody className="divide-y divide-border">{students?.map((student) => <tr key={student.id} className="type-small"><td className="px-5 py-4 font-medium">{student.fullName}</td><td className="px-5 py-4 text-muted">{student.email}</td><td className="px-5 py-4 text-muted">{student.phoneNumber || '—'}</td><td className="px-5 py-4 text-right"><Button variant="outline" size="sm" onClick={() => handleRemove(student)}>Remove</Button></td></tr>)}</tbody>
              </table>
            </Panel>
          )}
        </div>
      </section>
    </div>
  );
}
