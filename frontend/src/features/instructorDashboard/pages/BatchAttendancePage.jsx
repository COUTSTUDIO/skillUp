import { useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { Button } from '../../../components/ui';
import { useFetch } from '../hooks/useFetch';
import { getBatchStudents } from '../services/batchService';
import { getAttendance, saveAttendance } from '../services/attendanceService';
import AttendanceSheet from '../components/attendance/AttendanceSheet';
import ErrorMessage from '../components/common/ErrorMessage';
import LoadingState from '../components/common/LoadingState';
import { todayInputValue } from '../utils/formatters';

export default function BatchAttendancePage() {
  const { batch } = useOutletContext();
  const [date, setDate] = useState(todayInputValue);
  const [saving, setSaving] = useState(false);
  const { data, loading, error, reload } = useFetch(async () => {
    const [students, records] = await Promise.all([getBatchStudents(batch.id), getAttendance(batch.id, date)]);
    return { students, records };
  }, [batch.id, date]);

  async function submit(records) {
    setSaving(true);
    try {
      await saveAttendance(batch.id, date, records);
      reload();
    } finally {
      setSaving(false);
    }
  }

  return (
    <section aria-labelledby="attendance-title">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 id="attendance-title" className="font-display text-body font-semibold tracking-[var(--tracking-heading)]">Attendance</h2>
          <p className="type-small mt-1 text-muted">Choose a class date, mark each student, then save.</p>
        </div>
        <div className="flex items-end gap-2">
          <div>
            <label htmlFor="attendance-date" className="type-caption mb-1 block font-medium text-muted">Class date</label>
            <input id="attendance-date" type="date" value={date} max={todayInputValue()} onChange={(event) => setDate(event.target.value)} className="h-10 rounded-md border border-border-strong bg-background px-3 type-small text-foreground focus:outline-none focus:ring-2 focus:ring-primary" />
          </div>
          <Button variant="outline" size="sm" onClick={reload} disabled={loading}>Refresh</Button>
        </div>
      </div>
      <div className="mt-5">
        {error ? <ErrorMessage message={error} onRetry={reload} /> : loading && !data ? <LoadingState compact label="Loading attendance…" /> : data && <AttendanceSheet key={`${batch.id}-${date}`} students={data.students} records={data.records} saving={saving} onSave={submit} />}
      </div>
    </section>
  );
}
