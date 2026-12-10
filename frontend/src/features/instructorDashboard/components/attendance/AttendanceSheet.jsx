import { useEffect, useMemo, useState } from 'react';
import { Button } from '../../../../components/ui';
import Panel from '../../../studentDashboard/components/Panel';
import EmptyState from '../common/EmptyState';
import ErrorMessage from '../common/ErrorMessage';

export default function AttendanceSheet({ students, records, saving, onSave }) {
  const [statuses, setStatuses] = useState({});
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  useEffect(() => {
    setStatuses(Object.fromEntries(records.map((record) => [record.studentId, record.status])));
  }, [records]);

  const markedCount = useMemo(() => Object.keys(statuses).filter((id) => statuses[id]).length, [statuses]);

  function setAll(status) {
    setStatuses(Object.fromEntries(students.map((student) => [student.id, status])));
    setError('');
    setNotice('');
  }

  async function handleSave() {
    setError('');
    setNotice('');
    if (markedCount !== students.length) {
      setError('Mark every student as present or absent before saving.');
      return;
    }
    try {
      await onSave(students.map((student) => ({ studentId: student.id, status: statuses[student.id] })));
      setNotice('Attendance saved.');
    } catch (saveError) {
      setError(saveError.message || 'Could not save attendance.');
    }
  }

  if (!students.length) return <EmptyState icon="users" title="Add students to take attendance" description="Add students to this batch first. They will appear here for attendance marking." />;

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <p className="type-small text-muted">Marked {markedCount} of {students.length}</p>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={() => setAll('PRESENT')}>Mark all present</Button>
          <Button variant="outline" size="sm" onClick={() => setAll('ABSENT')}>Mark all absent</Button>
        </div>
      </div>
      {error && <div className="mb-4"><ErrorMessage message={error} /></div>}
      {notice && <p role="status" className="mb-4 type-small text-muted">{notice}</p>}
      <Panel className="overflow-x-auto !p-0">
        <table className="w-full min-w-[520px] text-left">
          <thead className="border-b border-border bg-surface"><tr className="type-caption text-muted"><th className="px-5 py-3 font-medium">Student</th><th className="px-5 py-3 font-medium">Present</th><th className="px-5 py-3 font-medium">Absent</th></tr></thead>
          <tbody className="divide-y divide-border">{students.map((student) => <tr key={student.id} className="type-small"><th scope="row" className="px-5 py-4 font-medium">{student.fullName}</th>{['PRESENT', 'ABSENT'].map((status) => <td key={status} className="px-5 py-4"><label className="inline-flex cursor-pointer items-center gap-2"><input type="radio" name={`attendance-${student.id}`} value={status} checked={statuses[student.id] === status} onChange={() => { setStatuses((current) => ({ ...current, [student.id]: status })); setError(''); setNotice(''); }} className="accent-[color:var(--color-primary)]" /><span>{status === 'PRESENT' ? 'Present' : 'Absent'}</span></label></td>)}</tr>)}</tbody>
        </table>
      </Panel>
      <div className="mt-4 flex justify-end"><Button size="sm" onClick={handleSave} disabled={saving}>{saving ? 'Saving…' : 'Save attendance'}</Button></div>
    </div>
  );
}
