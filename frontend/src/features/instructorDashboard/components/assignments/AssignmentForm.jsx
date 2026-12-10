import { useState } from 'react';
import { Button } from '../../../../components/ui';
import Panel from '../../../studentDashboard/components/Panel';
import FormField from '../common/FormField';
import ErrorMessage from '../common/ErrorMessage';
import { ASSIGNMENT_FILE_ACCEPT, validateAssignment } from '../../utils/validators';

export default function AssignmentForm({ onSubmit }) {
  const [form, setForm] = useState({ title: '', description: '', dueDate: '', file: null });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [busy, setBusy] = useState(false);
  const [success, setSuccess] = useState('');

  const update = (key, value) => {
    setForm((current) => ({ ...current, [key]: value }));
    setErrors({});
    setServerError('');
    setSuccess('');
  };

  async function handleSubmit(event) {
    event.preventDefault();
    const formElement = event.currentTarget;
    setSuccess('');
    const validation = validateAssignment(form);
    setErrors(validation);
    if (Object.keys(validation).length) return;
    setBusy(true);
    try {
      const assignment = await onSubmit(form);
      setForm({ title: '', description: '', dueDate: '', file: null });
      formElement.reset();
      setSuccess(`“${assignment.title}” was posted.`);
    } catch (error) {
      setServerError(error.message || 'Could not post this assignment.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <Panel>
      <h2 className="font-display text-body font-semibold tracking-[var(--tracking-heading)]">Post an assignment</h2>
      <p className="type-small mt-1 text-muted">Attach a PDF, DOC, or DOCX file and set its due date.</p>
      <form noValidate onSubmit={handleSubmit} className="mt-5 grid gap-4 sm:grid-cols-2">
        <FormField label="Title" name="assignmentTitle" value={form.title} onChange={(event) => update('title', event.target.value)} placeholder="e.g. Build a REST API" error={errors.title} />
        <FormField label="Due date and time" name="assignmentDueDate" type="datetime-local" value={form.dueDate} min={new Date(Date.now() + 60_000).toISOString().slice(0, 16)} onChange={(event) => update('dueDate', event.target.value)} error={errors.dueDate} />
        <div className="sm:col-span-2"><FormField label="Description (optional)" name="assignmentDescription" as="textarea" rows={3} value={form.description} onChange={(event) => update('description', event.target.value)} placeholder="Instructions for the students" error={errors.description} /></div>
        <div className="sm:col-span-2"><FormField label="Assignment file" name="assignmentFile" type="file" accept={ASSIGNMENT_FILE_ACCEPT} onChange={(event) => update('file', event.target.files?.[0] || null)} hint="Maximum file size: 10 MB." error={errors.file} /></div>
        {serverError && <div className="sm:col-span-2"><ErrorMessage message={serverError} /></div>}
        {success && <p role="status" className="sm:col-span-2 type-small text-muted">{success}</p>}
        <div className="sm:col-span-2"><Button type="submit" size="sm" disabled={busy}>{busy ? 'Posting…' : 'Post assignment'}</Button></div>
      </form>
    </Panel>
  );
}
